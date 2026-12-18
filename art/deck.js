import {Scene, OrthographicCamera, WebGLRenderer, HemisphereLight, DirectionalLight} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'

async function setup(){
  const model = window.cardBytes
    ? await new GLTFLoader().parseAsync(window.cardBytes, '')
    : await new GLTFLoader().loadAsync('card.glb')
  const renderer = new WebGLRenderer({alpha:true, antialias:true})
  const canvas = renderer.domElement
  canvas.setAttribute('aria-hidden','true')
  const camera = new OrthographicCamera(-1,1,1,-1,.1,10)
  camera.position.z = 4
  const scene = new Scene()
  const sun = new DirectionalLight(0xfff8ee,1.5)
  sun.position.set(-3,4,5)
  scene.add(model.scene, new HemisphereLight(0xffffff,0xffeedd,2.15),sun)
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  let frame, current, ghost, angle = 0
  const draw = () => {
    model.scene.rotation.y = angle
    renderer.render(scene,camera)
  }
  const observer = new ResizeObserver(resize)
  function resize(){
    if(!current) return
    const scale = Math.min(devicePixelRatio,2,1200/current.clientHeight)
    renderer.setSize(current.clientWidth*scale,current.clientHeight*scale,false)
    draw()
  }
  function clear(){
    cancelAnimationFrame(frame)
    observer.disconnect()
    ghost?.remove()
    if(current){
      current.classList.remove('solid','moving')
      current.style.transform = canvas.style.transform = ''
      const ink = current.querySelector('.ink')
      ink.style.transform = ink.style.opacity = ''
    }
    canvas.remove()
    current = null
  }
  canvas.addEventListener('webglcontextlost',()=>{
    clear()
    delete window.showCard
  })
  window.showCard = (old, action) => {
    clear()
    current = document.querySelector('.board')
    if(!current) return
    const face = current.querySelector('.ink')
    const target = current.classList.contains('reverse') ? Math.PI : 0
    const flip = action==='technique'||(action==='resume' && old?.classList.contains('reverse'))
    const deal = action==='start'||action==='done'||action==='skip'
    const animate = !reduce.matches && (flip||deal)
    const from = flip && animate ? angle : target
    angle = from
    current.prepend(canvas)
    resize()
    observer.observe(current)
    current.classList.add('solid')
    if(!animate) return

    // The detached previous face is visual only. Results are already saved.
    if(old && (flip||deal)){
      ghost = old.querySelector('.ink')
      ghost.style.transform = ghost.style.opacity = ''
      ghost.inert = true
      ghost.setAttribute('aria-hidden','true')
      ghost.classList.add('ghost')
      ghost.querySelectorAll("input").forEach(input=>input.disabled = true)
      current.append(ghost)
    }
    current.classList.add('moving')
    const start = performance.now()
    function tick(now){
      const t = Math.min(1,Math.max(0,(now-start)/(flip?390:340)))
      const ease = t*t*(3-2*t)
      if(flip){
        angle = from+(target-from)*ease
        const width = Math.cos(angle)
        face.style.transform = 'scaleX('+Math.abs(width)+')'
        face.style.opacity = width*Math.cos(target)>0 ? 1 : 0
        if(ghost){
          ghost.style.opacity = width*Math.cos(target)<0 ? 1 : 0
          ghost.style.transform = face.style.transform
        }
        draw()
      }else{
        const offset = 1-ease
        current.style.transform = 'translateY('+offset*17+'px) rotate('+offset*-2+'deg)'
        if(ghost){
          ghost.style.transform = 'translateX('+(-125*ease)+'%) rotate('+(-8*ease)+'deg)'
          ghost.style.opacity = Math.min(1,offset*4)
        }else{
          const dealOffset = Math.min(1,offset*1.4)
          canvas.style.transform = face.style.transform =
            'translate('+dealOffset*38+'%,'+dealOffset*-9+'%) rotate('+dealOffset*7+'deg)'
        }
      }
      if(t<1) frame=requestAnimationFrame(tick)
      else{
        ghost?.remove()
        current.classList.remove('moving')
        current.style.transform = canvas.style.transform = face.style.transform = face.style.opacity = ''
      }
    }
    tick(start)
  }
  window.showCard(null)
}
setup().catch(()=>console.warn('Using the flat Nomad deck.'))
