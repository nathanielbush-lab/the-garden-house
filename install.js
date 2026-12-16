function statusNote(message){
 window.offlineNote=message
 const label=document.getElementById('offlineStatus')
 if(label)label.textContent=message
}
async function offlineSetup(){
 try{
  navigator.serviceWorker.addEventListener('message',e=>statusNote(e.data==='ready'?'Ready for offline play.':'Reconnect to finish saving the games.'))
  await navigator.serviceWorker.register('./sw.js')
  const r=await navigator.serviceWorker.ready
  r.active.postMessage('ready')
  navigator.storage?.persist?.().catch(()=>{})
 }catch{statusNote('Offline setup unavailable. Open the secure game address while connected.')}
}
offlineSetup()
