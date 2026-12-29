/* Общее для пяти макетов: плашка, показ «Почему так сделано», WhatsApp, местное время */
const WA_NUMBER = ''; // номер клиента, например 77011234567. Пусто: WhatsApp спросит, кому отправить
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const tg = n => Math.round(n).toLocaleString('ru-RU').replace(/\s/g, '\u00a0') + '\u00a0₸';
const wa = t => window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(t), '_blank', 'noopener');
// ?h=9 в адресе покажет сайт таким, какой он в 9 утра
const localHour = () => { const q = new URLSearchParams(location.search).get('h'); if (q !== null && q !== '' && !isNaN(q)) return +q; const d = new Date(Date.now() + 5 * 36e5); return d.getUTCHours() + d.getUTCMinutes() / 60 };
const hhmm = h => { let m = Math.round(h * 60) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0') };
const plural = (n, a, b, c) => { const d = n % 10, h = n % 100; return d === 1 && h !== 11 ? a : d > 1 && d < 5 && (h < 12 || h > 14) ? b : c };

function whyTour(steps) {
  const css = document.createElement('style');
  css.textContent = `.demo{position:relative;z-index:30;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:0 clamp(16px,3vw,44px);min-height:40px;background:#111;color:#fff;font:500 13px/1.3 system-ui,sans-serif}
.demo button{font:inherit;font-weight:600;color:#fff;background:none;border:0;border-bottom:1px solid #fff;padding:8px 0 3px;margin-bottom:5px;cursor:pointer;white-space:nowrap}
.why{position:fixed;z-index:90;right:20px;bottom:20px;width:min(390px,calc(100vw - 24px));background:#fff;color:#111;padding:20px 22px;font:400 16px/1.45 system-ui,sans-serif;box-shadow:0 10px 50px rgba(0,0,0,.4)}
.why[hidden]{display:none}.why b{display:block;font-size:20px;line-height:1.2;margin:4px 0 8px}.why p{margin:0 0 16px}.why small{color:#555;font-size:14px}
.why div{display:flex;gap:8px}.why button{font:600 15px system-ui,sans-serif;min-height:44px;padding:0 16px;border:1px solid #111;background:#fff;color:#111;cursor:pointer}.why .n{background:#111;color:#fff;flex:1}
.why-on{outline:4px solid #2f7bff!important;outline-offset:4px}
.demo button:focus-visible,.why button:focus-visible{outline:3px solid #2f7bff;outline-offset:2px}
@media(max-width:700px){.why{right:12px;bottom:12px}.demo span i{display:none}}`;
  document.head.append(css);
  const bar = document.createElement('div'); bar.className = 'demo';
  bar.innerHTML = '<span>Макет ESPADA<i style="font-style:normal">. Название и цены условные</i></span><button type="button">Почему так сделано</button>';
  document.body.prepend(bar);
  const box = document.createElement('section'); box.className = 'why'; box.hidden = true; box.setAttribute('aria-label', 'Почему так сделано'); document.body.append(box);
  let i = 0, el;
  const off = () => { el && el.classList.remove('why-on') };
  const close = () => { off(); box.hidden = true; $('button', bar).focus({ preventScroll: true }) };
  const show = () => {
    off(); const s = steps[i]; el = $(s[0]); el.classList.add('why-on');
    const y = el.getBoundingClientRect().top + scrollY - 70;
    scrollTo({ top: y, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    box.innerHTML = `<small>${i + 1} из ${steps.length}</small><b>${s[1]}</b><p>${s[2]}</p><div><button class="p">${i ? 'Назад' : 'Закрыть'}</button><button class="n">${i < steps.length - 1 ? 'Дальше' : 'Готово'}</button></div>`;
    $('.n', box).onclick = () => { i < steps.length - 1 ? (i++, show()) : close() };
    $('.p', box).onclick = () => { i ? (i--, show()) : close() };
    box.hidden = false; $('.n', box).focus({ preventScroll: true });
  };
  $('button', bar).onclick = () => { i = 0; show() };
  addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) close() });
}
