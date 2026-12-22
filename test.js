const assert=require('assert');const {HEROES,makeRound,pointsFor,rankFor}=require('./game.js');
assert.strictEqual(HEROES.length,8);
for(let i=0;i<500;i++){const r=makeRound();assert.strictEqual(r.cards.length,4);assert.strictEqual(new Set(r.cards.map(h=>h.role)).size,4);assert.ok(r.cards.includes(r.target))}
assert.ok(pointsFor(5,3000)>pointsFor(0,3000));
assert.strictEqual(rankFor(5000),'Grand Final MVP');
assert.strictEqual(rankFor(0),'Rookie');
console.log('5 tests passed');
