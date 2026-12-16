const prefix='garden:'+self.registration.scope+':'
const version=prefix+'dd675fd44c116a'
const paths=["index.html","game.js","style.css","install.js","app.webmanifest","assets/1.jpg","assets/10.jpg","assets/11.jpg","assets/12.jpg","assets/2.jpg","assets/3.jpg","assets/4.jpg","assets/5.jpg","assets/6.jpg","assets/7.jpg","assets/8.jpg","assets/9.jpg","assets/icon.png","assets/launch.jpg","assets/menu.jpg","assets/pieces.jpg","assets/small.png"]
const home=new URL('index.html',self.registration.scope).href
const urls=new Set(paths.map(f=>new URL(f,self.registration.scope).href))
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.addAll([...urls].map(url=>new Request(url,{cache:'reload',redirect:'error'})))
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(let name of await caches.keys())if(name.startsWith(prefix)&&name!==version)await caches.delete(name)
 await clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 u.search=''
 const key=u.href===self.registration.scope?home:u.href
 if(!urls.has(key)||e.request.method!=='GET')return
 e.respondWith((async()=>{
 const cache=await caches.open(version)
 const found=await cache.match(key)
 if(found)return found
 const response=await fetch(key,{redirect:'error'})
 if(response.ok)await cache.put(key,response.clone())
 return response
 })())
})
self.addEventListener('message',e=>{
 if(e.data!=='ready')return
 e.waitUntil((async()=>{
 const cache=await caches.open(version)
 const keys=new Set((await cache.keys()).map(r=>r.url))
 e.source.postMessage([...urls].every(u=>keys.has(u))?'ready':'missing')
 })())
})
