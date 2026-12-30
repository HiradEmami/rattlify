export const manifest = {
  id: './',
  name: 'Rattlify',
  short_name: 'Rattlify',
  description: 'Learn Rattle with lessons, challenges and animated stories, even offline.',
  lang: 'en',
  scope: './',
  start_url: './offline/',
  display: 'standalone',
  background_color: '#fff4db',
  theme_color: '#301539',
  icons: [192, 512].map((size) => ({
    src: 'offline/icon-' + size + '.png',
    sizes: size + 'x' + size,
    type: 'image/png',
    purpose: 'any maskable',
  })),
  shortcuts: [
    { name: 'Lessons', url: './learn/' },
    { name: 'Daily Rattle', url: './daily/' },
    { name: 'Rattle Cinema', url: './cinema/' },
  ],
};
// File copies need no service worker or manifest. Avoid a blocked file fetch.
export const appLinks = (asset) => `
<meta name="theme-color" content="${manifest.theme_color}">
<link rel="apple-touch-icon" href="${asset('offline/icon-192.png')}">
<script>if(location.protocol!=='file:'){
 const app=document.createElement('link');app.rel='manifest';app.href='${asset('manifest.webmanifest')}';document.head.append(app);
}</script>`;
