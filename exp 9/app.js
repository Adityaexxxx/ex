// Register Service Worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js')
    .then(reg => {
      console.log("Service Worker Registered");

      // Ask for Notification Permission
      if ('Notification' in window) {
        Notification.requestPermission().then(permission => {
          if (permission === "granted") {
            console.log("Notification permission granted");
          } else {
            console.log("Notification permission denied");
          }
        });
      }
    })
    .catch(err => console.log("SW registration failed:", err));
}


// Function for placing order (Sync event trigger)
function placeOrder() {
  console.log("Order placed (offline example)");

  // Register sync event
  navigator.serviceWorker.ready.then(sw => {
    if ('sync' in sw) {
      sw.sync.register('sync-order')
        .then(() => console.log("Sync event registered"))
        .catch(err => console.log("Sync failed:", err));
    } else {
      console.log("Background Sync not supported");
    }
  });
}