// (A) Install Event
self.addEventListener('install', event => {
  console.log("Service Worker Installed");
});


// (B) Fetch Event
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        return response || fetch(event.request);
      })
  );
});


// (C) Sync Event
self.addEventListener('sync', event => {
  if (event.tag === 'sync-order') {
    event.waitUntil(
      console.log("Syncing order when internet is back")
    );
  }
});


// (D) Push Event
self.addEventListener('push', event => {
  const options = {
    body: "Big Sale! Visit now",
    icon: "icon.png"
  };

  event.waitUntil(
    self.registration.showNotification("E-Shop", options)
  );
});