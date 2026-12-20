'use strict'
const el=id=>document.getElementById(id)
const euro=c=>(c/100).toLocaleString('it-IT',{style:'currency',currency:'EUR',useGrouping:true})
const prodotti=[['F01','Finestra Aurora','800 × 1.200 mm',36000],['P02','Porta Luna','900 × 2.100 mm',52550],['F03','Finestra Brina','Misura mancante',null]]
const q=[1,0,0]
let mark='S',valido=true
function disegno(i) {
 const porta=i===1
 const w=porta?35:49,x=(72-w)/2
 return '<div class="shape"><svg viewBox="0 0 72 92" aria-hidden="true"><rect x="'+x+'" y="5" width="'+w+'" height="82" fill="#fff" stroke="#847f78"/><rect x="'+(x+3)+'" y="8" width="'+(w-6)+'" height="76" stroke="#a19c94" fill="'+(porta?'#f7f4ed':'#d8e6e9')+'"/>'+
 (porta?'<path d="M25 14h22v64H25z" fill="#e6d9cd" stroke="#bca997"/>':'<path d="M15 42l29-33h11L15 58zM22 84l35-39v11L31 84z" fill="#fff" opacity=".58"/><path d="M16 45L55 9v74Z" fill="none" stroke="#62747b" stroke-width=".65"/>')+
 '<path d="M'+(x+3)+' 42h7v2h-7z" fill="#151515"/></svg></div>'
}
el('items').innerHTML=prodotti.map(([cod,n,m,p],i)=>'<div class="item">'+disegno(i)+'<div class="name"><small>'+cod+' · '+m+'</small><h3>'+n+'</h3>'+(p?'<b>'+euro(p)+'</b> <small>al pezzo</small>':'')+'</div>'+(p?'<div class="count"><button aria-label="Rimuovi una '+n+'" data-i="'+i+'" data-d="-1">−</button><output id="v'+i+'"></output><button aria-label="Aggiungi una '+n+'" data-i="'+i+'" data-d="1">+</button></div>':'<span class="lock">Da verificare</span>')+'</div>').join('')
function aggiorna(){
 const numero=q[0]+q[1]
 const d=el('discount'),m=el('margin')
 valido=d.value!==''&&m.value!==''&&d.validity.valid&&m.validity.valid
 el('bad').textContent=valido?'':'Usa valori interi da 0 a 90 per entrambe le percentuali.'
 el('qty').textContent=numero+(numero===1?' articolo':' articoli')
 document.querySelectorAll('[data-i]').forEach(b=>b.disabled=+b.dataset.d>0?q[b.dataset.i]>=99:q[b.dataset.i]<=0)
 document.querySelectorAll('[data-go]').forEach(b=>b.disabled=b.dataset.go==='2'?(!valido||!numero):b.dataset.go==='1'&&!numero)
 let lista=0,costo=0,vendita=0
 el('rows').innerHTML=el('quote').innerHTML=''
 for(let i=0;i<2;i++){
  const t=q[i],[,n,mis,unit]=prodotti[i]
  el('v'+i).value=t
  if(!t)continue
  const acquisto=Math.round(unit*(100-Number(d.value))/100)
  const prezzo=valido?Math.round(acquisto*100/(100-Number(m.value))):0
  lista+=t*unit;costo+=t*acquisto;vendita+=t*prezzo
  el('rows').innerHTML+='<div class="row"><span>'+t+' × '+n+'</span><b>'+euro(t*unit)+'</b></div>'
  el('quote').innerHTML+='<div class="row"><div><b>'+n+'</b><small>'+mis+' · '+t+' × '+euro(prezzo)+'</small></div><b>'+euro(t*prezzo)+'</b></div>'
 }
 el('subtotal').textContent=euro(lista)
 el('sale').textContent=el('total').textContent=valido?euro(vendita):'—'
 el('calcolo').innerHTML=valido?[['Listino',lista],['Acquisto',costo],['Margine lordo',vendita-costo]].map(([k,n])=>'<div class="row"><span>'+k+'</span><b>'+euro(n)+'</b></div>').join(''):''
 el('logo').innerHTML=mark?'<b>'+mark+'</b>'+(mark==='S'?'Studio S':'Vetri V'):''
 document.querySelectorAll('[data-mark]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mark===mark)))
}
function passo(i){
 for(let j=0;j<3;j++)el('s'+j).hidden=j!==i
 document.querySelectorAll('nav button').forEach((b,j)=>j===i?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'))
 window.scrollTo(0,0)
}
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>passo(+b.dataset.go))
document.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{q[b.dataset.i]+=Number(b.dataset.d);aggiorna()})
document.querySelectorAll('[data-mark]').forEach(b=>b.onclick=()=>{mark=b.dataset.mark;aggiorna()})
el('discount').oninput=el('margin').oninput=aggiorna
el('restart').onclick=()=>{q[0]=1;q[1]=0;mark='S';el('discount').value=20;el('margin').value=30;aggiorna();passo(0)}
const video=document.querySelector('video')
el('video').onclick=()=>{el('guide').showModal();video.play().catch(()=>{})}
el('close').onclick=()=>el('guide').close()
el('guide').onclose=()=>video.pause()
el('print').onclick=()=>window.print()
aggiorna()
