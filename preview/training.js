// Pure training data and session operations. No browser or rendering dependencies.
const Training = (() => {
  const exercises = {
    'press-up': {
      name: 'Press-up', family: 'horizontal push', unit: 'reps', eachSide: false,
      technique: 'Hands just outside shoulder width. Brace your trunk. Lower your chest between your hands and press up as one unit.',
      easier: 'Knees down', limitation: 'Keep your hips from sagging.'
    },
    'split-squat': {
      name: 'Static split squat', family: 'knee dominant', unit: 'reps', eachSide: true,
      technique: 'Stand on two tracks, one foot forward. Keep the front foot flat. Lower your back knee towards the floor, then stand through the front leg.',
      easier: 'Shorter range', limitation: 'Keep your stance fixed. Stop if you lose balance.'
    },
    'bridge': {
      name: 'Glute bridge', family: 'hip extension', unit: 'reps', eachSide: false,
      technique: 'Lie on your back, knees bent and feet planted. Lift your hips until shoulders, hips and knees line up comfortably. Lower slowly.',
      easier: 'Smaller lift', limitation: 'Avoid arching your back.'
    },
    'heel-dig': {
      name: 'Heel-dig bridge', family: 'hip extension', unit: 'reps', eachSide: false,
      technique: 'Lie on your back with knees bent. Press your heels down and gently pull them towards you without sliding. Raise and lower your hips.',
      easier: 'Ordinary glute bridge', limitation: 'Stop if your hamstrings cramp. Wait until comfortable before trying the easier option.'
    },
    'prone-w': {
      name: 'Prone W', family: 'shoulder control', unit: 'reps', eachSide: false,
      technique: 'Lie face down with arms in a W. Keep your neck long and chest still. Lift hands and elbows slightly, pause and lower.',
      easier: 'Arms supported', limitation: 'Avoid shrugging. This trains shoulder control without a loaded pull.'
    },
    'dead-bug': {
      name: 'Dead bug', family: 'trunk control', unit: 'reps', eachSide: true,
      technique: 'Lie on your back, arms up and knees over hips. Slowly reach the opposite arm and leg away. Keep your trunk still. Return and alternate.',
      easier: 'Heel taps only', limitation: 'Shorten the reach if your lower back lifts.'
    },
    'side-plank': {
      name: 'Side plank', family: 'trunk control', unit: 'seconds', eachSide: true,
      technique: 'Place your elbow below your shoulder. Raise your hips and keep your body aligned without rolling forward. Breathe normally.',
      easier: 'Bent knees', limitation: 'End the hold when your position drifts.'
    }
  }

  // Compatibility records stay out of the seven-movement field library.
  const demoOnly = {
    squat: {name:'Squat', family:'knee dominant', unit:'reps', eachSide:false,
      technique:'Feet comfortable, sit down between hips, knees track toes. Stand tall.',
      easier:'Reduce depth', limitation:''},
    'knee-press': {name:'Knee press-up', family:'horizontal push', unit:'reps', eachSide:false,
      technique:'Hands just outside shoulders. Keep knees, hips and head aligned. Lower chest under control, then press away.',
      easier:'Shorter-range knee press', limitation:''}
  }

  const reps = (movement, target, upper=target) => ({movement, target, upper, unit:'reps'})
  const press = reps('press-up',6,12)
  const split = reps('split-squat',6,10)
  const shoulder = reps('prone-w',6,10)
  const field = (id, title, opening, support, trunk) => ({
    id, title, minutes:20, blocks:[
      {label:'Opening', passes:2, items:opening},
      {label:'Support', passes:2, items:support},
      {label:'Optional', passes:1, items:[trunk], optional:true}
    ]
  })
  const templates = {
    A: field('A','A · Press first',[press,split],[reps('bridge',8,15),shoulder],reps('dead-bug',5)),
    B: field('B','B · Legs first',[split,press],[reps('heel-dig',8,12),shoulder],
      {movement:'side-plank',target:15,upper:25,unit:'seconds'}),
    demo: {id:'demo',title:'Demo',minutes:15,blocks:[
      {label:'Round 1',passes:1,items:[reps('squat',8),reps('knee-press',5),reps('bridge',8),shoulder,reps('dead-bug',4)]},
      {label:'Round 2',passes:1,items:[reps('knee-press',5),reps('squat',8),shoulder,reps('bridge',8),reps('dead-bug',4)]}
    ]}
  }

  function resolve(template) {
    const cards = []
    for (const block of template.blocks) {
      if (!Number.isSafeInteger(block.passes) || block.passes < 1) throw Error('Invalid passes')
      for (let pass=1; pass<=block.passes; pass++) {
        for (const item of block.items) {
          const id = item.movement
          const move = Object.hasOwn(exercises,id) ? exercises[id] :
            template.id==='demo' && Object.hasOwn(demoOnly,id) && demoOnly[id]
          if (!move) throw Error('Unknown movement '+id)
          if (item.unit !== move.unit) throw Error('Incorrect unit for '+id)
          if (![item.target,item.upper].every(Number.isSafeInteger) ||
              item.target < 1 || item.target > item.upper) throw Error('Invalid dose')
          cards.push({...move,...item, position:template.id+'-'+(cards.length+1),
            phase:block.label+(block.passes>1?' '+pass:''), optional:!!block.optional})
        }
      }
    }
    if (!cards.length) throw Error('Empty session')
    return {id:template.id, title:template.title, cards}
  }

  // Freeze the resolved prescription in storage before the first reveal.
  function start(id) {
    return {plan:resolve(templates[id]), results:[], draft:{}}
  }
  function record(session, skipped) {
    const {plan,results,draft} = session
    const card = plan.cards[results.length]
    if (!card) throw Error('Session already complete')
    results.push({position:card.position, variant:draft.variant ?? 'standard',
      ...(skipped ? {actual:null, skippedAmount:draft.amount} : {actual:draft.amount ?? card.target})})
    session.draft = {}
  }
  function undo(session) {
    const result = session.results.pop()
    if (result) session.draft = {variant:result.variant, amount:result.actual ?? result.skippedAmount}
  }
  function migrate(legacy) {
    function convert(values) {
      const session = start('demo')
      for (const value of values) {
        session.draft.amount = value
        record(session,value===null)
      }
      return session
    }
    return {active:legacy.active ? convert(legacy.active) : null,
      history:legacy.history.map(entry=>({...convert(entry.results),date:entry.date}))}
  }
  return {exercises, templates, resolve, start, record, undo, migrate}
})()
if (typeof module !== 'undefined') module.exports = Training
