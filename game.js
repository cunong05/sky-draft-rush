const HEROES=[
 {name:'Vela',role:'SUPPORT',icon:'✚',color:'#7dd3fc'},
 {name:'Orin',role:'SNIPER',icon:'◎',color:'#ffd166'},
 {name:'Bram',role:'TANK',icon:'⬢',color:'#a7f3d0'},
 {name:'Kite',role:'SCOUT',icon:'➤',color:'#fda4af'},
 {name:'Mira',role:'MAGE',icon:'✦',color:'#c4b5fd'},
 {name:'Dash',role:'DUELIST',icon:'⚡',color:'#fdba74'},
 {name:'Noa',role:'HEALER',icon:'♥',color:'#86efac'},
 {name:'Rook',role:'GUARDIAN',icon:'♜',color:'#93c5fd'}];
function shuffle(a,rng=Math.random){const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[x[i],x[j]]=[x[j],x[i]]}return x}
function makeRound(rng=Math.random){const cards=shuffle(HEROES,rng).slice(0,4);const target=cards[Math.floor(rng()*4)];return{cards,target}}
function pointsFor(streak,msLeft){return 100+Math.min(streak,10)*20+Math.max(0,Math.round(msLeft/100))}
function rankFor(score){if(score>=4200)return'Grand Final MVP';if(score>=3000)return'Star Drafter';if(score>=1800)return'Booth Pro';if(score>=900)return'Rising Rookie';return'Rookie'}
if(typeof module!=='undefined')module.exports={HEROES,shuffle,makeRound,pointsFor,rankFor};
if(typeof document!=='undefined'){
 const $=id=>document.getElementById(id);let score=0,streak=0,bestStreak=0,correct=0,attempts=0,timeLeft=45,round=null,roundStart=0,timer=null,locked=false;
 $('best').textContent=localStorage.getItem('skyDraftBest')||0;
 function beep(ok){try{const ctx=new(window.AudioContext||window.webkitAudioContext)();const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=ok?880:220;o.connect(g);g.connect(ctx.destination);g.gain.setValueAtTime(.08,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.18);o.start();o.stop(ctx.currentTime+.2)}catch(e){}}
 function hud(){$('score').textContent=score;$('streak').textContent=streak;$('time').textContent=Math.max(0,Math.ceil(timeLeft));$('barFill').style.width=Math.max(0,timeLeft/45*100)+'%'}
 function next(){locked=false;round=makeRound();roundStart=performance.now();$('target').textContent='PICK '+round.target.role;
  $('cards').innerHTML=round.cards.map((h,i)=>`<button class="card" data-role="${h.role}" aria-label="Pick ${h.name}, ${h.role}"><div class="avatar" style="background:${h.color}">${h.icon}</div><h3>${h.name}</h3><div class="role">${h.role}</div><span class="key">${i+1}</span></button>`).join('');
  document.querySelectorAll('.card').forEach(c=>c.onclick=()=>pick(c));}
 function pick(card){if(locked||timeLeft<=0)return;locked=true;attempts++;const ok=card.dataset.role===round.target.role;
  if(ok){const pts=pointsFor(streak,Math.max(0,4000-(performance.now()-roundStart)));score+=pts;streak++;bestStreak=Math.max(bestStreak,streak);correct++;card.classList.add('good');$('feedback').textContent=`Correct +${pts}. Streak ${streak}.`;beep(true)}
  else{streak=0;timeLeft=Math.max(0,timeLeft-2);card.classList.add('bad');$('feedback').textContent=`Wrong role. Minus 2 seconds. Coach wanted ${round.target.role}.`;beep(false)}
  hud();setTimeout(()=>timeLeft>0?next():finish(),650)}
 function start(){score=streak=bestStreak=correct=attempts=0;timeLeft=45;$('attract').hidden=true;$('result').hidden=true;$('play').hidden=false;$('feedback').textContent='Ready';hud();next();
  clearInterval(timer);timer=setInterval(()=>{timeLeft-=.1;hud();if(timeLeft<=0)finish()},100)}
 function finish(){if($('result').hidden===false)return;clearInterval(timer);timeLeft=0;hud();$('play').hidden=true;$('result').hidden=false;
  const acc=attempts?Math.round(correct/attempts*100):0;$('rank').textContent=rankFor(score);
  $('summary').textContent=`Score ${score}. Correct ${correct} of ${attempts} picks (${acc}%). Best streak ${bestStreak}.`;
  const best=Math.max(score,Number(localStorage.getItem('skyDraftBest')||0));localStorage.setItem('skyDraftBest',best);$('best').textContent=best}
 $('startBtn').onclick=start;$('againBtn').onclick=start;
 document.addEventListener('keydown',e=>{const n=Number(e.key);if(n>=1&&n<=4){const c=document.querySelectorAll('.card')[n-1];if(c)pick(c)}});
 hud();
}
