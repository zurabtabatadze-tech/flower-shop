/* ===================================================================
   ყვავილების ზღვა — app logic
   - 3 languages (ka default, en, ru)
   - product rendering + click-to-call
   - scroll reveal, header, mobile menu, petals
   =================================================================== */

const PHONE_DISPLAY = '511 47 48 85';
const PHONE_TEL = '+995511474885';

/* ---------- Translations ---------- */
const I18N = {
  ka: {
    'brand.sub': 'ყვავილების მაღაზია • ბათუმი',
    'nav.home': 'მთავარი',
    'nav.flowers': 'ყვავილები',
    'nav.about': 'ჩვენ შესახებ',
    'nav.contact': 'კონტაქტი',
    'hero.kicker': 'ახალი ყვავილები • ბათუმი',
    'hero.tagline': 'ულამაზესი ყვავილები ყოველი დღისთვის და განსაკუთრებული მომენტებისთვის',
    'hero.cta1': 'ყვავილების ნახვა',
    'hero.cta2': 'დარეკეთ ახლავე',
    'catalog.kicker': 'კატალოგი',
    'catalog.title': 'ჩვენი ყვავილები',
    'catalog.subtitle': 'შეეხეთ ნებისმიერ ყვავილს შესაკვეთად — ჩვენ მოგემსახურებით',
    'card.order': 'დარეკეთ შესაკვეთად',
    'about.kicker': 'ჩვენ შესახებ',
    'about.title': 'ოჯახური ყვავილების მაღაზია ბათუმში',
    'about.p1': '„ყვავილების ზღვა" — ბათუმის გულში მდებარე ოჯახური ყვავილების მაღაზიაა. წლების განმავლობაში ჩვენ ვამზადებთ ახალ, სურნელოვან თაიგულებს სიყვარულითა და ზრუნვით.',
    'about.p2': 'ვარდები, ლილიები, გერბერები და კიდევ ბევრი — ყოველდღე ახალი მიწოდება. შემოგვიერთდით და აირჩიეთ თქვენი საუკეთესო ყვავილი.',
    'about.f1': 'ახალი ყვავილები ყოველდღე',
    'about.f2': 'ხელით შექმნილი თაიგულები',
    'about.f3': 'მზრუნველი მომსახურება',
    'about.badge_num': '15+',
    'about.badge_text': 'წლის გამოცდილება',
    'contact.kicker': 'კონტაქტი',
    'contact.title': 'დაგვიკავშირდით',
    'contact.phone_label': 'ტელეფონი',
    'contact.address_label': 'მისამართი',
    'contact.address_value': 'ბათუმი, საქართველო',
    'contact.hours_label': 'სამუშაო საათები',
    'contact.hours_value': 'ყოველდღე 09:00 – 21:00',
    'contact.cta': 'დარეკეთ შესაკვეთად',
    'footer.tagline': 'ულამაზესი ყვავილები ბათუმში',
    'footer.rights': 'ყველა უფლება დაცულია.',
    'unit': 'ცალი',
    'toast': 'დარეკვა'
  },
  en: {
    'brand.sub': 'Flower shop • Batumi',
    'nav.home': 'Home',
    'nav.flowers': 'Flowers',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'hero.kicker': 'Fresh flowers • Batumi',
    'hero.tagline': 'Beautiful flowers for every day and every special moment',
    'hero.cta1': 'View flowers',
    'hero.cta2': 'Call now',
    'catalog.kicker': 'Catalogue',
    'catalog.title': 'Our Flowers',
    'catalog.subtitle': "Tap any flower to place an order — we'll take care of the rest",
    'card.order': 'Tap to order',
    'about.kicker': 'About us',
    'about.title': 'A family flower shop in Batumi',
    'about.p1': '“Sea of Flowers” is a family flower shop in the heart of Batumi. For years we have been making fresh, fragrant bouquets with love and care.',
    'about.p2': 'Roses, lilies, gerberas and many more — fresh deliveries every day. Come and choose your perfect flower.',
    'about.f1': 'Fresh flowers daily',
    'about.f2': 'Hand-made bouquets',
    'about.f3': 'Caring service',
    'about.badge_num': '15+',
    'about.badge_text': 'years of experience',
    'contact.kicker': 'Contact',
    'contact.title': 'Get in Touch',
    'contact.phone_label': 'Phone',
    'contact.address_label': 'Address',
    'contact.address_value': 'Batumi, Georgia',
    'contact.hours_label': 'Working hours',
    'contact.hours_value': 'Every day 09:00 – 21:00',
    'contact.cta': 'Call to order',
    'footer.tagline': 'Beautiful flowers in Batumi',
    'footer.rights': 'All rights reserved.',
    'unit': 'stem',
    'toast': 'Calling'
  },
  ru: {
    'brand.sub': 'Цветочный магазин • Батуми',
    'nav.home': 'Главная',
    'nav.flowers': 'Цветы',
    'nav.about': 'О нас',
    'nav.contact': 'Контакты',
    'hero.kicker': 'Свежие цветы • Батуми',
    'hero.tagline': 'Прекрасные цветы на каждый день и для особых моментов',
    'hero.cta1': 'Смотреть цветы',
    'hero.cta2': 'Позвонить',
    'catalog.kicker': 'Каталог',
    'catalog.title': 'Наши цветы',
    'catalog.subtitle': 'Нажмите на любой цветок, чтобы сделать заказ — мы обо всём позаботимся',
    'card.order': 'Нажмите, чтобы заказать',
    'about.kicker': 'О нас',
    'about.title': 'Семейный цветочный магазин в Батуми',
    'about.p1': '«Море цветов» — это семейный цветочный магазин в самом сердце Батуми. Уже много лет мы создаём свежие, ароматные букеты с любовью и заботой.',
    'about.p2': 'Розы, лилии, герберы и многое другое — свежие поставки каждый день. Приходите и выбирайте свой идеальный цветок.',
    'about.f1': 'Свежие цветы каждый день',
    'about.f2': 'Букеты ручной работы',
    'about.f3': 'Забота о каждом клиенте',
    'about.badge_num': '15+',
    'about.badge_text': 'лет опыта',
    'contact.kicker': 'Контакты',
    'contact.title': 'Свяжитесь с нами',
    'contact.phone_label': 'Телефон',
    'contact.address_label': 'Адрес',
    'contact.address_value': 'Батуми, Грузия',
    'contact.hours_label': 'Часы работы',
    'contact.hours_value': 'Каждый день 09:00 – 21:00',
    'contact.cta': 'Позвонить для заказа',
    'footer.tagline': 'Прекрасные цветы в Батуми',
    'footer.rights': 'Все права защищены.',
    'unit': 'шт',
    'toast': 'Звоним'
  }
};

/* ---------- Products ---------- */
const PRODUCTS = [
  { img: 'rose',          price: 5,  emoji: '🌹', name: { ka: 'ვარდი',            en: 'Rose',         ru: 'Роза' } },
  { img: 'spray-rose',    price: 8,  emoji: '🌺', name: { ka: 'ჯუჯა ვარდი',       en: 'Spray Rose',   ru: 'Кустовая роза' } },
  { img: 'dutch-rose',    price: 8,  emoji: '🌹', name: { ka: 'ჰოლანდიური ვარდი', en: 'Dutch Rose',   ru: 'Голландская роза' } },
  { img: 'chrysanthemum', price: 5,  emoji: '🌼', name: { ka: 'ქრიზანთემა',        en: 'Chrysanthemum',ru: 'Хризантема' } },
  { img: 'lily',          price: 25, emoji: '🌸', name: { ka: 'ლილია',             en: 'Lily',         ru: 'Лилия' } },
  { img: 'shopai',        price: 8,  emoji: '💐', name: { ka: 'შოპაი',             en: 'Shopai',       ru: 'Шопай' } },
  { img: 'carnation',     price: 2,  emoji: '🌷', name: { ka: 'მიხაკი',            en: 'Carnation',    ru: 'Гвоздика' } },
  { img: 'gerbera',       price: 3,  emoji: '🌻', name: { ka: 'გერბერი',           en: 'Gerbera',      ru: 'Гербера' } },
  { img: 'alstroemeria',  price: 3,  emoji: '🌸', name: { ka: 'ალსტრომერია',       en: 'Alstroemeria', ru: 'Альстромерия' } }
];

const PHONE_SVG = '<svg viewBox="0 0 24 24" class="ico" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .8-.3 1z"/></svg>';

let currentLang = 'ka';

/* ---------- Render products ---------- */
function renderProducts() {
  const grid = document.getElementById('catalog-grid');
  const t = I18N[currentLang];
  grid.innerHTML = PRODUCTS.map((p, i) => `
    <button class="card reveal" style="transition-delay:${Math.min(i * 60, 360)}ms"
            data-call data-name="${p.name[currentLang]}"
            aria-label="${p.name[currentLang]} — ${p.price} ₾">
      <div class="card__media">
        <img class="card__img" src="assets/img/${p.img}.jpg" alt="${p.name[currentLang]}" loading="lazy"
             onerror="this.outerHTML='<div class=\\'card__placeholder\\'>${p.emoji}</div>'" />
        <div class="card__price"><b>${p.price}</b> ₾ <small>/ ${t.unit}</small></div>
        <div class="card__overlay"><span>${PHONE_SVG}${t['card.order']}</span></div>
      </div>
      <div class="card__body">
        <div class="card__name">${p.name[currentLang]}</div>
        <span class="card__call">${PHONE_SVG}${PHONE_DISPLAY}</span>
      </div>
    </button>
  `).join('');

  // re-observe newly created reveal elements
  grid.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}

/* ---------- Apply language ---------- */
function setLanguage(lang) {
  if (!I18N[lang]) lang = 'ka';
  currentLang = lang;
  const t = I18N[lang];

  document.documentElement.lang = lang;
  document.documentElement.setAttribute('data-lang', lang);
  document.body.setAttribute('data-lang', lang);

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.textContent = t[key];
  });

  document.querySelectorAll('[data-lang-btn]').forEach(btn => {
    btn.classList.toggle('is-active', btn.getAttribute('data-lang-btn') === lang);
  });

  try { localStorage.setItem('flower-lang', lang); } catch (e) {}

  renderProducts();
}

/* ---------- Click to call ---------- */
function handleCall(e) {
  const trigger = e.target.closest('[data-call]');
  if (!trigger) return;
  const name = trigger.getAttribute('data-name') || '';
  showToast(`${I18N[currentLang].toast} ${name} • ${PHONE_DISPLAY}`);
  window.location.href = 'tel:' + PHONE_TEL;
}

let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.innerHTML = PHONE_SVG + '<span>' + msg + '</span>';
  el.classList.add('is-show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-show'), 2600);
}

/* ---------- Scroll reveal ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

/* ---------- Falling petals ---------- */
function makePetals() {
  const wrap = document.getElementById('petals');
  if (!wrap) return;
  const colors = ['#f6a8c0', '#d96c8e', '#ffd1dc', '#f3c4d2'];
  const count = window.innerWidth < 640 ? 9 : 16;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.className = 'petal';
    const size = 10 + Math.random() * 14;
    p.style.left = Math.random() * 100 + '%';
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.background = colors[i % colors.length];
    p.style.animationDuration = (7 + Math.random() * 8) + 's';
    p.style.animationDelay = (-Math.random() * 12) + 's';
    p.style.opacity = (0.5 + Math.random() * 0.4).toFixed(2);
    wrap.appendChild(p);
  }
}

/* ---------- Header + mobile menu ---------- */
function initChrome() {
  const header = document.getElementById('header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open);
  });
  nav.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      burger.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();

  let saved = 'ka';
  try { saved = localStorage.getItem('flower-lang') || 'ka'; } catch (e) {}
  setLanguage(saved);

  document.querySelectorAll('[data-lang-btn]').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang-btn')));
  });

  document.getElementById('catalog-grid').addEventListener('click', handleCall);

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  makePetals();
  initChrome();
});
