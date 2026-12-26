// Builds every page of www.bobhomecare.com in Arabic (/) and English (/en/).
// Run:  node --no-warnings _source/build.mjs      Prices: ../../Homecare-Pricing-Page/lib/pricing.ts
import fs from 'fs'; import path from 'path'; import crypto from 'crypto';
import * as W from './words.mjs'; import * as R from './reviews.mjs'; import * as H from './learn.mjs'; import * as S from './shop.mjs'; import {posts} from './blog.mjs'; import {privacy, cookies} from './legal.mjs';
const here = import.meta.dirname, root = path.join(here, '..'), SITE = 'https://www.bobhomecare.com';
const IMG = JSON.parse(fs.readFileSync(path.join(here, 'images.json'))), LETTERS = fs.readFileSync(path.join(here, 'logo-letters.txt'), 'utf8').trim();
const BOOK = (l) => `https://book.bobhomecare.com/${l ? '?lang=en' : ''}`, PRICE = (l) => `https://pricing.bobhomecare.com/?lang=${l ? 'en' : 'ar'}`, TEL = '+201273518887', PHONE = '+20 127 351 8887', MAIL = 'cs@bobhomecare.com';
// The two buttons at the top. When the client app or the online shop opens, change the address here and in Homecare-Pricing-Page/lib/pricing.ts
const LOGIN = (l) => url(l, 'log-in'), SHOP = (l) => url(l, 'shop'), NEW = (l) => url(l, 'new-client');
const UPDATED = '2026-12-24', LEGAL = '2026-12-26';
const hash = (f) => { fs.mkdirSync(path.join(root, 'assets'), {recursive: true}); const b = fs.readFileSync(path.join(here, f)); fs.writeFileSync(path.join(root, 'assets', f), b); return `/assets/${f}?v=${crypto.createHash('md5').update(b).digest('hex').slice(0, 8)}`; };
const JS = hash('site.js'), RAW = fs.readFileSync(path.join(here, 'site.css'), 'utf8');
// The style is written inside each page, so the first view does not wait for a second file
const CSS = RAW.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n+/g, '\n').trim();
const FONT = Object.fromEntries(['alexandria', 'manrope'].map((f) => [f, RAW.match(new RegExp(`https://[^)]*/${f}/[^)]*`))[0]]));
// The price page uses the same style file
const twin = path.join(root, '../Homecare-Pricing-Page/app'); if (fs.existsSync(twin)) fs.copyFileSync(path.join(here, 'site.css'), path.join(twin, 'site.css'));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const url = (l, slug) => slug === 'index' ? (l ? '/en/' : '/') : `${l ? '/en' : ''}/${slug}.html`;
// Our Google profile, and the page where a client writes a review there
const GOOGLE = 'https://www.google.com/maps?cid=6494643952048438406', GOOGLE_WRITE = 'https://search.google.com/local/writereview?placeid=ChIJ8bq8aMMAESQRhnx8qEOcIVo';
const G_LOGO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.745 12.270c0-.790-.070-1.540-.190-2.270h-11.300v4.510h6.470c-.290 1.480-1.140 2.730-2.400 3.580v3h3.860c2.260-2.090 3.560-5.170 3.560-8.820z"/><path fill="#34A853" d="M12.255 24c3.240 0 5.950-1.080 7.930-2.910l-3.860-3c-1.080.720-2.450 1.160-4.070 1.160-3.130 0-5.780-2.110-6.730-4.960h-3.980v3.090C3.515 21.300 7.565 24 12.255 24z"/><path fill="#FBBC05" d="M5.525 14.290c-.250-.720-.380-1.490-.380-2.290s.140-1.570.380-2.290V6.620h-3.980a11.860 11.860 0 0 0 0 10.760l3.980-3.090z"/><path fill="#EA4335" d="M12.255 4.750c1.770 0 3.350.610 4.600 1.800l3.420-3.420C18.205 1.190 15.495 0 12.255 0c-4.690 0-8.740 2.700-10.710 6.620l3.980 3.090c.950-2.850 3.600-4.960 6.730-4.960z"/></svg>';
const wa = (l) => `https://wa.me/201273518887?text=${encodeURIComponent(l ? 'Hello, I would like to book a cleaning.' : 'مرحباً، أريد حجز تنظيف.')}`;
const date = (d, l) => new Intl.DateTimeFormat(l ? 'en-GB' : 'ar-EG-u-nu-latn', {day: 'numeric', month: 'long', year: 'numeric'}).format(new Date(d + 'T12:00:00Z'));

const MARK = `<path fill="#fff" d="M290 557h81.5A143.5 143.5 0 1 1 501 682.5V750c0 34 9 53 21 61 12 8 27 10 40 10 17 0 33-4 49-12A283.5 283.5 0 0 0 515 257.5A283.5 283.5 0 0 0 233 491c0 20 7 36 16 50 10 11 24 16 41 16z"/><path fill="#F5DD38" d="M249 541c11 11 24 16 41 16h145c37 0 66 29 66 66v127c0 34 9 53 21 61-9-4-17-10-25-18z"/>`;
const logo = (cls) => `<svg class="${cls}" viewBox="0 0 1886 575" role="img" aria-label="Best of Bedz Home Care"><g id="bob"><g transform="translate(-228 -252)">${MARK}</g><g transform="translate(620 78) scale(.5)"><path fill="#fff" d="${LETTERS}"/></g></g></svg>`;
const logoAgain = '<svg class="logo" viewBox="0 0 1886 575" role="img" aria-label="Best of Bedz Home Care"><use href="#bob"/></svg>';
export const markSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><rect width="1024" height="1024" fill="#009A56"/><g transform="translate(-4 -28)">${MARK}</g></svg>`;
const markIcon = `<svg viewBox="0 0 1024 1024" aria-hidden="true"><rect width="1024" height="1024" rx="512" fill="#009A56"/><g transform="translate(130 112) scale(.74)">${MARK}</g></svg>`;
const FOLD = '<svg class="flap" viewBox="0 0 100 100" aria-hidden="true"><path fill="#F5DD38" d="M0 0c5 4 10 6 17 6h50c15 0 27 12 27 27v50c0 7 2 12 6 17z"/></svg>';
const ic = {
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.500l2.900 6 6.600.900-4.800 4.600 1.200 6.500L12 17.400l-5.900 3.100 1.200-6.500L2.500 9.400l6.600-.900z"/></svg>',
  user: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.500 20.500c.900-3.600 3.900-5.500 7.500-5.500s6.600 1.900 7.500 5.500"/></svg>',
  bag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M5 8h14l1 12.500H4zM8.500 11V7a3.500 3.500 0 0 1 7 0v4"/></svg>',
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.300-.400.200-.400.700-1.300.100-.200 0-.300 0-.500l-.800-1.800c-.200-.500-.400-.400-.600-.400h-.500a1 1 0 0 0-.700.300 3 3 0 0 0-.900 2.200c0 1.300.900 2.500 1.100 2.700.100.200 1.900 2.900 4.600 4 1.700.700 2.400.800 3.200.700.500-.100 1.500-.600 1.700-1.200.200-.600.200-1.100.200-1.200-.100-.100-.300-.200-.500-.300z"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.200v13.600a1 1 0 0 0 1.500.900l11-6.800a1 1 0 0 0 0-1.700l-11-6.800A1 1 0 0 0 8 5.200z"/></svg>',
  drag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M8 7l-5 5 5 5M16 7l5 5-5 5"/></svg>',
  next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 8.500V7c0-.700.300-1 1.100-1H17V3h-2.700C11.500 3 10.300 4.600 10.300 6.800v1.700H8V12h2.300v9H14v-9h2.700l.400-3.500z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2"><rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/></g><circle cx="17" cy="7" r="1.200" fill="currentColor"/></svg>',
  google: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" transform="translate(2.400 2.400) scale(.8)" d="M12.480 10.920v3.280h7.840c-.240 1.840-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.400-6.053 2.400-4.827 0-8.600-3.893-8.600-8.720s3.773-8.720 8.600-8.720c2.600 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.440 16.133 0 12.480 0 5.867 0 .307 5.387.307 12s5.560 12 12.173 12c3.573 0 6.267-1.173 8.373-3.360 2.160-2.160 2.840-5.213 2.840-7.667 0-.760-.053-1.467-.173-2.053H12.480z"/></svg>',
  youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M4.500 5.500C6.500 5 17.500 5 19.500 5.500c1.300.300 2 1.100 2.200 2.300.400 2.500.400 5.900 0 8.400-.200 1.200-.900 2-2.200 2.300-2 .500-13 .500-15 0-1.300-.300-2-1.100-2.200-2.300-.400-2.500-.400-5.900 0-8.400.200-1.200.900-2 2.200-2.300zM10 8.800v6.400l5.500-3.200z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 9h3.500v11H4zM5.700 3.700a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 9h3.300v1.500c.600-1 1.800-1.800 3.500-1.800 3.200 0 4.200 2 4.200 5V20h-3.500v-5.700c0-1.500-.400-2.500-1.800-2.500s-2.200 1-2.200 2.600V20H10z"/></svg>',
};
const img = (n, alt, o = {}) => { const [w, h, f, sw] = IMG[n], more = (x) => fs.existsSync(path.join(root, `images/sm/${n}-${x}.webp`)) ? `/images/sm/${n}-${x}.webp ${x}w, ` : ''; return `<img src="/${f}" srcset="${more(360)}/images/sm/${n}.webp ${sw}w, ${more(800)}/${f} ${w}w" sizes="${o.sizes || '(min-width: 900px) 50vw, 100vw'}" width="${w}" height="${h}" alt="${esc(alt)}"${o.now ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${o.cls ? ` class="${o.cls}"` : ''}>`; };
const alts = {'team-machines': ['الفريق مع مكنسة وغسالة أرضيات وجهاز غسيل أقمشة قبل بدء العمل', 'The team with a vacuum, a floor washer and a fabric washer before the job starts'], 'bed-team': ['اثنان من الفريق يفرشان السرير بمفروشات نظيفة', 'Two team members dressing a bed with fresh linen'], 'gallery-8': ['فرد من الفريق يرتب غرفة نوم', 'A team member tidying a bedroom'], 'gallery-9': ['الفريق يجهز سريراً لضيف جديد', 'The team making a bed for a new guest'], 'gallery-10': ['اثنان من فريق BOB Home Care يرتبان سريراً', 'Two BOB Home Care team members making a bed'], 'gallery-11': ['فريق BOB Home Care بالزي الموحد مع معدات التنظيف', 'The BOB Home Care team in uniform with their equipment'], 'gallery-12': ['فريق BOB Home Care يظهر شعار الزي', 'The team showing the back of the uniform'], 'gallery-13': ['تنظيف سجادة بجانب الكنبة', 'Cleaning a rug beside the sofa'], 'gallery-14': ['تنظيف حوض المطبخ', 'Cleaning the kitchen sink'], 'gallery-15': ['تنظيف نجفة', 'Cleaning a ceiling light'], 'gallery-16': ['مسح وحدة إضاءة', 'Wiping a light'], 'gallery-17': ['تنظيف البوتاجاز', 'Cleaning the hob'], 'gallery-18': ['تنظيف البوتاجاز بالبخار', 'Steam cleaning a hob'], 'gallery-19': ['تنظيف الفرن من الداخل', 'Cleaning inside the oven'], 'gallery-20': ['مسح خزائن المطبخ', 'Wiping kitchen cupboards'], 'gallery-21': ['تنظيف الميكروويف بالبخار', 'Steam cleaning a microwave'], 'gallery-22': ['شفط أرضية المطبخ', 'Vacuuming a kitchen floor'], 'gallery-23': ['شفط الكنب', 'Vacuuming a sofa'], 'gallery-24': ['تنظيف قماش الكنبة عن قرب', 'Cleaning sofa fabric, close up'], 'gallery-25': ['شفط أرضية غرفة المعيشة', 'Vacuuming a living room floor'], 'gallery-26': ['تنظيف دش رخام بالبخار', 'Steam cleaning a marble shower'], 'gallery-27': ['تعقيم المرحاض', 'Disinfecting a toilet'], 'gallery-28': ['تنظيف جدران الدش', 'Cleaning shower walls'], 'Stella-30': ['سرير بمفروشات نظيفة في شقة فندقية', 'A bed with fresh linen in a service apartment'], 'ChaletMarina7-4': ['مطبخ وسفرة نظيفة في شاليه', 'A clean kitchen and dining table in a chalet'], 'ChaletMarina7-12': ['مطبخ نظيف في شاليه', 'A clean kitchen in a chalet'], 'Marina5-11': ['غرفة معيشة نظيفة في مارينا', 'A clean living room in Marina'], 'bedroom-background': ['غرفة نوم نظيفة ومرتبة', 'A clean, tidy bedroom']};
const pic = (n, l, o) => img(n, alts[n][l], o);
const folded = (inner, cls = '') => `<div class="folded ${cls}"><div class="sheet">${inner}</div>${FOLD}</div>`;

const nav = (l) => [[url(l, 'index') + '#about', ['من نحن', 'Who we are']], [url(l, 'index') + '#services', ['الخدمات والأسعار', 'Services and prices']], [url(l, 'reviews'), ['آراء العملاء', 'Reviews']], [url(l, 'how-we-clean'), ['كيف ننظف', 'How we clean']], [url(l, 'sahel-cleaning'), ['الساحل', 'North Coast']], [SHOP(l), ['متجرنا', 'Our shop'], 'shop'], [url(l, 'faq'), ['أسئلة شائعة', 'Questions'], 'far']].map(([h, t, c]) => [h, t[l], c]);

function page({l, slug, title, desc, body, ld = [], photo = 'og', noindex}) {
  const o = 1 - l, here = url(l, slug), T = (a, e) => l ? e : a;
  const links = nav(l), cur = (h) => h === here ? ' aria-current="page"' : '';
  return `<!DOCTYPE html>
<html lang="${T('ar', 'en')}" dir="${T('rtl', 'ltr')}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">${noindex ? '\n<meta name="robots" content="noindex">' : `
<link rel="canonical" href="${SITE}${here}">
<link rel="alternate" hreflang="ar" href="${SITE}${url(0, slug)}">
<link rel="alternate" hreflang="en" href="${SITE}${url(1, slug)}">
<link rel="alternate" hreflang="x-default" href="${SITE}${url(0, slug)}">`}
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${SITE}/images/share-${T('ar', 'en')}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:url" content="${SITE}${here}">
<meta property="og:type" content="${slug.startsWith('blog-') ? 'article' : 'website'}">
<meta property="og:site_name" content="BOB Home Care">
<meta property="og:locale" content="${T('ar_EG', 'en_US')}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#009A56">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/images/mark.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/manifest.json">
${(l ? ['manrope'] : ['alexandria', 'manrope']).map((f) => `<link rel="preload" href="${FONT[f]}" as="font" type="font/woff2" crossorigin>`).join('\n')}
<style>${CSS}</style>
${ld.map((x) => `<script type="application/ld+json">${JSON.stringify({'@context': 'https://schema.org', ...x})}</script>`).join('\n')}
</head>
<body>
<a class="skip" href="#main">${T('انتقل إلى المحتوى', 'Skip to content')}</a>
<header class="top"><div class="in">
<a class="brand" href="${url(l, 'index')}">${logo('logo')}</a>
<nav class="nav" id="nav" aria-label="${T('القائمة', 'Menu')}">${links.map(([h, t, c]) => `<a href="${h}"${c ? ` class="${c}"` : ''}${cur(h)}>${c === 'shop' ? ic.bag : ''}${c || !h.endsWith('#services') ? t : T('الخدمات', 'Services')}</a>`).join('')}</nav>
<a class="lang" href="${url(o, slug)}" lang="${l ? 'ar' : 'en'}" hreflang="${l ? 'ar' : 'en'}" aria-label="${l ? 'العربية' : 'English'}"><span>${l ? 'العربية' : 'English'}</span><b>${l ? 'ع' : 'EN'}</b></a>
<a class="login" href="${LOGIN(l)}"${cur(LOGIN(l))}>${ic.user}${T('<span class="long">تسجيل الدخول</span><span class="short">حسابي</span>', '<span>Log in</span>')}</a>
<a class="btn small" href="${BOOK(l)}">${T('احجز الآن', 'Book a visit')}</a>
<button class="burger" type="button" aria-expanded="false" aria-controls="nav" aria-label="${T('القائمة', 'Menu')}"><i></i><i></i></button>
</div></header>
<main id="main">
${body}
</main>
<footer class="foot">
<div class="in close"><div><h2>${T('عندك شقة تريد تجهيزها؟', 'Have an apartment to get ready?')}</h2><p>${T('اكتب لنا على واتساب ونرد عليك بالسعر والموعد.', 'Send us a WhatsApp and we reply with the price and the time.')}</p></div><a class="btn" href="${BOOK(l)}">${T('احجز الآن', 'Book a visit')}</a></div>
<div class="in cols">
<div>${logoAgain}<p class="tagline">${T('حيث تلتقي الجودة بالضيافة.', 'Where quality meets hospitality.')}</p><div class="social">${[['facebook', 'https://www.facebook.com/BestofBedzHomeCare/', 'Facebook'], ['instagram', 'https://www.instagram.com/bob_homecare/', 'Instagram'], ['youtube', 'https://www.youtube.com/@BOBHomeCare', 'YouTube'], ['linkedin', 'https://www.linkedin.com/company/best-of-bedz/', 'LinkedIn'], ['google', GOOGLE, T('BOB Home Care على Google', 'BOB Home Care on Google')]].map(([i, h, t]) => `<a href="${h}" aria-label="${t}">${ic[i]}</a>`).join('')}</div></div>
<div><h3>${T('تواصل معنا', 'Contact')}</h3><ul><li><a href="tel:${TEL}" dir="ltr">${PHONE}</a></li><li><a href="${wa(l)}">${T('واتساب', 'WhatsApp')}</a></li><li><a href="mailto:${MAIL}">${MAIL}</a></li><li><a href="${GOOGLE}">${T('مجمع بيزنس بلس، القاهرة الجديدة', 'Business Plus Complex, New Cairo')}</a></li><li>${W.hours[l]}</li></ul></div>
<div><h3>${T('الموقع', 'Website')}</h3><ul>${links.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}<li><a href="${NEW(l)}">${T('عميل جديد: سجّل وحدتك', 'New client: register your property')}</a></li><li><a href="${LOGIN(l)}">${T('تسجيل دخول العملاء', 'Client log in')}</a></li><li><a href="${PRICE(l)}#pricing">${T('احسب السعر', 'Price calculator')}</a></li><li><a href="/catalog/BOB-Home-Care-Service-Catalog-${T('Arabic', 'English')}.pdf">${T('كتالوج الخدمات', 'Service catalog')} (PDF)</a></li></ul></div>
<div><h3>${T('أين نعمل', 'Where we work')}</h3><p>${T('القاهرة الجديدة', 'New Cairo')}</p><p><a href="${url(l, 'sahel-cleaning')}">${T('الساحل الشمالي', 'The North Coast')}</a></p><p>${T('الدفع: InstaPay، تحويل بنكي، نقداً', 'Payment: InstaPay, bank transfer, cash')}</p></div>
</div>
<div class="in legal"><span>© 2026 Best of Bedz Home Care</span><a href="${url(l, 'privacy-policy')}">${T('الخصوصية', 'Privacy')}</a><a href="${url(l, 'cookie-policy')}">${T('ملفات الارتباط', 'Cookies')}</a><button type="button" data-cookies>${T('إعدادات ملفات الارتباط', 'Cookie settings')}</button></div>
</footer>
<a class="float" href="${wa(l)}" aria-label="${T('تواصل معنا على واتساب', 'Message us on WhatsApp')}">${ic.wa}</a>
<section class="cookie" aria-label="${T('ملفات الارتباط', 'Cookies')}" hidden><p>${T('هل توافق على ملفات ارتباط من Google لنعد زوار الموقع؟', 'May we use Google cookies to count our visitors?')} <a href="${url(l, 'cookie-policy')}">${T('التفاصيل', 'Details')}</a></p><div><button type="button" class="cookie-yes">${T('أوافق', 'Accept')}</button><button type="button" class="cookie-no">${T('لا أوافق', 'Refuse')}</button></div></section>
<script src="${JS}" defer></script>
</body>
</html>
`;
}

const table = (head, rows, l) => `<div class="tw"><table><thead><tr>${head.map((h) => `<th scope="col">${h[l]}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => i ? `<td>${c[l]}</td>` : `<th scope="row">${c[l]}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const contact = (l) => `<p>BOB Home Care<br><a href="mailto:${MAIL}">${MAIL}</a><br><a href="tel:${TEL}" dir="ltr">${PHONE}</a></p>`;
function blocks(list, l) {
  return list.map(([t, a, e, ...r]) => {
    const x = l ? e : a;
    if (t === 'ul' || t === 'ol') return `<${t} class="${t === 'ul' ? 'dots' : 'nums'}">${x.map((i) => `<li>${i}</li>`).join('')}</${t}>`;
    if (t === 'tip' || t === 'warn') return `<aside class="${t}"><h3>${x}</h3><p>${r[l]}</p></aside>`;
    if (t === 'table') return `<div class="tw"><table><thead><tr>${x[0].map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${x.slice(1).map((q) => `<tr>${q.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    if (t === 'contact') return contact(l);
    if (t === 'cookiebutton') return `<p><button type="button" class="btn line" data-cookies>${l ? 'Cookie settings' : 'إعدادات ملفات الارتباط'}</button></p>`;
    return `<${t}>${x}</${t}>`;
  }).join('\n');
}
const card = (p, l, tag = 'h3') => `<a class="post" href="${url(l, p.slug)}">${pic(p.photo, l, {sizes: '(min-width: 760px) 390px, 40vw'})}<${tag}>${p.title[l]}</${tag}><p>${p.topic[l]}</p></a>`;

const business = (l) => ({'@type': 'LocalBusiness', '@id': SITE, name: 'BOB Home Care', alternateName: 'بوب هوم كير', url: SITE, telephone: TEL, email: MAIL, image: `${SITE}/images/share-ar.jpg`, logo: `${SITE}/images/icon-512.png`, priceRange: `${W.N.low}-${W.N.high} EGP`,
  description: l ? 'Service apartment cleaning, deep cleaning, move-in and move-out cleaning and linen rental in New Cairo and on the North Coast.' : 'تنظيف شقق فندقية وتنظيف عميق وتنظيف قبل السكن وبعد التشطيب وتأجير مفروشات في القاهرة الجديدة والساحل الشمالي.',
  address: {'@type': 'PostalAddress', streetAddress: 'Business Plus Complex', addressLocality: 'New Cairo', addressRegion: 'Cairo Governorate', addressCountry: 'EG'}, areaServed: ['New Cairo', 'North Coast'].map((name) => ({'@type': 'City', name})),
  hasOfferCatalog: {'@type': 'OfferCatalog', name: l ? 'Cleaning services' : 'خدمات التنظيف', itemListElement: W.services.map((s) => ({'@type': 'Offer', itemOffered: {'@type': 'Service', name: s.name[l], description: s.list.map((x) => x[l]).join(l ? ', ' : '، ')}}))},
  openingHoursSpecification: {'@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '09:00', closes: '18:00'},
  sameAs: [GOOGLE, 'https://www.facebook.com/BestofBedzHomeCare/', 'https://www.instagram.com/bob_homecare/', 'https://www.youtube.com/@BOBHomeCare']});

// One review. Guests: r.on, r.p, r.m. Clients: r.w
const month = (m, l) => new Intl.DateTimeFormat(l ? 'en-GB' : 'ar-EG-u-nu-latn', {month: 'long', year: 'numeric'}).format(new Date(m + '-15T12:00:00Z'));
// The booking sites' own logos, to show where each review was written
const site = {b: ['booking', 'Booking.com', 88, 15], a: ['airbnb', 'Airbnb', 70, 22]};
const brand = (w, k = 1) => `<img class="brandlogo" src="/images/logos/${site[w][0]}.svg" alt="${site[w][1]}" width="${Math.round(site[w][2] * k)}" height="${Math.round(site[w][3] * k)}" decoding="async">`;
// The words about cleanliness get a yellow marker. The words themselves never change
const CLEAN = [[/(?:قمة ف |جدا جدا )?[^\s«»،.!]*(?:نظيف|نظاف)[^\s«»،.!]*(?: (?:جداً|جدا|للغاية|تماماً))?/], [/(?:(?:very|super|exceptionally|amazingly|impeccably|top|great),? )+(?:cleanliness|clean)\b/i, /\b(?:cleanliness|spotless|pristine|clean(?!ing))\b/i]];
const marked = (t, l) => { for (const re of CLEAN[l]) if (re.test(t)) return t.replace(re, (m) => `<mark>${m}</mark>`); return t; };
const said = (r, l) => `<p>${l ? '“' : '«'}${marked(r.q[l], l)}${l ? '”' : '»'}</p>`;
const quote = (r, l, more = '') => `<blockquote class="rv${more}"><header><i aria-hidden="true">${r.n[l].trim()[0]}</i><div><b>${r.n[l]}</b><span>${r.w ? r.w[l] : r.p[l].replace(' Boutique', '') + (l ? ', ' : '، ') + month(r.m, l)}</span></div></header>${said(r, l)}<footer>${r.on ? brand(r.on) : `<span class="ours">${markIcon}${l ? 'Booked our team' : 'حجز فريقنا'}</span>`}${r.full ? `<span class="full">${ic.star}${l ? 'Cleanliness' : 'النظافة'} <bdi>${r.on === 'b' ? '10/10' : '5/5'}</bdi></span>` : ''}${r.src === undefined || r.src === l ? '' : `<span class="tr">${l ? 'Translated' : 'مترجم'}</span>`}</footer></blockquote>`;
const scores = (l) => `<ul class="scores">${R.scores.map((s) => `<li>${brand(s.w, 1.35)}<p class="num"><strong>${s.v}</strong> <span>${s.of[l]}</span></p><p class="what">${l ? 'Cleanliness' : 'النظافة'}</p><i class="bar"><i style="width:${s.c}%"></i></i><p class="where">${s.t[l]}</p><p class="by">${s.by[l]}</p></li>`).join('')}</ul>`;
const ba = (f, side, alt, lazy) => `<img ${lazy ? 'data-src' : 'src'}="/images/ba/${f}-${side}.webp" ${lazy ? 'data-srcset' : 'srcset'}="/images/ba/${f}-${side}-640.webp 640w, /images/ba/${f}-${side}.webp 1080w" sizes="(min-width: 900px) 760px, calc(100vw - 40px)" width="1080" height="720" alt="${esc(alt)}" loading="lazy" decoding="async" draggable="false">`;
// Before and after: one photo over the other, with a line to drag. The arrow keys move it too
const slider = (l) => { const T = (a, e) => l ? e : a; return `<div class="ba"><div class="ba-pick" role="group" aria-label="${T('اختر المكان', 'Choose the place')}">${W.pairs.map((p, i) => `<button type="button" aria-pressed="${!i}" data-i="${i}">${p.t[l]}</button>`).join('')}</div>
<div class="ba-stage">${W.pairs.map((p, i) => `<div class="ba-box"${i ? ' hidden' : ''}>${ba(p.f, 'after', p.t[l] + T('، بعد التنظيف', ', after'), i)}<div class="ba-top">${ba(p.f, 'before', p.t[l] + T('، قبل التنظيف', ', before'), i)}</div><span class="ba-tag">${T('قبل', 'Before')}</span><span class="ba-tag done">${T('بعد', 'After')}</span><input type="range" min="0" max="100" value="58" aria-label="${T('حرّك الخط بين قبل وبعد', 'Move the line between before and after')}"><i class="ba-line">${ic.drag}</i></div>`).join('')}</div></div>`; };

// The makers of our machines and cleaning products (their own logo files)
const MAKERS = [['karcher.svg', 'Kärcher', 135, 35], ['shark.svg', 'Shark', 111, 31], ['diversey.webp', 'Diversey', 160, 36]];
function home(l) {
  const T = (a, e) => l ? e : a;
  const strip = [11, 18, 23, 14, 28, 9, 20, 15, 25, 19, 10, 21, 24, 17, 13, 16, 27, 8].map((n) => `gallery-${n}`);
  return `<section class="hero" id="home"><div class="in">
<div class="say"><h1><span class="sr">${T('شقتك جاهزة للضيف القادم أو ليوم الانتقال', 'Your apartment, ready for the next guest or moving day')}</span><span aria-hidden="true"><span class="wipe">${T('شقتك جاهزة', 'Your apartment, ready for')}</span><span class="turns">${W.ready.map((x) => `<b>${x[l]}</b>`).join('')}</span></span></h1><p>${T('ننظف الشقق الفندقية بين الضيوف، ونقوم بالتنظيف العميق، والتنظيف قبل السكن وبعد التشطيب، في القاهرة الجديدة والساحل الشمالي.', 'We clean service apartments between guests, and do deep cleaning and move-in or move-out cleaning, in New Cairo and on the North Coast.')}</p><div class="acts"><a class="btn" href="${BOOK(l)}">${T('احجز الآن', 'Book a visit')}</a><a class="btn ghost" href="${PRICE(l)}">${T('احسب السعر', 'Work out the price')}</a></div></div>
${folded(pic('gallery-10', l, {now: 1, sizes: '(min-width: 900px) 600px, calc(100vw - 40px)'}))}
</div></section>

<section class="team" id="about"><div class="in two mid"><div><h2>${T('من نحن', 'Who we are')}</h2><p>${T('BOB Home Care هو فريق التنظيف في عائلة Best of Bedz للضيافة. ننظف Seven Seasons Boutique وشقق الإجازات التي تديرها مجموعتنا، وننظف مكانك بالمستوى نفسه.', 'BOB Home Care is the cleaning team of the Best of Bedz hospitality family. We clean Seven Seasons Boutique and the holiday apartments our group runs, and we clean your place to the same standard.')}</p><p class="facts"><b>${T('خبرة أكثر من 10 سنوات', '10+ years of experience')}</b><b>${T('أكثر من 1,000 عميل', '1,000+ clients')}</b></p><ul class="ticks">${W.every.map((x) => `<li>${x[l]}</li>`).join('')}</ul></div>
<div class="film"><a class="play" href="/video/team.mp4">${pic('gallery-11', l, {sizes: '(min-width: 900px) 600px, calc(100vw - 40px)'})}<span>${ic.play}${T('شاهد الفيديو', 'Watch the video')} <i>2:46</i></span></a></div></div></section>

<section class="what tint" id="what"><div class="in"><h2>${T('متى تحتاج إلينا', 'When you need us')}</h2>
<div class="offer">${W.main.map((m) => `<a href="#${m.to}">${pic(m.photo, l, {sizes: '(min-width: 760px) 440px, 40vw'})}<div><h3>${m.t[l]}</h3><p>${m.x[l]}</p></div></a>`).join('')}</div></div></section>

<section class="words" id="testimonials"><div class="in"><h2>${T('ماذا يقول الناس عنا', 'What people say about us')}</h2>${scores(l)}<div class="said">${R.best.clients.map((r) => quote(r, l)).join('')}</div>
<div class="quotes" tabindex="0" role="group" aria-label="${T('آراء الضيوف', 'Guest reviews')}">${R.best.guests.map((r) => quote(r, l)).join('')}</div><div class="acts"><a class="btn ghost" href="${url(l, 'reviews')}">${T(`اقرأ كل التقييمات (${R.count})`, `Read all ${R.count} reviews`)}</a></div></div></section>

<section class="work" id="work"><div class="in"><div class="ba-head"><h2>${T('من أعمالنا', 'Our work')}</h2><p>${T('حرّك الخط لترى الفرق.', 'Drag the line to see the difference.')}</p></div>${slider(l)}
<div class="strip-head"><h3>${T('الفريق أثناء العمل', 'The team at work')}</h3><div><button type="button" class="strip-prev" aria-label="${T('الصور السابقة', 'Previous photos')}">${ic.next}</button><button type="button" class="strip-next" aria-label="${T('الصور التالية', 'Next photos')}">${ic.next}</button></div></div></div>
<div class="strip" tabindex="0" role="group" aria-label="${T('صور الفريق', 'Team photos')}">${strip.map((n) => `<button type="button" data-full="/${IMG[n][2]}" aria-label="${esc(T('كبّر الصورة: ', 'Enlarge: ') + alts[n][l])}">${pic(n, l, {sizes: '280px'})}</button>`).join('')}</div>
<dialog class="view" aria-label="${T('صورة مكبرة', 'Large photo')}"><img alt=""><button type="button" class="view-close" aria-label="${T('إغلاق', 'Close')}">${ic.close}</button><button type="button" class="view-prev" aria-label="${T('السابقة', 'Previous')}">${ic.next}</button><button type="button" class="view-next" aria-label="${T('التالية', 'Next')}">${ic.next}</button></dialog>
<dialog class="view reel" aria-label="${T('فيديو الفريق', 'Team video')}"><video width="720" height="1280" poster="/video/team.webp" preload="none" controls muted loop playsinline></video><button type="button" class="view-close" aria-label="${T('إغلاق', 'Close')}">${ic.close}</button></dialog></section>

<section class="kit" id="machines"><div class="in two mid"><div class="shot">${pic('team-machines', l, {sizes: '(min-width: 900px) 600px, calc(100vw - 40px)'})}</div>
<div><h2>${T('ننظف بأسماء تثق بها', 'We clean with names you already trust')}</h2><p>${T('كنبة جلس عليها كل ضيف، وبوتاجاز عليه دهون قديمة، وأرضية دخلها الرمل: كل منها يحتاج جهازاً مختلفاً، ونحن نحضره معنا.', 'A sofa every guest has sat on, a hob with old grease, a floor full of sand: each one needs a different machine, and we bring it with us.')}</p>
<ul class="marks">${MAKERS.map(([f, n, w, h]) => `<li><img src="/images/logos/${f}" alt="${n}" width="${w}" height="${h}" loading="lazy" decoding="async"></li>`).join('')}</ul>
<dl>${W.machines.map((m) => `<div><dt>${m[0][l]}</dt><dd>${m[1][l]}</dd></div>`).join('')}</dl>
<a class="more" href="/catalog/BOB-Home-Care-Service-Catalog-${T('Arabic', 'English')}.pdf#page=3">${T('شاهد كل أجهزتنا في الكتالوج (PDF)', 'See all our machines in the catalog (PDF)')}</a><p class="own">${T('الأسماء والعلامات ملك لأصحابها. نحن نستخدم منتجاتهم ولسنا وكلاء لهم.', 'Names and logos belong to their owners. We are not their agent.')}</p></div></div></section>

<section class="menu" id="services"><div class="in"><h2>${T('خدماتنا وأسعارها', 'Our services and prices')}</h2>
<div class="svcs">${W.services.map((s, i) => `<details class="svc" id="${s.id}"><summary><h3>${s.name[l]}</h3><p>${s.by[l]}</p><strong>${s.price[l]}</strong></summary><div class="inside"><ul class="ticks">${s.list.map((x) => `<li>${x[l]}</li>`).join('')}</ul><a class="more" href="${PRICE(l)}#tab-${i}">${T('كل الأسعار', 'All the prices')}</a></div></details>`).join('\n')}</div>
<div class="acts"><a class="btn line" href="${PRICE(l)}">${T('احسب السعر', 'Work out your price')}</a><a class="more" href="/catalog/BOB-Home-Care-Service-Catalog-${T('Arabic', 'English')}.pdf">${T('حمّل كتالوج الخدمات (PDF)', 'Download the service catalog (PDF)')}</a></div>
<div class="tip shopline"><div><h3>${T('مستلزمات الضيوف وتجهيز الشقق', 'Guest supplies and apartment set-up')}</h3><p>${T('من الصابون والقهوة إلى أدوات المطبخ، من Best of Bedz.', 'From soap and coffee to kitchen tools, from Best of Bedz.')}</p></div><a class="btn line" href="${SHOP(l)}">${ic.bag}${T('متجرنا', 'Our shop')}</a></div></div></section>

<section class="visit"><div class="in"><h2>${T('كيف تحجز', 'How to book')}</h2><ol class="steps wide">${W.how.map((h) => `<li><h3>${h[0][l]}</h3><p>${h[1][l]}</p></li>`).join('')}</ol>
<div class="tip shopline" style="background:#fff"><div><h3>${T('تستقبل ضيوفاً باستمرار؟', 'Do you host guests often?')}</h3><p>${T('سجّل وحدتك في 10 إجابات قصيرة، واعرف سعر كل مغادرة قبل أن ترسل.', 'Register your property in 10 short answers, and see the price of each check-out before you send.')}</p></div><a class="btn line" href="${NEW(l)}">${T('سجّل وحدتك', 'Register your property')}</a></div></div></section>

<section class="blog" id="learn"><div class="in"><h2>${T('تعلم طريقتنا', 'Learn how we do it')}</h2><div class="posts"><a class="post" href="${url(l, 'how-we-clean')}">${pic('gallery-25', l, {sizes: '(min-width: 760px) 390px, 40vw'})}<h3>${T('كيف ننظف: تدريب الفريق', 'How we clean: our team training')}</h3><p>${T('الخطوات والفيديو واختبار قصير', 'The steps, short films and a small test')}</p></a>${posts.slice(1, 3).map((p) => card(p, l)).join('')}</div></div></section>`;
}

function reviews(l) {
  const T = (a, e) => l ? e : a;
  const n = (w) => R.mixed.filter((x) => x.r.on === w).length;
  const chip = (id, label, count, on) => `<button type="button" id="${id}" data-f="${id}" aria-pressed="${!!on}">${label} <span>${count}</span></button>`;
  const cards = R.mixed.map(({g, r}, i) => `<div class="cell${i >= 12 ? ' late' : ''}" data-g="${g}" data-on="${r.on || ''}">${quote(r, l, R.big.includes(r) ? ' big' : '')}</div>` + R.photos.filter((p) => p.after === i).map((p) => `<div class="cell pix" data-g="${p.g}">${pic(p.n, l, {sizes: '(min-width: 1020px) 370px, 100vw'})}</div>`).join('')).join('\n');
  return head(l, T('ماذا يقول الناس عن نظافتنا', 'What people say about our cleaning'), T('كلام الضيوف كما كتبوه على Booking.com وAirbnb. فريقنا ينظف هذه الأماكن لضيوف Best of Bedz.', 'What guests wrote on Booking.com and Airbnb, in their own words. Our team cleans these places for Best of Bedz guests.'), 'gallery-10') + `
<section class="rate"><div class="in">${scores(l)}</div></section>
<section class="all tint" id="all"><div class="in"><h2>${T('كل الآراء', 'All the reviews')}</h2>
<div class="sift" role="group" aria-label="${T('اختر الآراء', 'Choose the reviews')}" hidden>${chip('every', T('الكل', 'All'), R.count, 1)}${chip('b', brand('b'), n('b'))}${chip('a', brand('a'), n('a'))}${R.groups.map((g) => chip(g.id, g.t[l], g.list.length)).join('')}</div>
<noscript><style>.late{display:block}.more-rv{display:none}</style></noscript>
<div class="cells">${cards}</div>
<p class="more-rv"><button type="button" class="btn line">${T(`اعرض كل الآراء (${R.count})`, `Show all ${R.count} reviews`)}</button></p>
<div class="tip gsay"><div><h3>${T('هل نظفنا لك؟', 'Have we cleaned for you?')}</h3><p>${T('اكتب رأيك على صفحتنا في Google، ليراه من يبحث عن فريق تنظيف.', 'Write your review on our Google page, where people looking for a cleaning team will see it.')}</p></div><p><a class="btn line" href="${GOOGLE_WRITE}">${G_LOGO}${T('اكتب رأيك على Google', 'Write a review on Google')}</a><a class="more" href="${GOOGLE}">${T('صفحتنا على Google', 'Our Google page')}</a></p></div>
<p class="note">${T('قرأنا الدرجات في 24 ديسمبر 2026. شعارا Booking.com وAirbnb ملك لأصحابهما، ونعرضهما لنبين أين كُتب كل رأي.', 'Scores read on 24 December 2026. The Booking.com and Airbnb logos belong to their owners. We show them so you can see where each review was written.')}</p></div></section>`;
}

function learn(l) {
  const T = (a, e) => l ? e : a;
  return head(l, T('كيف ننظف', 'How we clean'), T('هذا ما يتعلمه كل فرد في فريقنا قبل أن يعمل وحده. استخدمه في بيتك أو في شقة ضيوفك.', 'This is what everyone on our team learns before working alone. Use it at home, or in your guest apartment.'), 'bed-team') + `
<section class="order"><div class="in"><h2>${T('سبع خطوات بهذا الترتيب', 'Seven steps, in this order')}</h2><ol class="steps wide">${H.steps.map((h) => `<li><h3>${h[0][l]}</h3><p>${h[1][l]}</p></li>`).join('')}</ol></div></section>
<section class="watch tint"><div class="in"><h2>${T('شاهد الفريق', 'Watch the team')}</h2><div class="clips" tabindex="0" role="group" aria-label="${T('فيديوهات قصيرة', 'Short films')}">${H.clips.map((c) => `<figure><button type="button" class="clip" data-film="/video/${c.f}.mp4" aria-label="${T('شغّل: ', 'Play: ')}${c.t[l]}"><img src="/video/${c.f}.webp" width="360" height="640" alt="" loading="lazy" decoding="async"><span>${ic.play}</span></button><figcaption><b>${c.t[l]}</b>${c.x[l]}</figcaption></figure>`).join('')}</div></div></section>
<section class="waits"><div class="in"><h2>${T('المنتج يحتاج وقتاً ليعمل', 'The product needs time to work')}</h2><p class="lead">${T('أكثر خطأ نراه هو المسح فوراً. ضع المنتج، وانتظر، ثم امسح.', 'The mistake we see most is wiping straight away. Put it on, wait, then wipe.')}</p>${table(H.waits.head, H.waits.rows, l)}</div></section>
<section class="habits"><div class="in two"><div class="tip"><h2>${T('ما نفعله دائماً', 'What we always do')}</h2><ul class="ticks">${H.always.map((x) => `<li>${x[l]}</li>`).join('')}</ul></div><div class="warn"><h2>${T('ما لا نفعله أبداً', 'What we never do')}</h2><ul class="crosses">${H.never.map((x) => `<li>${x[l]}</li>`).join('')}</ul></div></div></section>
<section class="test"><div class="in narrow"><h2>${T('اختبر نفسك', 'Test yourself')}</h2><p>${T('كل عامل جديد يجيب عن أسئلة مثل هذه قبل أن يعمل وحده.', 'Every new team member answers questions like these before working alone.')}</p>${H.quiz.map((f) => `<details class="q"><summary><h3>${f.q[l]}</h3></summary><div><p>${f.a[l]}</p></div></details>`).join('')}</div></section>
<section class="blog tint" id="rooms"><div class="in"><h2>${T('غرفة بغرفة', 'Room by room')}</h2><div class="posts">${posts.map((p) => card(p, l)).join('')}</div></div></section>`;
}

const head = (l, h1, sub, photo, extra = '') => `<section class="hero sub"><div class="in"><div class="say"><h1>${h1}</h1>${sub ? `<p>${sub}</p>` : ''}${extra}</div>${photo ? folded(pic(photo, l, {now: 1, sizes: '(min-width: 900px) 520px, 100vw'})) : ''}</div></section>`;

function sahel(l) {
  const T = (a, e) => l ? e : a;
  return head(l, T('تنظيف شاليهات وفيلات الساحل الشمالي', 'Chalet and villa cleaning on the North Coast'), T('نفس أسعار القاهرة الجديدة، بدون زيادة للساحل.', 'The same prices as New Cairo, with nothing added for the coast.'), 'Marina5-11', `<div class="acts"><a class="btn" href="${BOOK(l)}">${T('احجز الآن', 'Book a visit')}</a><a class="btn ghost" href="${PRICE(l)}">${T('احسب السعر', 'Work out the price')}</a></div>`) + `
<section class="coast"><div class="in"><h2>${T('الشاليه على مدار السنة', 'Your chalet through the year')}</h2><div class="offer even">${W.season.map((c) => `<div>${pic(c.photo, l, {sizes: '(min-width: 760px) 400px, 40vw'})}<div><h3>${c.t[l]}</h3><p>${c.x[l]}</p></div></div>`).join('')}</div></div></section>
<section class="words"><div class="in said one">${quote(R.best.coast, l)}<p><a class="btn ghost" href="${url(l, 'reviews')}#coast">${T('كل آراء ضيوف الساحل', 'All reviews from the coast')}</a></p></div></section>
<section class="visit"><div class="in two"><div><h2>${T('القرى التي نصل إليها', 'The villages we reach')}</h2><ul class="places">${W.coast.map((c) => `<li>${c[l]}</li>`).join('')}</ul><p>${T('قريتك غير مذكورة؟ اسألنا.', 'Your village is not here? Ask us.')}</p></div><div><h2>${T('لا يلزم أن تكون هناك', 'You do not have to be there')}</h2><p>${T('أرسل اسم القرية ورقم الوحدة، ونتفق معك على طريقة الدخول. تصلك صور قبل التنظيف وبعده، سواء كنت في القاهرة أو خارج مصر.', 'Send us the village and the unit number, and we agree with you how to get in. You receive photos from before and after, whether you are in Cairo or abroad.')}</p></div></div></section>`;
}
// Client accounts and the shop: each sends a ready WhatsApp message until the app and the online shop open
const chips = (t, list, l) => `<fieldset data-l="${t[l]}"><legend>${t[l]}</legend><div class="chips">${list.map((x) => `<label><input type="checkbox" value="${esc(x[l])}"><span>${x[l]}</span></label>`).join('')}</div></fieldset>`;
const field = (id, t, input) => `<div><label for="${id}">${t}</label>${input.replace('>', ` id="${id}" data-l="${t}">`)}</div>`;
const count = (l) => field('units', l ? 'Number of apartments' : 'عدد الشقق', '<input type="number" inputmode="numeric" min="1" max="500" required>');
const area = (l) => field('area', l ? 'Area' : 'المنطقة', `<select>${S.areas.map((x) => `<option>${x[l]}</option>`).join('')}</select>`);
const ask = (hello, inner, button) => `<form class="ask" action="https://wa.me/201273518887" data-ask="${hello}">${inner}<button class="btn" type="submit">${ic.wa}${button}</button></form>`;
function login(l) {
  const T = (a, e) => l ? e : a;
  return head(l, T('تسجيل دخول العملاء', 'Client log in'), T('لمديري العقارات وأصحاب الشقق الذين يحجزون معنا باستمرار.', 'For property managers and owners who book with us often.')) + `
<section class="gate"><div class="in two"><div><h2>${T('حسابات العملاء تفتح قريباً', 'Client accounts open soon')}</h2><p>${T('نجهز الآن صفحة تسجيل الدخول. اطلب حسابك اليوم، ونتفق معك على الأسعار أولاً.', 'We are getting the log-in page ready. Ask for your account today, and we agree your prices first.')}</p><ul class="ticks">${S.account.map((x) => `<li>${x[l]}</li>`).join('')}</ul><p>${T('عميل جديد؟', 'New client?')} <a href="${NEW(l)}">${T('سجّل وحدتك واعرف السعر', 'Register your property and see the price')}</a></p><p class="note">${T('زيارة واحدة فقط؟ لا تحتاج إلى حساب.', 'Only one visit? You do not need an account.')} <a href="${BOOK(l)}">${T('احجز الآن', 'Book a visit')}</a></p></div>
<div class="tip"><h2>${T('اطلب حسابك', 'Ask for your account')}</h2>${ask(T('مرحباً BOB Home Care، أريد فتح حساب عميل.', 'Hello BOB Home Care, I would like a client account.'), field('name', T('اسمك أو اسم الشركة', 'Your name or company'), '<input type="text" autocomplete="organization" maxlength="80" required>') + `<div class="row">${count(l)}${area(l)}</div>`, T('أرسل على واتساب', 'Send on WhatsApp'))}</div></div></section>`;
}
function shop(l) {
  const T = (a, e) => l ? e : a;
  return head(l, T('متجرنا', 'Our shop'), T('مستلزمات ضيوفك، وكل ما تحتاجه شقة جديدة، من Best of Bedz.', 'Supplies for your guests, and everything a new apartment needs, from Best of Bedz.')) + `
<section class="gate"><div class="in narrow"><h2>${T('ماذا تحتاج؟', 'What do you need?')}</h2><p>${T('نجهز المتجر الإلكتروني الآن. حتى يفتح، اختر ما تريده ونرد عليك على واتساب.', 'We are getting the online shop ready. Until it opens, choose what you need and we reply on WhatsApp.')}</p>
${ask(T('مرحباً، أريد السؤال عن المتجر.', 'Hello, I have a question about the shop.'), chips(S.supplies.t, S.supplies.list, l) + chips(S.setup.t, S.setup.list, l) + `<div class="row">${count(l)}${area(l)}</div>`, T('اسأل على واتساب', 'Ask on WhatsApp'))}<p style="margin-top:20px">${T('ننظف وحدتك؟ تصلك مستلزمات ضيوفك مع كل تنظيف.', 'Do we clean your property? Your guest supplies come with every cleaning.')} <a href="${NEW(l)}">${T('اختر بالصور والأسعار', 'Choose with photos and prices')}</a></p></div></section>`;
}
const plain = (h) => h.replace(/<\/(p|li|h3)>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

const out = [];
for (const l of [0, 1]) {
  const T = (a, e) => l ? e : a, add = (slug, x) => out.push([l, slug, page({l, slug, ...x})]);
  add('index', {title: T('تنظيف شقق فندقية وتنظيف عميق في القاهرة الجديدة والساحل | BOB Home Care', 'Service apartment and deep cleaning, New Cairo and Sahel | BOB Home Care'), desc: T('تنظيف شقق Airbnb بين الضيوف، وتنظيف عميق، وتنظيف قبل السكن وبعد التشطيب، في القاهرة الجديدة والساحل الشمالي. أسعار واضحة وحجز على واتساب.', 'Airbnb cleaning between guests, deep cleaning, and move-in and move-out cleaning in New Cairo and on the North Coast. Clear prices, booking on WhatsApp.'), body: home(l), ld: [business(l)]});
  add('sahel-cleaning', {title: T('تنظيف شاليهات وفيلات الساحل الشمالي | BOB Home Care', 'North Coast chalet and villa cleaning | BOB Home Care'), desc: T('تنظيف شاليهات وفيلات في مارينا ومراسي وهاسيندا والعلمين وسيدي عبد الرحمن، بين الضيوف وقبل الموسم وبعده. نفس أسعار القاهرة الجديدة.', 'Chalet and villa cleaning in Marina, Marassi, Hacienda, New Alamein and Sidi Abdel Rahman, between guests and before and after the season. Same prices as New Cairo.'), body: sahel(l), ld: [{'@type': 'Service', serviceType: T('تنظيف شاليهات وفيلات', 'Chalet and villa cleaning'), provider: {'@id': SITE, '@type': 'LocalBusiness', name: 'BOB Home Care'}, areaServed: W.coast.map((c) => ({'@type': 'Place', name: c[l]}))}]});
  add('faq', {title: T('أسئلة شائعة | BOB Home Care', 'Questions people ask | BOB Home Care'), desc: T('إجابات قصيرة عن تكلفة التنظيف، والمنتجات، والمواعيد، والمناطق، وتأجير المفروشات.', 'Short answers about the cost of cleaning, products, times, areas and linen rental.'), body: head(l, T('أسئلة شائعة', 'Questions people ask'), T('لم تجد سؤالك؟ اكتب لنا على واتساب.', 'Can\'t find yours? Send us a WhatsApp.')) + `<section class="qa"><div class="in narrow">${W.faq.map((f) => `<details class="q"><summary><h2>${f.q[l]}</h2></summary><div>${f.a(l)}</div></details>`).join('')}</div></section>`, ld: [{'@type': 'FAQPage', mainEntity: W.faq.map((f) => ({'@type': 'Question', name: f.q[l], acceptedAnswer: {'@type': 'Answer', text: plain(f.a(l))}}))}]});
  add('reviews', {title: T('آراء العملاء والضيوف في نظافتنا | BOB Home Care', 'Reviews of our cleaning | BOB Home Care'), desc: T(`${R.count} رأياً من عملاء وضيوف في القاهرة الجديدة والساحل. درجة النظافة 9.6 من 10 على Booking.com في Seven Seasons Boutique.`, `${R.count} reviews from clients and guests in New Cairo and on the North Coast. Cleanliness scored 9.6 out of 10 on Booking.com at Seven Seasons Boutique.`), body: reviews(l)});
  add('how-we-clean', {title: T('كيف ننظف: خطوات التنظيف السبع وتدريب الفريق | BOB Home Care', 'How we clean: the seven steps of housekeeping | BOB Home Care'), desc: T('خطوات تنظيف الشقق بالترتيب، وكم تنتظر كل منتج، وما لا يُخلط أبداً، مع فيديوهات قصيرة واختبار، من تدريب فريق BOB Home Care.', 'The steps of cleaning an apartment in order, how long each product needs, and what never to mix, with short films and a test, from the BOB Home Care team training.'), body: learn(l)});
  add('shop', {title: T('متجرنا: مستلزمات الضيوف وتجهيز الشقق | BOB Home Care', 'Our shop: guest supplies and apartment set-up | BOB Home Care'), desc: T('مستلزمات الضيوف وتجهيز الشقق الفندقية من Best of Bedz. اختر ما تحتاجه واسأل على واتساب.', 'Guest supplies and service apartment set-up from Best of Bedz. Choose what you need and ask on WhatsApp.'), body: shop(l), noindex: true});
  add('log-in', {title: T('تسجيل دخول العملاء | BOB Home Care', 'Client log in | BOB Home Care'), desc: T('حسابات عملاء BOB Home Care لمديري العقارات وأصحاب الشقق.', 'BOB Home Care client accounts for property managers and apartment owners.'), body: login(l), noindex: true});
  for (const p of posts) {
    const more = posts.filter((x) => x !== p).slice(0, 3);
    add(p.slug, {title: `${p.title[l]} | BOB Home Care`, desc: p.desc[l], body: `<article class="art"><header class="in narrow"><p class="crumb"><a href="${url(l, 'how-we-clean')}">${T('كيف ننظف', 'How we clean')}</a></p><h1>${p.title[l]}</h1><p class="when"><time datetime="${p.date}">${date(p.date, l)}</time>${T('، تم التحديث في ', ', updated ')}<time datetime="${UPDATED}">${date(UPDATED, l)}</time></p></header><div class="in shot">${folded(pic(p.photo, l, {now: 1, sizes: '(min-width: 1000px) 960px, 100vw'}))}</div><div class="in narrow text">${blocks(p.body, l)}</div></article><section class="blog tint"><div class="in"><h2>${T('اقرأ أيضاً', 'Read next')}</h2><div class="posts">${more.map((x) => card(x, l)).join('')}</div></div></section>`,
      ld: [{'@type': 'BlogPosting', headline: p.title[l], description: p.desc[l], image: `${SITE}/${IMG[p.photo][2]}`, datePublished: p.date, dateModified: UPDATED, inLanguage: T('ar', 'en'), author: {'@type': 'Organization', name: 'BOB Home Care', url: SITE}, publisher: {'@type': 'Organization', name: 'BOB Home Care', logo: {'@type': 'ImageObject', url: `${SITE}/images/icon-512.png`}}, mainEntityOfPage: SITE + url(l, p.slug)}]});
  }
  const legal = (slug, t, d, b) => add(slug, {title: `${t} | BOB Home Care`, desc: d, body: `<article class="art"><header class="in narrow"><h1>${t}</h1><p class="when">${T('آخر تحديث: ', 'Last updated: ')}<time datetime="${LEGAL}">${date(LEGAL, l)}</time></p></header><div class="in narrow text">${blocks(b, l)}</div></article>`});
  legal('privacy-policy', T('سياسة الخصوصية', 'Privacy policy'), T('ما البيانات التي نجمعها ولماذا وما هي حقوقك.', 'What data we collect, why, and your rights.'), privacy);
  legal('cookie-policy', T('سياسة ملفات الارتباط', 'Cookie policy'), T('ملفات الارتباط التي يستخدمها الموقع وكيف تغير اختيارك.', 'The cookies this website uses and how to change your choice.'), cookies);
}
const nf = page({l: 0, slug: '404', noindex: true, title: 'الصفحة غير موجودة | BOB Home Care', desc: 'الصفحة غير موجودة', body: head(0, 'الصفحة غير موجودة', 'ربما تغير الرابط. <span lang="en" dir="ltr">This page does not exist.</span>', null, `<div class="acts"><a class="btn" href="/">الصفحة الرئيسية</a><a class="btn ghost" href="/en/" lang="en">English home page</a></div>`)}).replace('href="/en/404.html"', 'href="/en/"');
fs.writeFileSync(path.join(root, '404.html'), nf);
fs.mkdirSync(path.join(root, 'en'), {recursive: true});
// The page a new client fills: client.html, with its items and prices in client.json (both written by build_phone.py, see the note at its top)
const form = fs.readFileSync(path.join(here, 'client.html'), 'utf8').replace('src="img/logo-white.svg"', 'src="/images/logo-white.svg"').replace('src="img/${x.img}"', () => 'src="/images/supplies/${x.img}"');
const both = (f) => ({ar: f(0), en: f(1)}), info = {...JSON.parse(fs.readFileSync(path.join(here, 'client.json'), 'utf8')), paths: both(NEW), home: both((l) => url(l, 'index')), privacy: both((l) => url(l, 'privacy-policy'))};
for (const l of [0, 1]) {
  const t = ['سجّل وحدتك واعرف سعر كل مغادرة | BOB Home Care', 'Register your property and see the price | BOB Home Care'][l], d = ['10 إجابات قصيرة عن شقتك أو الفيلا أو الشاليه، وتختار مستلزمات ضيوفك بالصور، وترى السعر قبل أن ترسل.', '10 short answers about your apartment, villa or chalet. Choose your guest supplies from photos and see the price before you send.'][l], at = SITE + NEW(l);
  const top = `<title>${esc(t)}</title>\n<meta name="description" content="${esc(d)}">\n<link rel="canonical" href="${at}">\n${[0, 1].map((x) => `<link rel="alternate" hreflang="${['ar', 'en'][x]}" href="${SITE}${NEW(x)}">`).join('\n')}\n<meta property="og:title" content="${esc(t)}">\n<meta property="og:description" content="${esc(d)}">\n<meta property="og:image" content="${SITE}/images/share-${['ar', 'en'][l]}.jpg">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta property="og:url" content="${at}">\n<meta property="og:type" content="website">\n<meta property="og:site_name" content="BOB Home Care">\n<meta name="twitter:card" content="summary_large_image">\n<link rel="icon" href="/favicon.ico" sizes="any">\n<link rel="icon" href="/images/mark.svg" type="image/svg+xml">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n${['alexandria', 'manrope'].map((f) => `<link rel="preload" href="${FONT[f]}" as="font" type="font/woff2" crossorigin>`).join('\n')}`;
  out.push([l, 'new-client', form.replace('<html lang="ar" dir="rtl">', l ? '<html lang="en" dir="ltr">' : '<html lang="ar" dir="rtl">').replace('<!--HEAD-->', () => top).replace('/*FONTS*/', () => RAW.match(/@font-face\{[^}]*\}/g).join('\n')).replace('/*DATA*/', () => JSON.stringify(info).replace(/<\//g, '<\\/'))]);
}
for (const [l, slug, html] of out) fs.writeFileSync(path.join(root, l ? 'en' : '', `${slug}.html`), html);
fs.writeFileSync(path.join(root, 'images/mark.svg'), markSvg);
// Used by the WhatsApp page (book.bobhomecare.com)
fs.writeFileSync(path.join(root, 'images/logo-white.svg'), logo('logo').replace('<svg class="logo"', '<svg xmlns="http://www.w3.org/2000/svg"'));
fs.writeFileSync(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${out.filter(([, s]) => !['shop', 'log-in', 'new-client'].includes(s)).map(([l, s]) => `<url><loc>${SITE}${url(l, s)}</loc><lastmod>${UPDATED}</lastmod><xhtml:link rel="alternate" hreflang="ar" href="${SITE}${url(0, s)}"/><xhtml:link rel="alternate" hreflang="en" href="${SITE}${url(1, s)}"/></url>`).join('\n')}\n</urlset>\n`);
console.log(out.length, 'pages');
