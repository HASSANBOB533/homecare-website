// Real reviews, word for word. src = language it was written in (0 Arabic, 1 English); the page marks the other one "translated".
// on = where it was written, m = month of the review, p = place. Read on 24 December 2026. Never change the original words.
const place = {seven: ['Seven Seasons Boutique', 'Seven Seasons Boutique'], yasmin: ['فيلا الياسمين', 'Villa Al Yasmin'], marina: ['مارينا', 'Marina'], golf: ['بورتو جولف', 'Porto Golf'], stella: ['ستيلا', 'Stella']};
// full = the guest gave cleanliness full marks (10 of 10 on Booking.com, 5 of 5 on Airbnb), read from our booking system.
// Seven Seasons: only the words were read, so no score is shown on those cards.
const r = (n, src, q, on, m, p) => ({n, src, q, on, m, p: place[p], full: p !== 'seven'});

// w = where, c = how full the bar is
export const scores = [
  {v: '9.6', of: ['من 10', 'out of 10'], w: 'b', c: 96, t: ['Seven Seasons Boutique، القاهرة الجديدة', 'Seven Seasons Boutique, New Cairo'], by: ['33 تقييماً', '33 reviews']},
  {v: '9.3', of: ['من 10', 'out of 10'], w: 'b', c: 93, t: ['شققنا في القاهرة الجديدة والساحل', 'Our apartments in New Cairo and on the North Coast'], by: ['65 تقييماً', '65 reviews']},
  {v: '4.9', of: ['من 5', 'out of 5'], w: 'a', c: 98, t: ['الشقق نفسها', 'The same apartments'], by: ['55 تقييماً', '55 reviews']},
];

// People who booked BOB Home Care themselves
export const clients = [
  {n: ['أحمد م.', 'Ahmed M.'], w: ['مدير عقارات، القاهرة الجديدة', 'Property manager, New Cairo'], q: ['فريق BOB Home Care يدير التنظيف لـ 12 عقاراً لدي منذ 3 سنوات. اتساقهم واهتمامهم بالتفاصيل لا مثيل له. أوصي بهم بشدة!', 'BOB Home Care has been managing cleaning for my 12 properties for 3 years. Their consistency and attention to detail is unmatched. Highly recommended!']},
  {n: ['عمر ف.', 'Omar F.'], w: ['مضيف على Airbnb، مصر الجديدة', 'Airbnb host, Heliopolis'], q: ['كمضيف على Airbnb، سرعة التجهيز بين الضيوف مهمة جداً. تنظيف الشقق من BOB سريع وشامل ودائماً في الموعد. ضيوفي يحبون نظافة المكان!', 'As an Airbnb host, turnover speed is critical. BOB\'s service apartment cleaning is fast, thorough, and always on schedule. My guests love the pristine condition!']},
  {n: ['منى س.', 'Mona S.'], w: ['المعادي', 'Maadi'], q: ['لقد اندهشت من التحول! شقتي تبدو كأنها جديدة. كان الفريق محترفاً ومهذباً ودقيقاً بشكل لا يصدق.', 'I was amazed at the transformation! My apartment looks brand new. The team was professional, courteous, and incredibly thorough.']},
  {n: ['خالد وليلى ح.', 'Khaled & Laila H.'], w: ['أصحاب فيلا، الشيخ زايد', 'Villa owners, Sheikh Zayed'], q: ['نستخدم BOB للتنظيف العميق لفيلتنا كل ربع سنة. التنظيف بالبخار والمنتجات الصديقة للبيئة تمنحنا راحة البال مع أطفالنا.', 'We use BOB for our villa\'s deep cleaning quarterly. The steam cleaning and eco-friendly products give us peace of mind with our children.']},
];

const seven = [
  r(['عبد الله', 'Abdallah'], 0, ['المكان قمة ف النظافة افضل من فنادق كتييير كبيرة', 'Top cleanliness, better than a lot of big hotels'], 'b', '2026-12', 'seven'),
  r(['شهد', 'Shahd'], 1, ['نظيف للغاية والموظفون متعاونون جداً!', 'Super clean and staff are very helpful!'], 'b', '2026-12', 'seven'),
  r(['سامانثا', 'Samantha'], 1, ['كل شيء كان جديداً ونظيفاً وعصرياً.', 'Everything was new, clean and modern.'], 'b', '2026-12', 'seven'),
  r(['باميلا', 'Pamela'], 1, ['مكان رائع ونظيف وودود وآمن للإقامة. الفريق كان مذهلاً', 'Great clean friendly and safe place to stay. Staff were amazing'], 'b', '2026-12', 'seven'),
  r(['هشام', 'Hesham'], 1, ['مكان الإقامة كان مريحاً جداً ونظيفاً ومرحباً.', 'The accommodation was very comfortable, clean, and welcoming.'], 'b', '2026-11', 'seven'),
  r(['محمد', 'Mohamed'], 0, ['المكان نظيف وهادي وتعامل محترم', 'The place is clean and quiet, and we were treated with respect'], 'b', '2026-11', 'seven'),
  r(['شيلي', 'Shelley'], 1, ['نظيف، والموظفون ودودون ومتعاونون', 'Clean, friendly and helpful staff'], 'b', '2026-11', 'seven'),
  r(['غلبون', 'Ghalboun'], 0, ['الاثاث جديد ونظيف دورات المياه نظيفة ويوجد بها كل شي جديد', 'The furniture is new and clean, the bathrooms are clean and everything in them is new'], 'b', '2026-09', 'seven'),
];
const cairo = [
  r(['حمد', 'Hamad'], 0, ['كل ركن في الفيلا يشعّ نظافة وانتعاشاً', 'Every corner of the villa shines, clean and fresh'], 'a', '2026-12', 'yasmin'),
  r(['محمود', 'Mahmoued'], 0, ['مكان نظيف ومريح', 'A clean and comfortable place'], 'b', '2026-12', 'yasmin'),
  r(['محمد', 'Mohamed'], 1, ['الشقة كانت نظيفة جداً ومريحة وفيها كل ما احتجته.', 'The apartment was very clean, comfortable, and had everything I needed.'], 'a', '2026-08', 'yasmin'),
  r(['فاطمة', 'Fatma'], 0, ['المكان جدا جدا نظيف مشالله', 'The place is very, very clean, mashallah'], 'b', '2025-09', 'yasmin'),
];
const coast = [
  r(['نهى', 'Noha'], 1, ['الشاليه كان نظيفاً ومريحاً بشكل استثنائي، بفضل فريق تشغيل وتنظيف متميز.', 'The chalet was exceptionally clean and comfortable, thanks to an outstanding operations and cleaning team.'], 'b', '2026-07', 'marina'),
  r(['مها', 'Maha'], 0, ['نظيفة نظيفة نظيفة نظافة جبارة', 'Clean, clean, clean, amazingly clean'], 'a', '2025-08', 'stella'),
  r(['طارق', 'Tarek'], 1, ['المكان ديكوره جميل، ونظيف للغاية، ومعتنى به جيداً.', 'The place is beautifully decorated, super clean, and really well maintained.'], 'b', '2025-08', 'marina'),
  r(['دينا', 'Dina'], 1, ['المكان كان نظيفاً جداً، والفريق كان مرحباً ومتعاوناً للغاية', 'The property was very clean, the staff were very welcoming and helpful'], 'b', '2026-09', 'marina'),
  r(['تركي', 'Turki'], 0, ['المكان جميل والفيو جميل جدا ونظيف ومرتب', 'A beautiful place with a very beautiful view, clean and tidy'], 'b', '2026-08', 'stella'),
  r(['جوزيف', 'Joseph'], 1, ['الشاليه كان جميلاً ونظيفاً، وكل شيء مرتب ومنظم.', 'The chalet was beautiful and clean, everything was tidy and organised.'], 'a', '2026-08', 'stella'),
  r(['مريم', 'Maryam'], 0, ['الشقه نظيفه و ديكورها و أثاثها مودرن', 'The apartment is clean, and the decoration and furniture are modern'], 'a', '2026-08', 'marina'),
  r(['خلود', 'Khulood'], 1, ['نظافة المكان، والخدمة، والفريق.', 'The cleanliness of the place, the service and the staff.'], 'b', '2026-08', 'marina'),
  r(['سيرفيت', 'Servet'], 1, ['الشقة كانت نظيفة جداً ومنظمة.', 'Flat was very clean and organized.'], 'b', '2026-07', 'marina'),
  r(['عبد الله', 'Abdullah'], 1, ['الشقة كانت نظيفة تماماً ومطابقة للوصف.', 'The apartment was spotless and exactly as described.'], 'a', '2026-05', 'marina'),
  r(['تريزا', 'Treza'], 1, ['أعجبنا كثيراً، المكان كان نظيفاً جداً وفيه كل ما قد تحتاجه.', 'We liked it so much, the property was very clean and had everything you could need.'], 'b', '2026-05', 'marina'),
  r(['شيري', 'Sherry'], 1, ['الشقة كانت نظيفة تماماً ومريحة وديكورها جميل.', 'The apartment was spotless, comfortable, and beautifully decorated.'], 'a', '2025-09', 'golf'),
  r(['محمد', 'Mohamed'], 0, ['المكان نظيف جدا والاقامه ممتعه', 'The place is very clean and the stay was enjoyable'], 'b', '2025-09', 'golf'),
  r(['أبانمي', 'Abanomy'], 0, ['افضل سكن في بورتو جولف من ناحيه النظافه والاثاث', 'The best place in Porto Golf for cleanliness and furniture'], 'b', '2025-08', 'golf'),
  r(['نوران', 'Norran'], 1, ['المكان كان نظيفاً تماماً ومريحاً ومجهزاً جيداً', 'The place was spotless, cosy, and really well equipped'], 'a', '2025-07', 'marina'),
  r(['معتز بالله', 'Moetazbellah'], 1, ['البيت كان نظيفاً بلا أي ملاحظة والأثاث ممتاز', 'The house was impeccably clean and the furniture was top-notch'], 'b', '2025-04', 'marina'),
];

export const groups = [
  {id: 'clients', t: ['عملاء حجزوا فريقنا', 'Clients who booked us'], list: clients},
  {id: 'seven', t: ['Seven Seasons', 'Seven Seasons'], list: seven},
  {id: 'cairo', t: ['فيلا الياسمين', 'Villa Al Yasmin'], list: cairo},
  {id: 'coast', t: ['الساحل', 'North Coast'], list: coast},
];
export const count = groups.reduce((n, g) => n + g.list.length, 0);
// The order on the reviews page: the places take turns
const turn = {clients: [...clients], seven: [...seven], cairo: [...cairo], coast: [...coast]};
export const mixed = Array.from({length: 4}, () => ['coast', 'clients', 'seven', 'coast', 'cairo', 'coast', 'seven', 'coast']).flat().map((g) => ({g, r: turn[g].shift()}));
// The large green cards
export const big = [coast[0], seven[0], cairo[0], coast[1]];
// Photos between the cards, after card number `after`
export const photos = [{n: 'gallery-9', after: 2, g: ''}, {n: 'Marina5-11', after: 6, g: 'coast'}, {n: 'Stella-30', after: 11, g: 'coast'}];
// Shown on the home page and on the North Coast page; every one is also on the reviews page
export const best = {clients: clients.slice(0, 2), guests: [coast[0], seven[0], seven[2], coast[1]], coast: coast[2]};
