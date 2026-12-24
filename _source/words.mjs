// Words of the main pages. [Arabic, English]. Prices are never typed here: they come from the price file.
import {APARTMENTS as A, PER_SQM as Q, MINIMUM_SQM, KITCHEN_DEEP_CLEAN, UPHOLSTERY as U, UPHOLSTERY_MINIMUM, LINEN_DEPOSIT, LATE_EXTRA, minimumFor, money} from '../../Homecare-Pricing-Page/lib/pricing.ts';
const P = (n) => [`${money(n)} جنيه`, `${money(n)} EGP`];
const from = (n) => [`من ${money(n)} جنيه`, `From ${money(n)} EGP`];
const ask = ['عند الطلب', 'On request'];
const beds = [['استوديو أو غرفة نوم', 'Studio or 1 bedroom'], ['غرفتا نوم', '2 bedrooms'], ['3 غرف نوم', '3 bedrooms'], ['4 غرف نوم', '4 bedrooms'], ['5 غرف نوم', '5 bedrooms'], ['6 غرف نوم', '6 bedrooms']];
const last = A[A.length - 1];
export const N = {deepMin: minimumFor('deepCleaning'), moveMin: minimumFor('moveInOut'), heavyMin: minimumFor('moveInOutHeavy'), low: A[0].price, high: last.price};
export {A, Q, P, beds, money, LINEN_DEPOSIT, LATE_EXTRA, UPHOLSTERY_MINIMUM};

const both = (f) => [f(0), f(1)];
export const services = [
  {id: 'apartments', photo: 'gallery-9', name: ['الشقق الفندقية', 'Service apartments'], sub: ['بين الضيوف، لشقق Airbnb وBooking.com وبيوت الإجازات', 'Between guests, for Airbnb, Booking.com and holiday homes'], price: from(A[0].price),
    list: [['تنظيف كامل للغرف والمطبخ والحمامات', 'Full cleaning of every room, kitchen and bathroom'], ['ترتيب الأسرّة وتغيير المفروشات والفوط', 'Beds made and towels changed'], ['صور قبل التنظيف وبعده', 'Photos before and after'], ['تقرير إذا وجدنا شيئاً مكسوراً أو ناقصاً', 'A report if anything is broken or missing']],
    head: [['الشقة', 'Apartment'], ['التنظيف', 'Cleaning'], ['غسيل المفروشات', 'Linen laundry']], rows: A.map((a, i) => [beds[i], P(a.price), [`\u200e+${money(a.laundry)}`, `+${money(a.laundry)}`]]),
    note: both((l) => l ? `Garden or terrace: ${money(A[0].garden[0])} to ${money(last.garden[1])} EGP, by apartment and garden size. Guest supplies such as soap, shampoo and coffee: price on request.` : `الحديقة أو التراس: من ${money(A[0].garden[0])} إلى ${money(last.garden[1])} جنيه حسب الشقة ومساحة الحديقة. مستلزمات الضيوف مثل الصابون والشامبو والقهوة: السعر عند الطلب.`)},
  {id: 'linen', photo: 'Stella-30', name: ['تأجير المفروشات والفوط', 'Linen rental'], sub: ['مفروشات فندقية نظيفة لكل ضيف، بدون أن تشتريها', 'Clean hotel linen for every guest, without buying your own'], price: from(A[0].rental),
    list: [['ملايات وأغطية ألحفة', 'Sheets and duvet covers'], ['أكياس مخدات', 'Pillowcases'], ['فوط ودواسات حمام', 'Towels and bath mats'], ['السعر يغطي الاستهلاك العادي والبقع والتمزق', 'Normal wear, stains and tears are covered']],
    head: [['الشقة', 'Apartment'], ['كل تغيير', 'Each change'], ['أو في الشهر', 'Or per month']], rows: A.map((a, i) => [beds[i], a.rental ? P(a.rental) : ask, a.rentalMonth ? P(a.rentalMonth) : ask]),
    note: both((l) => l ? `This price is added to the linen laundry. Refundable deposit: ${money(LINEN_DEPOSIT)} EGP, paid once for each contract year. We only take from it the cost of lost pieces or damage beyond normal use, and return the rest. Pillows, duvets and mattress toppers are not included.` : `يضاف هذا السعر إلى غسيل المفروشات. تأمين مسترد: ${money(LINEN_DEPOSIT)} جنيه، يُدفع مرة واحدة لكل سنة تعاقد. نخصم منه فقط تكلفة القطع المفقودة أو التلف غير العادي، ونرد لك الباقي. لا تشمل الخدمة المخدات والألحفة ومراتب التوبر.`)},
  {id: 'deep', photo: 'gallery-26', name: ['التنظيف العميق', 'Deep cleaning'], sub: ['لمكان يحتاج أكثر من التنظيف العادي', 'For a place that needs more than a normal clean'], price: both((l) => l ? `${Q.deepCleaning} EGP per m²` : `${Q.deepCleaning} جنيه للمتر`),
    list: [['خلف الأثاث وتحته', 'Behind and under the furniture'], ['داخل الدواليب والأدراج', 'Inside cupboards and drawers'], ['إزالة الترسبات من الحنفيات والأحواض والدش', 'Limescale removed from taps, sinks and showers'], ['التنظيف بالبخار، وهو ضمن السعر دائماً', 'Steam cleaning, always included']],
    head: [['المساحة', 'Size'], ['السعر', 'Price']], rows: [[both((l) => l ? `Up to ${MINIMUM_SQM} m²` : `حتى ${MINIMUM_SQM} متر`), P(N.deepMin)], ...[100, 150, 200].map((m) => [[`${m} متر`, `${m} m²`], P(m * Q.deepCleaning)])],
    note: both((l) => l ? `Smallest order: ${money(N.deepMin)} EGP. Kitchen deep clean with heavy grease removal: +${money(KITCHEN_DEEP_CLEAN)} EGP.` : `الحد الأدنى للطلب: ${money(N.deepMin)} جنيه. تنظيف عميق للمطبخ وإزالة الدهون الصعبة: \u200e+${money(KITCHEN_DEEP_CLEAN)} جنيه.`)},
  {id: 'move', photo: 'gallery-22', name: ['قبل السكن وبعد التشطيب', 'Move-in and move-out'], sub: ['بعد أي تشطيب، أو قبل أن تسكن، أو لفتح بيت المصيف وإغلاقه', 'After building work, before you move in, and to open or close a summer home'], price: both((l) => l ? `From ${Q.moveInOut} EGP per m²` : `من ${Q.moveInOut} جنيه للمتر`),
    list: [['إزالة غبار التشطيب بالشفط ثلاث مرات', 'Building dust removed with three rounds of vacuuming'], ['إزالة بقع الدهان والأسمنت', 'Paint and cement marks removed'], ['إزالة الملصقات وأغلفة الحماية', 'Stickers and protective film removed'], ['تنظيف الشبابيك والزجاج', 'Windows and glass cleaned']],
    head: [['الحالة', 'Condition'], ['للمتر', 'Per m²'], ['أقل طلب', 'Smallest order']], rows: [[['دهان وإصلاحات بسيطة وغبار خفيف', 'Painting, small repairs, light dust'], P(Q.moveInOut), P(N.moveMin)], [['تجديد كامل أو مبنى جديد', 'Full renovation or new building'], P(Q.moveInOutHeavy), P(N.heavyMin)]],
    note: ['لا تشمل الخدمة نقل الأثاث أو رفعه.', 'Moving or lifting furniture is not included.']},
  {id: 'sofas', photo: 'gallery-24', name: ['الكنب والكراسي والمراتب', 'Sofas, chairs and mattresses'], sub: ['تنظيف عميق للأقمشة، ونأتي إليك', 'Deep cleaning of fabric, and we come to you'], price: from(U.armchair),
    list: [['شفط قوي', 'Strong vacuuming'], ['معالجة البقع', 'Stain treatment'], ['تنظيف بالبخار', 'Steam cleaning'], ['إزالة الروائح', 'Smell removal']],
    head: [['القطعة', 'Piece'], ['السعر', 'Price']], rows: [[['كرسي بذراعين أو كرسي صالون', 'Armchair or salon chair'], P(U.armchair)], [['كرسي كنبة فردي', 'Single sofa chair'], P(U.singleSeat)], [['كنبة مقعدين', 'Sofa, 2 seats'], P(U.twoSeater)], [['كنبة 3 مقاعد', 'Sofa, 3 seats'], P(U.threeSeater)], [['كنبة 4 مقاعد', 'Sofa, 4 seats'], P(U.fourSeater)], [['كنبة على شكل حرف L', 'L-shape sofa'], P(U.lShape)], [['ركنة كبيرة متعددة القطع', 'Sectional sofa'], P(U.sectional)], [['مرتبة صغيرة', 'Small mattress'], P(U.smallMattress)], [['مرتبة كبيرة', 'Large mattress'], P(U.largeMattress)]],
    note: both((l) => l ? `Smallest order when booked alone: ${money(UPHOLSTERY_MINIMUM)} EGP.` : `الحد الأدنى إذا حُجزت وحدها: ${money(UPHOLSTERY_MINIMUM)} جنيه.`)},
];

export const pairs = [
  {b: 'kitchen-before', a: 'kitchen-after', t: ['مطبخ بعد الاستخدام', 'A kitchen after a busy day']},
  {b: 'living-before', a: 'living-after', t: ['غرفة معيشة', 'A living room']},
  {b: '6c684ac7-1333-4668-88f2-fef817785c8c', a: 'ChaletMarina7-4', t: ['شاليه بعد التشطيب', 'A chalet after building work']},
  {b: 'bedroom-before', a: 'bedroom-after', t: ['غرفة نوم', 'A bedroom']},
];

export const every = [['فريق مدرّب بزي موحد', 'A trained team in uniform'], ['كل المعدات ومواد التنظيف معنا', 'We bring all equipment and cleaning products'], ['منتجات آمنة للأطفال والحيوانات الأليفة', 'Products that are safe for children and pets'], ['مشرف يراجع العمل قبل أن نغادر', 'A supervisor checks the work before we leave'], ['إذا لم يعجبك شيء نعيد تنظيفه مجاناً', 'If something is not right, we clean it again for free']];
export const how = [[['أرسل لنا على واتساب', 'Send us a WhatsApp'], ['اكتب الخدمة والمنطقة والمساحة.', 'Tell us the service, the area and the size.']], [['نؤكد السعر والموعد', 'We confirm the price and time'], ['تعرف السعر كاملاً قبل أن نأتي.', 'You know the full price before we come.']], [['نأتي ومعنا كل شيء', 'We come with everything'], ['عليك فقط أن تفتح الباب.', 'You only open the door.']]];

// The three main services on the home page. to = the line it opens in the price list
export const main = [
  {to: 'apartments', photo: 'gallery-9', t: ['الشقق الفندقية', 'Service apartments'], x: ['ننظف بين الضيوف، ونرتب الأسرّة، ونغير المفروشات والفوط، ونرسل لك صوراً بعد كل زيارة.', 'We clean between guests, make the beds, change the linen and towels, and send you photos after every visit.']},
  {to: 'deep', photo: 'gallery-26', t: ['التنظيف العميق', 'Deep cleaning'], x: ['خلف الأثاث، وداخل الدواليب، وإزالة الترسبات. البخار ضمن السعر.', 'Behind the furniture, inside the cupboards, limescale removed. Steam is included.']},
  {to: 'move', photo: 'gallery-22', t: ['قبل السكن وبعد التشطيب', 'Move-in and move-out'], x: ['بعد التشطيب، وقبل السكن، ولفتح شاليه الصيف أو إغلاقه.', 'After building work, before you move in, and to open or close a summer home.']},
];

// Clients of BOB Home Care (the same reviews as on the price page; the founder confirmed they are real)
export const clients = [
  {n: ['أحمد م.', 'Ahmed M.'], w: ['مدير عقارات، القاهرة الجديدة', 'Property manager, New Cairo'], q: ['فريق BOB Home Care يدير التنظيف لـ 12 عقاراً لدي منذ 3 سنوات. اتساقهم واهتمامهم بالتفاصيل لا مثيل له. أوصي بهم بشدة!', 'BOB Home Care has been managing cleaning for my 12 properties for 3 years. Their consistency and attention to detail is unmatched. Highly recommended!']},
  {n: ['عمر ف.', 'Omar F.'], w: ['مضيف على Airbnb، مصر الجديدة', 'Airbnb host, Heliopolis'], q: ['كمضيف على Airbnb، سرعة التجهيز بين الضيوف مهمة جداً. تنظيف الشقق من BOB سريع وشامل ودائماً في الموعد. ضيوفي يحبون نظافة المكان!', 'As an Airbnb host, turnover speed is critical. BOB\'s service apartment cleaning is fast, thorough, and always on schedule. My guests love the pristine condition!']},
];

// Real guest reviews. src = language the guest wrote in
export const reviews = [
  {n: ['نوران', 'Norran'], src: 1, q: ['المكان كان نظيفاً تماماً ومريحاً ومجهزاً جيداً', 'The place was spotless, cozy, and really well equipped'], w: ['Airbnb', 'Airbnb']},
  {n: ['إبراهيم', 'Ibrahim'], src: 0, q: ['المكان كان نظيفاً جداً ومنظماً بشكل مثالي', 'The place was very clean and perfectly organised'], w: ['Airbnb، مصر', 'Airbnb, Egypt']},
  {n: ['أحمد', 'Ahmed'], src: 1, q: ['نظيف جداً ومرتب ومطابق للصور تماماً', 'Very clean, organized and exactly like the pictures'], w: ['Airbnb', 'Airbnb']},
  {n: ['نواف', 'Nawaf'], src: 0, q: ['نظيف ومرتب، الشقة نظيفة ومرتبة', 'Clean and tidy, the apartment is clean and tidy'], w: ['Airbnb', 'Airbnb']},
  {n: ['هيثم', 'Haitham'], src: 1, q: ['نظيف ومريح ومجهز جيداً', 'Clean and comfortable, well-equipped'], w: ['Airbnb، الولايات المتحدة', 'Airbnb, USA']},
  {n: ['معتز بالله', 'Moetazbellah'], src: 1, q: ['نظيف بلا أي ملاحظة', 'Impeccably clean'], w: ['تقييم 9.0، مصر', 'Rated 9.0, Egypt']},
];

export const coast = [['مارينا', 'Marina'], ['العلمين الجديدة', 'New Alamein'], ['مراسي', 'Marassi'], ['سيدي عبد الرحمن', 'Sidi Abdel Rahman'], ['هاسيندا', 'Hacienda'], ['تلال', 'Telal'], ['فوكا باي', 'Fouka Bay'], ['ألماظة باي', 'Almaza Bay'], ['ماونتن فيو', 'Mountain View']];
export const hours = ['كل يوم من 9 صباحاً إلى 6 مساءً', 'Every day, 9 AM to 6 PM'];
export const late = both((l) => l ? `Later by agreement, for ${LATE_EXTRA}% extra.` : `بعد السادسة بالاتفاق، بزيادة ${LATE_EXTRA}%.`);
export const today = ['خدمة في نفس اليوم إذا كان هناك فريق متاح، بزيادة 25%.', 'Same-day service if a team is free, for 25% extra.'];

const ul = (l, xs) => `<ul class="dots">${xs.map((x) => `<li>${x[l]}</li>`).join('')}</ul>`;
const aptList = (l) => ul(l, A.map((a, i) => [`${beds[i][0]}: ${P(a.price)[0]} (الغسيل ${money(a.laundry)})`, `${beds[i][1]}: ${P(a.price)[1]} (laundry ${money(a.laundry)})`]));
export const faq = [
  {q: ['كم تكلفة تنظيف منزل؟', 'How much does it cost to clean a home?'], a: (l) => `<p>${['السعر حسب الخدمة والمساحة:', 'The price depends on the service and the size:'][l]}</p>${ul(l, [[`الشقق الفندقية بين الضيوف: من ${P(N.low)[0]} إلى ${P(N.high)[0]}`, `Service apartments between guests: ${P(N.low)[1]} to ${P(N.high)[1]}`], [`التنظيف العميق: ${Q.deepCleaning} جنيه للمتر، والحد الأدنى ${P(N.deepMin)[0]}`, `Deep cleaning: ${Q.deepCleaning} EGP per m², smallest order ${P(N.deepMin)[1]}`], [`الانتقال أو بعد التشطيب: من ${Q.moveInOut} إلى ${Q.moveInOutHeavy} جنيه للمتر`, `Move-in, move-out or after building work: ${Q.moveInOut} to ${Q.moveInOutHeavy} EGP per m²`], [`الكنب والكراسي والمراتب: من ${money(U.armchair)} إلى ${P(U.sectional)[0]} للقطعة`, `Sofas, chairs and mattresses: ${money(U.armchair)} to ${P(U.sectional)[1]} each`]])}<p>${['السعر يشمل الفريق والمعدات ومواد التنظيف. الأسعار واحدة في القاهرة الجديدة والساحل.', 'The price includes the team, the equipment and the cleaning products. Prices are the same in New Cairo and on the North Coast.'][l]}</p>`},
  {q: ['ماذا يشمل تنظيف شقق Airbnb، وكم سعره؟', 'What is included in Airbnb cleaning, and what does it cost?'], a: (l) => `<p>${['ننظف الشقة كلها بين ضيف وضيف، ونرتب الأسرّة، ونغير المفروشات والفوط، ونرسل لك صوراً قبل التنظيف وبعده، وتقريراً إذا وجدنا شيئاً مكسوراً أو ناقصاً.', 'We clean the whole apartment between guests, make the beds, change the linen and towels, and send you photos before and after, with a report if anything is broken or missing.'][l]}</p>${aptList(l)}`},
  {q: ['هل تؤجرون المفروشات والفوط؟', 'Do you rent out linen and towels?'], a: (l) => `<p>${[`نعم. من ${P(A[0].rental)[0]} لكل تغيير، ويضاف السعر إلى الغسيل. التأمين ${P(LINEN_DEPOSIT)[0]} مرة واحدة لكل سنة تعاقد، ونرده لك بعد خصم تكلفة القطع المفقودة أو التلف غير العادي إن وجدت.`, `Yes. From ${P(A[0].rental)[1]} for each change, added to the laundry. The deposit is ${P(LINEN_DEPOSIT)[1]}, paid once for each contract year. We return it after taking the cost of any lost pieces or damage beyond normal use.`][l]}</p>`},
  {q: ['هل تحضرون المعدات ومواد التنظيف؟', 'Do you bring the equipment and cleaning products?'], a: (l) => `<p>${['نعم، كلها معنا وضمن السعر: مكانس كهربائية، وأجهزة بخار، ومعدات تنظيف الأقمشة، وأدوات الزجاج، ومواد التنظيف المناسبة لكل سطح.', 'Yes, all of it, and it is in the price: vacuum cleaners, steam machines, fabric cleaning equipment, glass tools, and the right product for each surface.'][l]}</p>`},
  {q: ['ما المناطق التي تخدمونها؟', 'Which areas do you cover?'], a: (l) => `<p>${[`القاهرة الجديدة والساحل الشمالي: ${coast.map((c) => c[0]).join('، ')}. إذا كانت قريتك غير مذكورة، اسألنا.`, `New Cairo and the North Coast: ${coast.map((c) => c[1]).join(', ')}. If your village is not on the list, ask us.`][l]}</p>`},
  {q: ['ما مواعيد العمل؟ وهل تأتون في نفس اليوم؟', 'What are your working hours? Can you come today?'], a: (l) => `<p>${hours[l]}${l ? '. ' : '. '}${late[l]} ${today[l]}</p>`},
  {q: ['كيف أحجز؟', 'How do I book?'], a: (l) => `<ol class="nums">${how.map((h) => `<li><strong>${h[0][l]}.</strong> ${h[1][l]}</li>`).join('')}</ol><p>${['واتساب أو اتصال:', 'WhatsApp or call:'][l]} <a href="https://wa.me/201273518887" dir="ltr">+20 127 351 8887</a></p>`},
  {q: ['ماذا لو لم تعجبني النتيجة؟', 'What if I am not happy with the result?'], a: (l) => `<p>${['أخبرنا، ونعيد تنظيف ما لم يعجبك مجاناً.', 'Tell us, and we clean what you did not like again, for free.'][l]}</p>`},
  {q: ['كيف أدفع؟', 'How do I pay?'], a: (l) => `<p>${['نقداً، أو بالبطاقة، أو بتحويل بنكي.', 'Cash, card or bank transfer.'][l]}</p>`},
  {q: ['هل يجب أن أدفع بقشيشاً؟', 'Should I tip?'], a: (l) => `<p>${['البقشيش اختياري وليس مطلوباً. من يحب أن يشكر الفريق يعطي عادة من 10% إلى 15% من سعر الخدمة.', 'Tipping is up to you and never expected. People who want to thank the team usually give 10% to 15% of the price.'][l]}</p>`},
  {q: ['ما هي خطوات تنظيف الغرف السبع؟', 'What are the seven steps of housekeeping?'], a: (l) => `<ol class="nums">${[['الترتيب وجمع القمامة', 'Tidy up and take out the rubbish'], ['إزالة الغبار من الأعلى إلى الأسفل', 'Dust from top to bottom'], ['شفط السجاد والأرضيات والزوايا', 'Vacuum carpets, floors and corners'], ['مسح الأرضيات بمنتج مناسب لنوعها', 'Mop the floors with a product that suits them'], ['تنظيف الحمام وتعقيمه', 'Clean and disinfect the bathroom'], ['تنظيف المطبخ وأجهزته', 'Clean the kitchen and its appliances'], ['مراجعة أخيرة قبل المغادرة', 'Check everything once more before leaving']].map((x) => `<li>${x[l]}</li>`).join('')}</ol>`},
];

export const sahel = {
  cards: [
    {t: ['قبل الموسم وبعده', 'Before and after the season'], x: ['نفتح الشاليه قبل أن تصل، ونغلقه عندما ينتهي الصيف. نزيل الرمال والأتربة، وننظف الشرفات والزجاج والأجهزة، ونغطي الأثاث.', 'We open the chalet before you arrive and close it when summer ends. We clear the sand and dust, clean the balconies, glass and appliances, and cover the furniture.'], p: both((l) => l ? `${Q.moveInOut} to ${Q.moveInOutHeavy} EGP per m²` : `من ${Q.moveInOut} إلى ${Q.moveInOutHeavy} جنيه للمتر`)},
    {t: ['بين الضيوف', 'Between guests'], x: ['تنظيف كامل، وتغيير المفروشات والفوط، وصور بعد كل زيارة، لتستقبل الضيف التالي في نفس اليوم.', 'A full clean, fresh linen and towels, and photos after every visit, so the next guest can arrive the same day.'], p: both((l) => l ? `${money(N.low)} to ${money(N.high)} EGP` : `من ${money(N.low)} إلى ${money(N.high)} جنيه`)},
    {t: ['تنظيف عميق', 'Deep cleaning'], x: ['للشاليه الذي ظل مغلقاً شهوراً: خلف الأثاث وتحته، وداخل الدواليب، وإزالة الترسبات. البخار ضمن السعر.', 'For a chalet that was closed for months: behind and under furniture, inside cupboards, limescale removed. Steam is included.'], p: both((l) => l ? `${Q.deepCleaning} EGP per m², from ${money(N.deepMin)} EGP` : `${Q.deepCleaning} جنيه للمتر، من ${money(N.deepMin)} جنيه`)},
    {t: ['تأجير المفروشات والفوط', 'Linen rental'], x: ['ملايات وأغطية ألحفة وفوط نظيفة لكل ضيف. لا تشتري شيئاً ولا تخزن شيئاً في الشاليه.', 'Clean sheets, duvet covers and towels for every guest. Nothing to buy and nothing to store in the chalet.'], p: both((l) => l ? `From ${money(A[0].rental)} EGP for each change` : `من ${money(A[0].rental)} جنيه لكل تغيير`)},
  ],
};
