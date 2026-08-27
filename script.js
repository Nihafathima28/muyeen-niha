const revealEls=document.querySelectorAll(".reveal");
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")}),{threshold:.16});
revealEls.forEach(x=>observer.observe(x));

document.querySelectorAll(".love-card").forEach(card=>{
  card.addEventListener("click",()=>{
    const open=card.classList.toggle("open");
    card.setAttribute("aria-expanded",open);
    card.scrollIntoView({behavior:"smooth",block:"center"});
  });
});

const questions=[
["Who stole whose heart first?",["You stole mine ❤️","I stole yours 😌","We both know it was inevitable ✨"]],
["Who is more stubborn?",["You 😂","Me 😇","Let's not start a fight here 😭"]],
["Who fell harder?",["You 🥹","Me ❤️","Definitely both of us"]],
["What are you getting by marrying me?",["A loving wife ❤️","A best friend 🫶","A lifetime supply of my nonsense 😂","All of the above"]],
["Are you ready to be stuck with me forever?",["Yes, absolutely ❤️","Do I have a choice? 😂","Forever sounds perfect."]]
];
let qi=0;const quiz=document.getElementById("quiz"),progress=document.getElementById("progress");
function renderQuiz(){
  progress.style.width=((qi+1)/5*100)+"%";
  const [q,opts]=questions[qi];
  quiz.innerHTML=`<div class="q-number">QUESTION 0${qi+1} / 05</div><div class="qtext">${q}</div><div class="opts">${opts.map((o,i)=>`<button class="opt" data-i="${i}">${o}</button>`).join("")}</div>`;
  quiz.querySelectorAll(".opt").forEach(b=>b.addEventListener("click",()=>{
    quiz.querySelectorAll(".opt").forEach(x=>x.disabled=true);b.classList.add("selected");
    setTimeout(()=>{qi++;qi<5?renderQuiz():showResult()},450);
  }));
}
function showResult(){
  progress.style.width="100%";
  quiz.innerHTML=`<div class="result"><div class="q-number">THE ONLY RESULT THAT MATTERS</div><h3>✨ Congratulations! ✨</h3><p>You're officially stuck with me forever.<br><br>No refunds.<br>No exchanges.<br>No escape. 😂❤️</p></div>`;
}
renderQuiz();

document.getElementById("forever").addEventListener("click",()=>{
  document.getElementById("settled").classList.add("show");
  const box=document.getElementById("hearts");
  for(let i=0;i<65;i++){
    const h=document.createElement("span");h.className="heart";h.textContent=Math.random()>.25?"♡":"✦";
    h.style.left=Math.random()*100+"%";h.style.fontSize=(12+Math.random()*22)+"px";h.style.animationDelay=(Math.random()*1.5)+"s";
    box.appendChild(h);setTimeout(()=>h.remove(),6000);
  }
});
