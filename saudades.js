
document.addEventListener('DOMContentLoaded',()=>{
 const b=document.getElementById('menuBtn'),m=document.getElementById('menu');
 if(b&&m){b.addEventListener('click',()=>{const o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});
 document.addEventListener('click',e=>{if(!e.target.closest('.menuwrap'))m.classList.remove('open')});}
 const s=document.getElementById('busca');
 if(s){s.addEventListener('input',()=>{const q=s.value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  document.querySelectorAll('.dcard').forEach(c=>{c.style.display=c.dataset.search.includes(q)?'':'none'});
  const n=[...document.querySelectorAll('.dcard')].filter(c=>c.style.display!=='none').length;
  document.getElementById('resultado').textContent=n+' década(s) encontrada(s)';});}
 if(window.QUIZ){
  let feitos=0,acertos=0;const box=document.getElementById('quiz');
  window.QUIZ.forEach((q,qi)=>{
   const d=document.createElement('div');d.className='quizq';
   d.innerHTML='<strong>'+(qi+1)+'. '+q.q+'</strong>';
   const ex=document.createElement('div');ex.className='explica';
   q.op.forEach((op,oi)=>{const btn=document.createElement('button');btn.className='opt';btn.type='button';btn.textContent=op;
    btn.addEventListener('click',()=>{if(d.dataset.done)return;d.dataset.done=1;feitos++;
     if(oi===q.c){acertos++;btn.classList.add('certo')}else{btn.classList.add('errado');
      d.querySelectorAll('.opt')[q.c].classList.add('certo')}
     ex.textContent=q.ex;ex.classList.add('show');
     document.getElementById('placar').textContent='Placar: '+acertos+' de '+feitos+' respondida(s)'+(feitos===window.QUIZ.length?' — fim! Você acertou '+acertos+' de '+window.QUIZ.length+'.':'');
    });d.appendChild(btn);});
   d.appendChild(ex);box.appendChild(d);});
  document.getElementById('refazer').addEventListener('click',()=>location.reload());
 }
});
