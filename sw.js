// Pengganti service worker lama. Ia menunggu sampai aplikasi lama ditutup (atau tombol "Muat Ulang" ditekan) supaya
// latihan yang sedang dikerjakan tidak hilang, lalu menghapus simpanan lama. Sesudah itu alamat ini dialihkan.
self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting()
})
self.addEventListener('activate', (e) => {
  e.waitUntil(
    (async () => {
      const nama = await caches.keys()
      await Promise.all(nama.filter((n) => n.includes('/Sistem-Pembelajaran-SD/')).map((n) => caches.delete(n)))
      await self.registration.unregister()
    })(),
  )
})
