"""Synthetic field-session and v1 migration checks against localhost."""
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium',
                                 args=['--enable-unsafe-swiftshader'])
    p = browser.new_page(reduced_motion='reduce')
    p.set_default_timeout(6000)
    p.on('dialog', lambda dialog: dialog.accept())
    p.goto('http://localhost:3000')
    p.evaluate("""localStorage.setItem('nomad.v1', JSON.stringify({
        active:[7,null,8],history:[{date:1,results:[9,4,null]}]}))""")
    p.reload()

    def check():
        assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')

    def tap(action):
        if action in ('done','skip'):
            p.wait_for_timeout(420)
        p.locator(f'[data-action="{action}"]').first.click()
        check()

    def shots(name):
        for width,height in [(360,800),(1280,900)]:
            p.set_viewport_size({'width':width,'height':height})
            check()
            p.wait_for_timeout(200)
            p.screenshot(path=f'tests/{name}-{width}.png',full_page=True)

    def recovered(title, card):
        assert p.locator('h1').inner_text().lower() == 'paused'
        assert title in p.content() and card in p.content()
        tap('resume')

    recovered('Demo','Card 4 of 10')
    assert p.locator('h1').text_content()=='Prone W'
    tap('finish')
    tap('home')
    tap('history')
    assert 'Squat — 9 reps' in p.content() and 'Squat — 7 reps' in p.content()
    tap('home')
    for workout, title in [('A','A · Press first'),('B','B · Legs first')]:
        p.locator(f'[data-workout="{workout}"]').click()
        assert '≈ 20 min' in p.content()
        p.wait_for_function('!!window.showCard')
        tap('start')
        assert p.locator('.solid').count()==1
        shots(workout)
        number = p.locator('input[type=number]')
        for i in range(8):
            assert f'Card {i+1} of 9' in p.content()
            if i==3:
                p.reload()
                recovered(title,'Card 4 of 9')
            tap('done')
        assert 'Optional' in p.content() and 'each side' in p.content()
        assert number.input_value()==('5' if workout=='A' else '15')
        if workout=='B':
            assert 'seconds each side' in p.content()
            shots('hold')
        number.fill('7' if workout=='A' else '19')
        tap('technique')
        p.locator('input[type=checkbox]').check()
        p.evaluate("document.documentElement.style.fontSize='200%'")
        for width in [1280,360]:
            p.set_viewport_size({'width':width,'height':800})
            check()
        p.reload()
        recovered(title,'Card 9 of 9')
        assert number.input_value()==('7' if workout=='A' else '19')
        assert ('Heel taps only' if workout=='A' else 'Bent knees') in p.content()
        tap('done')
        assert '9 completed' in p.content()
        tap('home')
    tap('history')
    assert p.locator('details').count()==4
    assert 'Side plank (Bent knees) — 19 seconds each side' in p.content()
    assert 'Dead bug (Heel taps only) — 7 reps each side' in p.content()
    tap('home')
    tap('start')
    number.fill('8')
    tap('technique')
    p.locator('input[type=checkbox]').check()
    tap('resume')
    tap('done')
    tap('undo')
    assert number.input_value()=='8' and 'Shorter range' in p.content()
    tap('skip')
    tap('finish')
    assert '1 skipped · 8 unattempted' in p.content()
    browser.close()
    print('PASS sessions, recovery and migration')
