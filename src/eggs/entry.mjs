import { linksFrom, read, speaks, words } from '../shared/site.mjs';
import { icon } from '../playground/art.mjs';
import { hunt } from './model.js';
import { egg, sticker } from './art.mjs';

export const inline = (name) => read('eggs', name + '.js').replace(/^export /gm, '');
const css = read('eggs', 'offer.css');
// Keep scripts and styles isolated from the six very different host pages.
export async function withEgg(page, lang, html) {
  const index = hunt.findIndex((item) => item.page === page);
  if (index < 0 || !speaks('eggs', lang)) return html;
  const { id } = hunt[index];
  const t = await words('eggs', lang);
  const { close } = (await words('daily', lang)).script;
  const { save } = await words('graduate', lang);
  const { to } = linksFrom(page, lang);
  const art = sticker(id);
  const card = `<style>${css}</style><div>
 <button type="button" class="crack">${egg(id)}<span>${t.hatch}</span></button>
 <a href="${to('eggs', '#' + id)}" target="_top" hidden>${art}<span>${t.title}</span></a>
 <button class="dismiss" type="button" aria-label="${close}">${icon('close')}</button>
 <p role="status"></p></div>`;
  const data = { id, page, html: card, save, title: t.names[index], found: t.found, temporary: t.temporary };
  return html.replace(
    '</body>',
    () => `<script>
;(()=>{
${inline('model')}
${inline('trigger')}
offer(${JSON.stringify(data).replaceAll('<', '\\u003c')});
})();
</script></body>`,
  );
}
