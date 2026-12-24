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

00:00:00.000 --> 00:00:02.100
[Soft electronic music]
GRID for Windows 11

00:00:02.150 --> 00:00:05.190
Basic Overview shows sample weather,
aircraft and global events.

00:00:05.250 --> 00:00:08.190
Premium Systems Focus shows
which apps are busy.

00:00:08.250 --> 00:00:10.790
Pick your widgets in Premium Compact.

00:00:10.850 --> 00:00:13.490
Premium Ticker has Standard,
Slim and Dual layouts.

00:00:13.550 --> 00:00:15.890
Premium can run two dashboards.

00:00:15.950 --> 00:00:18.000
GRID. Your desktop observatory.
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
 const subjects={
  Overview:'Overview with sample weather, aircraft, world events and hardware gauges',
  Systems:'Systems Focus with example process groups, hardware histories and network traffic',
  Compact:'Compact widgets with memory, CPU, weather, network and storage examples',
  Ticker:'Ticker in Standard, Slim and Dual from top to bottom with sample headlines'
 }
 const anchors={Overview:'#preview',Systems:'#systems',Compact:'#compact',Ticker:'#ticker'}
 const fromHash=()=>Object.keys(anchors).find(key=>anchors[key]===location.hash)
 let profile=fromHash()||'Overview'
 function preview(){
  const {theme,type}=selected.dataset
  for(const item of profiles){
   const key=item.dataset.profile
   item.setAttribute('aria-pressed',String(key===profile))
   document.getElementById(key.toLowerCase()+'Info').hidden=key!==profile
  }
  for(const item of themes)item.setAttribute('aria-pressed',String(item===selected))
  const file=(profile==='Overview'?'':profile+'-')+theme.replaceAll(' ','')+'.png'
  const subject=subjects[profile]
  const basicStyle=['Phosphor','Ember'].includes(theme)&&type==='Original'
  document.getElementById('edition').textContent=profile==='Overview'
   ?basicStyle?'Free Overview':'Free Overview · Premium styling'
   :'Premium · '+(profile==='Systems'?'Systems Focus':profile)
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
  profile=button.dataset.profile
  history.replaceState(null,'',anchors[profile])
  preview()
 })
 window.addEventListener('hashchange',()=>{
  if(location.hash==='#trial')document.getElementById('trial').open=true
  if(!fromHash())return
  profile=fromHash()
  preview()
 })
 if(location.hash==='#trial')document.getElementById('trial').open=true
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
