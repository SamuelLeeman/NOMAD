const assert = require('node:assert/strict')
const {exercises, templates, resolve, start, record, undo} = require('../preview/training.js')
assert.equal(Object.keys(exercises).length,7)
for (const change of [{movement:'missing'}, {unit:'seconds'}, {target:0}]) {
  const bad = structuredClone(templates.A)
  Object.assign(bad.blocks[0].items[0], change)
  assert.throws(()=>resolve(bad),/Unknown movement|Incorrect unit|Invalid dose/)
}
const ids = new Set()
for (const id of ['A','B']) {
  const session = start(id)
  const cards = session.plan.cards
  const first = id==='A'?['press-up','split-squat']:['split-squat','press-up']
  const support = [id==='A'?'bridge':'heel-dig','prone-w']
  assert.deepEqual(cards.map(c=>c.movement),
    [...first,...first,...support,...support,id==='A'?'dead-bug':'side-plank'])
  assert.deepEqual(cards.map(c=>c.target),[6,6,6,6,8,6,8,6,id==='A'?5:15])
  for (const [index,card] of cards.entries()) {
    assert(!ids.has(card.position))
    ids.add(card.position)
    assert.equal(card.optional,index===8)
    assert.equal(card.eachSide,['split-squat','dead-bug','side-plank'].includes(card.movement))
    assert.equal(card.unit,card.movement==='side-plank'?'seconds':'reps')
    record(session,false)
  }
  assert.throws(()=>record(session,false),/already complete/)
  undo(session)
  assert.equal(session.draft.amount,id==='A'?5:15)
}
const skipped = start('B')
skipped.draft = {amount:9, variant:'easier'}
record(skipped,true)
assert.equal(skipped.results[0].actual,null)
undo(skipped)
assert.deepEqual(skipped.draft,{amount:9, variant:'easier'})
console.log('PASS training templates')
