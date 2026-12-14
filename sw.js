var C="ws-v2.1.2";
var F=["./","index.html","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","icons/apple-touch-icon.png","icons/favicon-32.png","icons/logo.svg"];
var O=["orig-compare.html","orig-layers.html"];
function fill(){return caches.open(C).then(function(c){return Promise.all(F.concat(O).map(function(u){return c.match(u).then(function(m){return m||fetch(new Request(u,{cache:"reload"})).then(function(r){if(r.ok&&!r.redirected)return c.put(u,r)}).catch(function(){})})}))}).catch(function(){})}
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return Promise.all(F.map(function(u){return fetch(new Request(u,{cache:"reload"})).then(function(r){if(!r.ok)throw new Error(u);return c.put(u,r)})}))}).then(fill).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf("ws-")===0&&x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}).then(fill))});
self.addEventListener("fetch",function(e){
 if(e.request.method!=="GET")return;
 var nav=e.request.mode==="navigate";
 if(nav)e.waitUntil(fill());
 e.respondWith(fetch(new Request(e.request,{cache:"no-store"})).then(function(r){if(r.ok&&r.type==="basic"&&!r.redirected){var u=new URL(e.request.url);u.search="";u.hash="";var c=r.clone();e.waitUntil(caches.open(C).then(function(x){return x.put(u.href,c)}).catch(function(){}))}return r}).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(m){if(m)return m;var p=new URL(e.request.url).pathname;return nav&&(/\/$/.test(p)||/\.html$/.test(p)||!/\.[a-z0-9]+$/i.test(p))?caches.match("index.html"):Response.error()})}))
});
