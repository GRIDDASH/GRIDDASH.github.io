// Local media viewer. The static page and full-size links work without scripting.
const display=document.getElementById('dashboard')
const viewer=document.querySelector('dialog')
const themes=document.querySelectorAll('[data-theme]')
for(const button of themes)button.addEventListener('click',()=>{
 const theme=button.dataset.theme
 for(const item of themes)item.setAttribute('aria-pressed',String(button===item))
 display.src=theme.replaceAll(' ','')+'.png'
 document.getElementById('pairing').textContent=theme+' // '+button.dataset.type
 display.alt='GRID '+theme+' with '+button.dataset.type+' typography and sample weather, aircraft, seismic map, market indicators and hardware gauges'
 display.closest('a').href=display.src
 document.getElementById('expand').href=display.src
})
if(viewer?.showModal){
 const image=viewer.querySelector('img')
 document.querySelectorAll('a[data-zoom]').forEach(a=>a.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  image.src=a.href
  image.alt=(a.querySelector('img')||display).alt
  viewer.showModal()
 }))
 viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()})
}
