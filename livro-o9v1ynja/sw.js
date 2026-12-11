// Livro 100 Receitas: só deixa o livro instalável. Não guarda as páginas no celular.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
