/* Nur für die Web-App: offline spielen und Updates holen */
if('serviceWorker'in navigator&&location.protocol.startsWith('http')){
const sw=navigator.serviceWorker,alt=sw.controller;let neu=false;
/* Ein Update greift nur auf der Startseite des Spiels, nie mitten in einem Match */
const frei=()=>document.getElementById('mgo')&&!document.getElementById('v-spielen').hidden;
const wechsel=r=>{if(r.waiting&&alt&&!neu&&frei()){neu=true;r.waiting.postMessage('neu')}};
sw.addEventListener('controllerchange',()=>{if(neu)location.reload()});
sw.register('sw.js',{updateViaCache:'none'}).then(r=>{wechsel(r);r.addEventListener('updatefound',()=>{const w=r.installing;if(w)w.addEventListener('statechange',()=>w.state=='installed'&&wechsel(r))});
setInterval(()=>wechsel(r),4000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})}).catch(()=>{});
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}
