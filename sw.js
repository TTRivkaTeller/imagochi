/* Offline support. Pages always come from the network first, so updates show straight away;
   the saved copy is only used when there is no connection. */
var V='imagochi-v5';
var CORE=['./','index.html','manifest.webmanifest','icon.svg','lady-logo.png','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(CORE)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET')return;
  var same=new URL(r.url).origin===self.location.origin;
  var font=/fonts\.(googleapis|gstatic)\.com/.test(r.url);
  if(same){
    e.respondWith(fetch(r.url,{cache:'no-cache'}).then(function(res){
      if(res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp)})}
      return res;
    }).catch(function(){return caches.match(r).then(function(hit){return hit||(r.mode==='navigate'?caches.match('index.html'):undefined)})}));
  }else if(font){
    e.respondWith(caches.match(r).then(function(hit){
      var net=fetch(r).then(function(res){if(res.ok||res.type==='opaque'){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp)})}return res}).catch(function(){return hit});
      return hit||net;
    }));
  }
});
