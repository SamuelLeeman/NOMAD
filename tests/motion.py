from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--enable-unsafe-swiftshader'])
    p = b.new_page(viewport={'width':360,'height':800})
    p.set_default_timeout(5000)
    errors = []
    p.on('pageerror',lambda e: errors.append(e))
    p.goto('http://localhost:3000')
    p.wait_for_function('!!window.showCard')
    def click(action):
        p.locator(f'[data-action="{action}"]').first.click()
    def settled():
        p.wait_for_selector('.solid:not(.moving)')
    p.locator('[data-workout=demo]').click()
    click('start')
    settled()
    p.screenshot(path='tests/front.png')
    p.locator('input').fill('9')
    click('technique')
    settled()
    p.screenshot(path='tests/reverse.png')
    click('resume')
    settled()
    assert p.locator('input').input_value()=='9'
    from PIL import Image
    for side in ('front', 'reverse'):
        image = Image.open(f'tests/{side}.png')
        # Both sides must actually cover the dark table.
        for x in (45, 305):
            for y in (200, 410):
                assert image.getpixel((x,y))[0] > 150

    def burst(*actions):
        p.evaluate("""actions => {
            for(const name of actions)
                document.querySelector('[data-action="'+name+'"]').click()
        }""", actions)
    def results():
        return p.evaluate("JSON.parse(localStorage['nomad.v2']).active?.results.map(r=>r.actual) ?? null")

    burst('done','done','skip')
    assert results() == [9]
    burst('undo')
    assert results() == []
    p.wait_for_timeout(410)
    burst('done','technique','pause')
    assert p.locator('h1').text_content() == 'Paused'
    click('resume')
    p.wait_for_timeout(410)
    burst('skip')
    p.reload()
    assert results() == [9,None]
    assert p.locator('h1').text_content() == 'Paused'
    p.wait_for_function('!!window.showCard')
    click('resume')
    p.emulate_media(reduced_motion='reduce')
    for width in (360,1280):
        p.set_viewport_size({'width':width,'height':900})
        p.evaluate("document.documentElement.style.fontSize='200%'")
        for action in ('technique','resume'):
            burst(action)
            assert p.locator('.solid:not(.moving)').count()==1
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    p.evaluate("document.documentElement.style.fontSize='100%'")
    p.screenshot(path='tests/desktop-card.png')
    p.emulate_media(reduced_motion='no-preference')
    p.on('dialog',lambda dialog:dialog.accept())
    burst('technique','finish')
    assert results() is None and p.locator('details').count()==1
    burst("home","start")
    for _ in range(10):
        p.wait_for_timeout(415)
        burst("done")
    assert p.evaluate("JSON.parse(localStorage['nomad.v2']).history.length") == 2
    assert "10 completed" in p.content()
    for failure in ('model','webgl'):
        p=b.new_page()
        if failure=='model':
            p.route('**/card.glb',lambda route: route.abort())
        else:
            p.add_init_script('HTMLCanvasElement.prototype.getContext=()=>null')
        with p.expect_console_message(predicate=lambda m:'flat Nomad' in m.text,timeout=5000):
            p.goto('http://localhost:3000')
        p.locator('[data-workout=demo]').click()
        burst('start','technique','resume','done')
        assert results()==[8] and not p.locator('canvas').count()
    assert not errors, errors
    b.close()
    print('PASS motion and fallback')
