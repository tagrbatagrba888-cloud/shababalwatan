const CACHE_NAME = 'kaian-site-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json',
  'https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800&display=swap',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
  'https://www.gstatic.com/firebasejs/9.22.2/firebase-app-compat.js',
  'https://www.gstatic.com/firebasejs/9.22.2/firebase-firestore-compat.js',
  'https://i.ibb.co/5htPZnRQ/Picsart-26-02-08-18-54-30-292.jpg'
];

// تثبيت Service Worker
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('✅ تم فتح الكاش');
        return cache.addAll(urlsToCache);
      })
  );
  self.skipWaiting();
});

// تفعيل Service Worker وحذف الكاش القديم
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('🗑️ حذف الكاش القديم:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// استراتيجية: Network First, Cache Fallback
self.addEventListener('fetch', event => {
  // تجاهل طلبات Firebase و ImgBB
  if (event.request.url.includes('firebase') || 
      event.request.url.includes('imgbb') ||
      event.request.url.includes('ibb.co') ||
      event.request.method !== 'GET') {
    event.respondWith(fetch(event.request));
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then(response => {
        // تخزين نسخة من الاستجابة
        const responseClone = response.clone();
        caches.open(CACHE_NAME).then(cache => {
          cache.put(event.request, responseClone);
        });
        return response;
      })
      .catch(() => {
        return caches.match(event.request).then(response => {
          if (response) {
            return response;
          }
          // إذا كان الملف صفحة HTML ولم توجد في الكاش
          if (event.request.headers.get('accept').includes('text/html')) {
            return caches.match('/offline.html') || new Response(
              '<!DOCTYPE html><html dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>بلا اتصال</title><style>body{font-family:Cairo,sans-serif;background:#c4161c;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;margin:0;padding:20px;text-align:center}img{width:100px;height:100px;border-radius:20px;margin-bottom:20px;border:4px solid #fff}h1{font-size:28px;margin-bottom:20px}p{font-size:18px;margin-bottom:30px}button{background:#fff;color:#c4161c;border:none;padding:15px 30px;border-radius:50px;font-size:18px;font-weight:700;cursor:pointer}</style></head><body><img src="https://i.ibb.co/5htPZnRQ/Picsart-26-02-08-18-54-30-292.jpg" alt="كيان شباب الوطن"><h1>🔴 أنت غير متصل بالإنترنت</h1><p>يرجى التحقق من اتصالك والمحاولة مرة أخرى</p><button onclick="window.location.reload()">🔄 إعادة المحاولة</button></body></html>',
              { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
            );
          }
          return new Response('الملف غير متوفر حالياً', { status: 404 });
        });
      })
  );
});

// معالجة Push Notifications
self.addEventListener('push', event => {
  const options = {
    body: event.data ? event.data.text() : 'تحديث جديد من كيان شباب الوطن',
    icon: 'https://i.ibb.co/5htPZnRQ/Picsart-26-02-08-18-54-30-292.jpg',
    badge: 'https://i.ibb.co/5htPZnRQ/Picsart-26-02-08-18-54-30-292.jpg',
    vibrate: [200, 100, 200],
    data: { dateOfArrival: Date.now(), primaryKey: 1 },
    actions: [
      { action: 'open', title: 'فتح التطبيق' },
      { action: 'close', title: 'إغلاق' }
    ]
  };

  event.waitUntil(
    self.registration.showNotification('كيان شباب الوطن', options)
  );
});

// معالجة النقر على الإشعارات
self.addEventListener('notificationclick', event => {
  event.notification.close();

  if (event.action === 'open') {
    event.waitUntil(clients.openWindow('/'));
  }
});

// مزامنة الخلفية
self.addEventListener('sync', event => {
  if (event.tag === 'sync-data') {
    event.waitUntil(syncData());
  }
});

async function syncData() {
  console.log('🔄 جاري مزامنة البيانات...');
}

// تحديث التطبيق
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// تنظيف الكاش كل ساعة
setInterval(() => {
  caches.open(CACHE_NAME).then(cache => {
    cache.keys().then(keys => {
      keys.forEach(request => {
        cache.match(request).then(response => {
          if (response && response.headers.get('expires')) {
            const expires = new Date(response.headers.get('expires'));
            if (expires < new Date()) {
              cache.delete(request);
            }
          }
        });
      });
    });
  });
}, 60 * 60 * 1000);