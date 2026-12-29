// Номер клиента, например 77011234567. Пусто: WhatsApp сам спросит, кому отправить
const WA_NUMBER = '';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const nf = n => Math.round(n).toLocaleString('ru-RU').replace(/\s/g, '\u00a0');
const tg = n => nf(n) + '\u00a0₸';
const plural = (n, a, b, c) => { const d = n % 10, h = n % 100; return d === 1 && h !== 11 ? a : d > 1 && d < 5 && (h < 12 || h > 14) ? b : c };
// Все кнопки с data-wa открывают WhatsApp с текстом, который вернёт waText()
let waText = () => 'Здравствуйте!';
document.addEventListener('click', e => {
  const b = e.target.closest('[data-wa]'); if (!b) return;
  e.preventDefault();
  window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(b.dataset.wa || waText()), '_blank', 'noopener');
});
// На телефоне нижняя панель появляется, когда первый экран пролистан
new IntersectionObserver(([e]) => $('.bar').classList.toggle('off', e.isIntersecting)).observe($('.hero .acts'));
