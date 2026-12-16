/* Service worker untuk Telemetry Notification (DC-SDI). Letakkan di folder yang sama dengan file HTML. */
self.addEventListener('install',function(){ self.skipWaiting(); });
self.addEventListener('activate',function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('notificationclick',function(e){
  var n=e.notification;
  var again={body:n.body,tag:n.tag,data:n.data,image:n.image,icon:n.icon,badge:n.badge,timestamp:n.timestamp,silent:true,renotify:false,requireInteraction:true};
  e.waitUntil(Promise.all([
    self.registration.showNotification(n.title,again),   /* tetap menempel setelah diketuk */
    self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(l){
      if(l.length&&l[0].focus) return l[0].focus();
      return self.clients.openWindow('./');
    })
  ]));
});
