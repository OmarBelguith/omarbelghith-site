
document.addEventListener('DOMContentLoaded',()=>{
 const burger=document.querySelector('.burger'),links=document.querySelector('.navlinks');
 if(burger)burger.addEventListener('click',()=>{const o=links.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
 // rotating greetings
 const g=document.getElementById('greet');
 if(g){const lines=[['EN','If your AI demo works and production doesn\u2019t \u2014 that\u2019s my conversation.'],['AR','\u0625\u0630\u0627 \u0643\u0627\u0646 \u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u062a\u062c\u0631\u064a\u0628\u064a \u064a\u0639\u0645\u0644 \u0648\u0627\u0644\u0625\u0646\u062a\u0627\u062c \u0644\u0627 \u064a\u0639\u0645\u0644\u060c \u0641\u0647\u0630\u0627 \u062d\u062f\u064a\u062b\u064a.'],['FR','Si la d\u00e9mo marche et pas la production, c\u2019est ma conversation.'],['DE','Wenn die Demo l\u00e4uft, aber die Produktion nicht \u2014 dann reden wir.']];let i=0;
  const tick=()=>{g.innerHTML='<span>'+lines[i][0]+'</span> &nbsp;'+lines[i][1];i=(i+1)%lines.length};tick();setInterval(tick,3600)}
 // reveal + counters + bars
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');
   e.target.querySelectorAll('[data-count]').forEach(el=>{const end=parseFloat(el.dataset.count),dec=el.dataset.count.includes('.')?1:0,suf=el.dataset.suffix||'';let t0=null;
     const step=t=>{if(!t0)t0=t;const p=Math.min((t-t0)/1300,1);el.textContent=(end*(1-Math.pow(1-p,3))).toFixed(dec)+suf;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)});
   e.target.querySelectorAll('.bar i').forEach(b=>b.style.width=b.dataset.w+'%');
   io.unobserve(e.target)}),{threshold:.18});
 document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
 // eval tabs
 const tabs=document.querySelectorAll('.tab[data-panel]');
 tabs.forEach(t=>t.addEventListener('click',()=>{tabs.forEach(x=>x.setAttribute('aria-selected','false'));t.setAttribute('aria-selected','true');
   document.querySelectorAll('.panel').forEach(p=>p.hidden=p.id!==t.dataset.panel)}));
 // rbac demo
 const roleBtns=document.querySelectorAll('[data-role]');
 const setRole=r=>{roleBtns.forEach(b=>b.setAttribute('aria-selected',b.dataset.role===r?'true':'false'));
   document.querySelectorAll('.doc').forEach(d=>{const locked=d.dataset.access==='hr'&&r!=='hr';d.classList.toggle('locked',locked);
     d.querySelector('.state').textContent=locked?'NEVER SCORED':'SEARCHABLE';d.querySelector('.state').className='state '+(locked?'lock':'open')});
   const v=document.getElementById('rbac-verdict');if(v)v.textContent=r==='hr'?'HR role: salary bands searchable. Correct.':'Employee role: HR documents are removed before search \u2014 the model never sees them.'};
 roleBtns.forEach(b=>b.addEventListener('click',()=>setRole(b.dataset.role)));
 if(roleBtns.length)setRole('employee');
});
