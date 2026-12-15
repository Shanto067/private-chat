importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js", "https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");
firebase.initializeApp({
  apiKey: "AIzaSyCgUPJwEYT7z4vTCPYr6PS9jcNMdb2QNE8",
  projectId: "our-private-chat-a2862",
  messagingSenderId: "827958385912",
  appId: "1:827958385912:web:ac0ea4ff3de2de2be0ef0d"
});
const messaging = firebase.messaging();
messaging.onBackgroundMessage((payload) => {
  const d = payload.data || {};
  const call = d.type === "call";
  return self.registration.showNotification(call ? "📞 কল আসছে" : "নতুন মেসেজ", {
    body: d.body || "",
    tag: call ? "call" : "msg",
    renotify: true,
    requireInteraction: call,
    vibrate: call ? [500, 200, 500, 200, 500] : [200]
  });
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
    for (const c of list) if ("focus" in c) return c.focus();
    return clients.openWindow("/");
  }));
});
