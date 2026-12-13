const menu=document.querySelector('#menu'),nav=document.querySelector('nav')
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(e.target!==menu)toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){toggle(false);menu.focus()}})
function highlight(){let active='overview';document.querySelectorAll('section,footer').forEach(s=>{if(s.getBoundingClientRect().top<150)active=s.id});nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+active))}
window.addEventListener('scroll',highlight,{passive:true});highlight()
document.querySelectorAll('.art').forEach((el,k)=>{
let paths=''
for(let j=0;j<36;j++){
let d=''
for(let i=0;i<=400;i+=2){
let x=i-200,y=k===0?100+(j-18)*4+Math.sin(x/32+j*.078)*45*Math.exp(-x*x/10500):k===1?100+Math.sin(x/20+j*.11)*Math.cos(x/68)*78:100+(j-18)*4*Math.cos(x/68)+Math.sin(x/87)*26
d+=(i?'L':'M')+i+' '+y.toFixed(1)
}
paths+='<path stroke="'+(j%9===0?'#fcfbf7':'#ff6429')+'" d="'+d+'"/>'
}
el.innerHTML='<svg aria-hidden="true" viewBox="0 0 400 200" fill="none" stroke-width="1">'+paths+'</svg>'
})
