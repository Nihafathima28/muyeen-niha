const scenes=[...document.querySelectorAll(".scene")],dots=[];
let current=0,paused=false,timer=null;
const bar=document.getElementById("progressBar");
function show(n){current=Math.max(0,Math.min(scenes.length-1,n));scenes.forEach((s,i)=>s.classList.toggle("active",i===current));bar.style.width=((current+1)/scenes.length*100)+"%";resetAuto();}
function resetAuto(){clearTimeout(timer);if(!paused && current<scenes.length-1)timer=setTimeout(()=>show(current+1),11000);}
document.querySelectorAll(".next").forEach(b=>b.addEventListener("click",e=>{e.stopPropagation();show(current+1)}));
document.getElementById("back").onclick=()=>show(current-1);
document.getElementById("forward").onclick=()=>show(current+1);
document.getElementById("pause").onclick=()=>{paused=!paused;document.getElementById("pause").textContent=paused?"▶":"Ⅱ";paused?clearTimeout(timer):resetAuto()};
document.addEventListener("keydown",e=>{if(e.key==="ArrowRight")show(current+1);if(e.key==="ArrowLeft")show(current-1);if(e.key===" ")document.getElementById("pause").click()});
let sx=0;document.addEventListener("touchstart",e=>sx=e.touches[0].clientX,{passive:true});document.addEventListener("touchend",e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>55)show(current+(dx<0?1:-1))},{passive:true});

document.querySelectorAll(".card").forEach(c=>c.addEventListener("click",()=>{c.classList.toggle("open");c.setAttribute("aria-expanded",c.classList.contains("open"))}));

const qs=[
["Who stole whose heart first?",["You stole mine ❤️","I stole yours 😌","We both know it was inevitable ✨"]],
["Who is more stubborn?",["You 😂","Me 😇","Let's not start a fight here 😭"]],
["Who fell harder?",["You 🥹","Me ❤️","Definitely both of us"]],
["What are you getting by marrying me?",["A loving wife ❤️","A best friend 🫶","A lifetime supply of my nonsense 😂","All of the above"]],
["Are you ready to be stuck with me forever?",["Yes, absolutely ❤️","Do I have a choice? 😂","Forever sounds perfect."]]
];
let qi=0;const quiz=document.getElementById("quiz"),prog=document.getElementById("prog");
function renderQuiz(){prog.textContent=`0${qi+1} / 05`;const[q,os]=qs[qi];quiz.innerHTML=`<div class="qtext">${q}</div><div class="opts">${os.map((x,i)=>`<button class="opt" data-i="${i}">${x}</button>`).join("")}</div>`;quiz.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{quiz.querySelectorAll(".opt").forEach(x=>x.disabled=true);b.classList.add("selected");setTimeout(()=>{qi++;qi<qs.length?renderQuiz():result()},450)})}
function result(){prog.textContent="05 / 05";quiz.innerHTML=`<div class="result"><p class="eyebrow">You passed the only test that matters</p><h3>✨ Congratulations! ✨</h3><p>You're officially stuck with me forever.<br><br>No refunds.<br>No exchanges.<br>No escape. 😂❤️</p><button class="btn" id="continue">Continue ↓</button></div>`;document.getElementById("continue").onclick=()=>show(6)}
renderQuiz();

document.getElementById("forever").onclick=()=>{document.getElementById("settled").classList.add("show");paused=true;clearTimeout(timer);for(let i=0;i<60;i++){const p=document.createElement("span");p.className="particle";p.textContent=Math.random()>.28?"♡":"✦";p.style.left=Math.random()*100+"%";p.style.animationDelay=Math.random()*1.6+"s";p.style.fontSize=12+Math.random()*20+"px";document.getElementById("particles").appendChild(p);setTimeout(()=>p.remove(),6000)}};

document.getElementById("soundBtn").onclick=()=>{const b=document.getElementById("soundBtn");b.textContent=b.textContent==="SOUND OFF"?"SOUND ON":"SOUND OFF"};
show(0);
