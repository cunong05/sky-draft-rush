const HEROES=[
 {name:'Vela',role:'SUPPORT',icon:'✚',color:'#7dd3fc'},{name:'Orin',role:'SNIPER',icon:'◎',color:'#ffd166'},
 {name:'Bram',role:'TANK',icon:'⬢',color:'#a7f3d0'},{name:'Kite',role:'SCOUT',icon:'➤',color:'#fda4af'},
 {name:'Mira',role:'MAGE',icon:'✦',color:'#c4b5fd'},{name:'Dash',role:'DUELIST',icon:'⚡',color:'#fdba74'},
 {name:'Noa',role:'HEALER',icon:'♥',color:'#86efac'},{name:'Rook',role:'GUARDIAN',icon:'♜',color:'#93c5fd'},
 {name:'Ivy',role:'TRAPPER',icon:'❋',color:'#bef264'},{name:'Sol',role:'STRIKER',icon:'☀',color:'#fde68a'},
 {name:'Nyx',role:'ASSASSIN',icon:'☾',color:'#a5b4fc'},{name:'Pax',role:'DIPLOMAT',icon:'⚖',color:'#fbcfe8'},
 {name:'Echo',role:'BARD',icon:'♫',color:'#67e8f9'},{name:'Forge',role:'ENGINEER',icon:'⚙',color:'#fca5a5'},
 {name:'Wren',role:'NAVIGATOR',icon:'✈',color:'#bae6fd'},{name:'Onyx',role:'WARDEN',icon:'◆',color:'#d8b4fe'}];
const LEVELS=[{level:1,name:'Booth Rookie',cards:4,need:0},{level:2,name:'Draft Rising',cards:5,need:5},{level:3,name:'Grand Final',cards:6,need:12}];
function levelFor(correct){let cur=LEVELS[0];for(const l of LEVELS)if(correct>=l.need)cur=l;return cur}
function shuffle(a,rng=Math.random){const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[x[i],x[j]]=[x[j],x[i]]}return x}
function makeRound(rng=Math.random,correct=0){const n=levelFor(correct).cards;const cards=shuffle(HEROES,rng).slice(0,n);const target=cards[Math.floor(rng()*n)];return{cards,target,level:levelFor(correct)}}
function pointsFor(streak,msLeft,level=1){return 100+Math.min(streak,10)*20+Math.max(0,Math.round(msLeft/100))+(level-1)*50}
function rankFor(score){if(score>=6000)return'Grand Final MVP';if(score>=4200)return'Star Drafter';if(score>=2500)return'Booth Pro';if(score>=1200)return'Rising Rookie';return'Rookie'}
function addToBoard(board,entry){return[...board,entry].sort((a,b)=>b.score-a.score).slice(0,5)}
if(typeof module!=='undefined')module.exports={HEROES,LEVELS,levelFor,shuffle,makeRound,pointsFor,rankFor,addToBoard};
if(typeof document!=='undefined'){
 const $=id=>document.getElementById(id);let score=0,streak=0,bestStreak=0,correct=0,attempts=0,timeLeft=45,round=null,roundStart=0,timer=null,locked=false,level=1;
 const board=()=>{try{return JSON.parse(localStorage.getItem('skyDraftBoard')||'[]')}catch(e){return[]}};
 function renderBoard(el){const b=board();el.innerHTML=b.length?b.map((e,i)=>`<li><b>#${i+1}</b> ${e.score} <span>${e.rank} · ${e.date}</span></li>`).join(''):'<li>No scores yet. Be the first.</li>'}
 $('best').textContent=localStorage.getItem('skyDraftBest')||0;renderBoard($('board'));renderBoard($('boardResult'));
 function beep(ok){try{const ctx=new(window.AudioContext||window.webkitAudioContext)();const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=ok?880:220;o.connect(g);g.connect(ctx.destination);g.gain.setValueAtTime(.08,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.18);o.start();o.stop(ctx.currentTime+.2)}catch(e){}}
 function hud(){$('score').textContent=score;$('streak').textContent=streak;$('time').textContent=Math.max(0,Math.ceil(timeLeft));$('level').textContent=level+' '+levelFor(correct).name;$('barFill').style.width=Math.max(0,timeLeft/45*100)+'%';document.body.dataset.level=level}
 function next(){locked=false;round=makeRound(Math.random,correct);roundStart=performance.now();$('target').textContent='PICK '+round.target.role;
  $('cards').dataset.count=round.cards.length;
  $('cards').innerHTML=round.cards.map((h,i)=>`<button class="card" data-role="${h.role}" aria-label="Pick ${h.name}, ${h.role}"><div class="avatar" style="background:${h.color}">${h.icon}</div><h3>${h.name}</h3><div class="role">${h.role}</div><span class="key">${i+1}</span></button>`).join('');
  document.querySelectorAll('.card').forEach(c=>c.onclick=()=>pick(c));}
 function pick(card){if(locked||timeLeft<=0)return;locked=true;attempts++;const ok=card.dataset.role===round.target.role;
  if(ok){const pts=pointsFor(streak,Math.max(0,4000-(performance.now()-roundStart)),level);score+=pts;streak++;bestStreak=Math.max(bestStreak,streak);correct++;card.classList.add('good');
   const nl=levelFor(correct).level;if(nl>level){level=nl;timeLeft=Math.min(45,timeLeft+5);$('feedback').textContent=`LEVEL UP! ${levelFor(correct).name}. +5 seconds, ${levelFor(correct).cards} cards now.`;document.body.classList.add('flash');setTimeout(()=>document.body.classList.remove('flash'),500)}
   else $('feedback').textContent=`Correct +${pts}. Streak ${streak}.`;beep(true)}
  else{streak=0;timeLeft=Math.max(0,timeLeft-2);card.classList.add('bad');$('feedback').textContent=`Wrong role. Minus 2 seconds. Coach wanted ${round.target.role}.`;beep(false)}
  hud();setTimeout(()=>timeLeft>0?next():finish(),700)}
 function start(){score=streak=bestStreak=correct=attempts=0;level=1;timeLeft=45;$('attract').hidden=true;$('result').hidden=true;$('play').hidden=false;$('feedback').textContent='Ready';hud();next();
  clearInterval(timer);timer=setInterval(()=>{timeLeft-=.1;hud();if(timeLeft<=0)finish()},100)}
 function finish(){if($('result').hidden===false)return;clearInterval(timer);timeLeft=0;hud();$('play').hidden=true;$('result').hidden=false;
  const acc=attempts?Math.round(correct/attempts*100):0;$('rank').textContent=rankFor(score);
  $('summary').textContent=`Score ${score}. Correct ${correct} of ${attempts} picks (${acc}%). Best streak ${bestStreak}. Reached level ${level}.`;
  const best=Math.max(score,Number(localStorage.getItem('skyDraftBest')||0));localStorage.setItem('skyDraftBest',best);$('best').textContent=best;
  if(score>0){localStorage.setItem('skyDraftBoard',JSON.stringify(addToBoard(board(),{score,rank:rankFor(score),date:new Date().toISOString().slice(0,10)})))}
  renderBoard($('board'));renderBoard($('boardResult'))}
 $('startBtn').onclick=start;$('againBtn').onclick=start;
 document.addEventListener('keydown',e=>{const n=Number(e.key);if(n>=1&&n<=6){const c=document.querySelectorAll('.card')[n-1];if(c)pick(c)}});
 hud();
}
