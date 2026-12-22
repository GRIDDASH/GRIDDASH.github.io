// Local media viewer. The static page and full-size links work without scripting.
const display=document.getElementById('dashboard')
const viewer=document.querySelector('dialog:not(#tour)')
const tour=document.getElementById('tour')
if(tour?.showModal){
 const watch=document.getElementById('watch')
 const video=tour.querySelector('video')
 const captions=video.querySelector('track')
 // A directly opened HTML file cannot fetch a sibling caption track in Edge.
 const offlineCaptions=`WEBVTT

00:00:00.000 --> 00:00:03.000
[Soft electronic music]
GRID, a sci-fi dashboard for Windows

00:00:03.100 --> 00:00:07.470
Overview shows example weather,
nearby flights and world events.

00:00:07.560 --> 00:00:11.950
Systems Focus compares apps,
memory use and network traffic.

00:00:12.060 --> 00:00:14.950
Ten palettes and five type styles.

00:00:15.050 --> 00:00:17.970
Your second screen. Your command center.
[Music fades]`
 watch.setAttribute('aria-haspopup','dialog')
 watch.addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
  event.preventDefault()
  tour.showModal()
  if(!video.src){
   captions.src=location.protocol==='file:'?URL.createObjectURL(new Blob([offlineCaptions+'\n'],{type:'text/vtt'})):captions.dataset.src
   video.src=watch.href
  }
  video.play().catch(()=>{/* Playback is also available from the native controls. */})
 })
 tour.addEventListener('click',e=>{if(e.target===tour)tour.close()})
 tour.addEventListener('close',()=>{video.pause();video.currentTime=0})
}
const themes=document.querySelectorAll('[data-theme]')
if(display){
 const profiles=document.querySelectorAll('[data-profile]')
 let selected=document.querySelector('[data-theme][aria-pressed=true]')
 let systems=location.hash==='#systems'
 function preview(){
  const {theme,type}=selected.dataset
  for(const item of profiles)item.setAttribute('aria-pressed',String((item.dataset.profile==='Systems')===systems))
  for(const item of themes)item.setAttribute('aria-pressed',String(item===selected))
  document.getElementById('overviewInfo').hidden=systems
  document.getElementById('systemsInfo').hidden=!systems
  const file=(systems?'Systems-':'')+theme.replaceAll(' ','')+'.png'
  const subject=systems?'Systems Focus with example process groups, hardware histories and network traffic':'Overview with sample weather, aircraft, world events and hardware gauges'
  display.alt='GRID '+subject+' in '+theme+' with '+type+' typography'
  display.src=file
  display.closest('a').href=file
  document.getElementById('expand').href=file
  document.getElementById('pairing').textContent=theme+' // '+type
 }
 for(const button of themes)button.addEventListener('click',()=>{
  selected=button
  preview()
 })
 for(const button of profiles)button.addEventListener('click',()=>{
  systems=button.dataset.profile==='Systems'
  history.replaceState(null,'',systems?'#systems':'#preview')
  preview()
 })
 window.addEventListener('hashchange',()=>{
  if(location.hash!=='#systems'&&location.hash!=='#preview')return
  systems=location.hash==='#systems'
  preview()
 })
 preview()
}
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
