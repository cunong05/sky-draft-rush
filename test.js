const assert=require('assert');const {HEROES,levelFor,makeRound,pointsFor,rankFor,addToBoard}=require('./game.js');
assert.strictEqual(HEROES.length,16);
assert.strictEqual(new Set(HEROES.map(h=>h.role)).size,16);
assert.strictEqual(levelFor(0).cards,4);assert.strictEqual(levelFor(5).cards,5);assert.strictEqual(levelFor(12).cards,6);
for(const correct of [0,5,12])for(let i=0;i<300;i++){const r=makeRound(Math.random,correct);assert.strictEqual(r.cards.length,levelFor(correct).cards);assert.strictEqual(new Set(r.cards.map(h=>h.role)).size,r.cards.length);assert.ok(r.cards.includes(r.target))}
assert.ok(pointsFor(5,3000)>pointsFor(0,3000));assert.ok(pointsFor(0,0,3)>pointsFor(0,0,1));
assert.strictEqual(rankFor(7000),'Grand Final MVP');assert.strictEqual(rankFor(0),'Rookie');
const b=addToBoard([{score:100,rank:'Rookie',date:'2026-12-22'}],{score:500,rank:'Rookie',date:'2026-12-22'});
assert.strictEqual(b[0].score,500);assert.strictEqual(addToBoard(b,{score:1,rank:'Rookie',date:'x'}).length,3);
console.log('9 tests passed');
