// Words of the main pages. [Arabic, English]. Prices are never typed here: they come from the price file.
// Each page has one job, and nothing is said twice: home = who we are, prices = pricing.bobhomecare.com, coast = what is different there, questions = answers.
import {APARTMENTS as A, PER_SQM as Q, UPHOLSTERY as U, UPHOLSTERY_MINIMUM, LINEN_DEPOSIT, LATE_EXTRA, minimumFor, money} from '../../Homecare-Pricing-Page/lib/pricing.ts';
const P = (n) => [`${money(n)} جنيه`, `${money(n)} EGP`];
const from = (n) => [`من ${money(n)} جنيه`, `From ${money(n)} EGP`];
export const N = {deepMin: minimumFor('deepCleaning'), low: A[0].price, high: A[A.length - 1].price};

const stay = (x) => x.replaceAll(' ', '\u00a0');   // a sum or a price never breaks over two lines
const both = (f) => [f(0), f(1)];
// The order is the same as the tabs of the price list: the link opens tab number 0, 1, 2 ...
export const services = [
  {id: 'apartments', name: ['الشقق الفندقية', 'Service apartments'], by: ['حسب عدد الغرف', 'By number of bedrooms'], price: from(A[0].price),
    list: [['تنظيف كامل للغرف والمطبخ والحمامات', 'Full cleaning of every room, kitchen and bathroom'], ['ترتيب الأسرّة وتغيير المفروشات وأغطية الألحفة والفوط ودواسات الحمام', 'Beds made, and linen, duvet covers, towels and bath mats changed'], ['صور قبل التنظيف وبعده', 'Photos before and after'], ['تقرير إذا وجدنا شيئاً مكسوراً أو ناقصاً', 'A report if anything is broken or missing']]},
  {id: 'linen', name: ['تأجير المفروشات والفوط', 'Linen rental'], by: ['لكل تغيير', 'For each change'], price: from(A[0].rental),
    list: [['ملايات وأغطية ألحفة وأكياس مخدات', 'Sheets, duvet covers and pillowcases'], ['فوط ودواسات حمام', 'Towels and bath mats'], ['الاستهلاك العادي والبقع والتمزق ضمن السعر', 'Normal wear, stains and tears are covered'], ['لا تشتري ملايات ولا فوطاً، ولا تخزنها', 'No sheets or towels to buy or store']]},
  {id: 'deep', name: ['التنظيف العميق', 'Deep cleaning'], by: ['حسب المساحة', 'By size'], price: both((l) => l ? `${Q.deepCleaning} EGP per m²` : `${Q.deepCleaning} جنيه للمتر`),
    list: [['خلف الأثاث وتحته', 'Behind and under the furniture'], ['داخل الدواليب والأدراج', 'Inside cupboards and drawers'], ['إزالة الترسبات من الحنفيات والأحواض والدش', 'Limescale removed from taps, sinks and showers'], ['التنظيف بالبخار، وهو ضمن السعر دائماً', 'Steam cleaning, always included']]},
  {id: 'move', name: ['قبل السكن وبعد التشطيب', 'Move-in and move-out'], by: ['حسب المساحة وحالة المكان', 'By size and condition'], price: both((l) => l ? `From ${Q.moveInOut} EGP per m²` : `من ${Q.moveInOut} جنيه للمتر`),
    list: [['إزالة غبار التشطيب بالشفط ثلاث مرات', 'Building dust removed with three rounds of vacuuming'], ['إزالة بقع الدهان والأسمنت', 'Paint and cement marks removed'], ['إزالة الملصقات وأغلفة الحماية', 'Stickers and protective film removed'], ['تنظيف الشبابيك والزجاج', 'Windows and glass cleaned']]},
  {id: 'sofas', name: ['الكنب والكراسي والمراتب', 'Sofas, chairs and mattresses'], by: ['بالقطعة، ونأتي إليك', 'By piece, and we come to you'], price: from(U.armchair),
    list: [['شفط قوي', 'Strong vacuuming'], ['معالجة البقع', 'Stain treatment'], ['تنظيف بالبخار', 'Steam cleaning'], ['إزالة الروائح', 'Smell removal']]},
];

// Before and after slider. Pictures: images/ba/<f>-before.webp and <f>-after.webp, cut so both show the same spot
export const pairs = [
  {f: 'living', t: ['غرفة المعيشة', 'The living room']},
  {f: 'kitchen', t: ['المطبخ', 'The kitchen']},
  {f: 'chalet', t: ['بعد التشطيب', 'After building work']},
  {f: 'bedroom', t: ['غرفة النوم', 'The bedroom']},
];

export const every = [['فريق مدرّب بزي موحد', 'A trained team in uniform'], ['كل المعدات ومواد التنظيف معنا', 'We bring all equipment and cleaning products'], ['منتجات آمنة للأطفال والحيوانات الأليفة', 'Products that are safe for children and pets'], ['مشرف يراجع العمل قبل أن نغادر', 'A supervisor checks the work before we leave'], ['إذا لم يعجبك شيء نعيد تنظيفه مجاناً', 'If something is not right, we clean it again for free']];
// What each machine does for the client
export const machines = [[['الكنب والمراتب', 'Sofas and mattresses'], ['نشطف القماش ونسحب الأوساخ منه', 'We rinse the fabric and pull the dirt out']], [['دهون المطبخ', 'Kitchen grease'], ['بخار ساخن يفكها', 'Hot steam loosens it']], [['الأرضيات', 'Floors'], ['تُغسل ويُسحب الماء المتسخ', 'Washed, and the dirty water taken away']], [['الحمامات والزجاج', 'Bathrooms and glass'], ['مواد Diversey، الشركة التي تورّد للفنادق', 'From Diversey, which supplies hotels']]];
export const how = [[['أرسل لنا على واتساب', 'Send us a WhatsApp'], ['اكتب الخدمة والمنطقة والمساحة.', 'Tell us the service, the area and the size.']], [['نؤكد السعر والموعد', 'We confirm the price and time'], ['تعرف السعر كاملاً قبل أن نأتي. إذا حجزت زيارة واحدة، تدفع قبلها.', 'You know the full price before we come. If you book one visit, you pay before it.']], [['نأتي ومعنا كل شيء', 'We come with everything'], ['عليك فقط أن تفتح الباب.', 'You only open the door.']]];

// What we do: the three situations people call us for. to = the service it opens in the list below
export const main = [
  {to: 'apartments', photo: 'gallery-9', t: ['يغادر ضيف ويصل آخر في نفس اليوم', 'One guest leaves, the next arrives the same day'], x: ['نأتي بين الاثنين، وتصلك الصور والشقة جاهزة.', 'We come in between, and you get photos when it is ready.']},
  {to: 'deep', photo: 'gallery-26', t: ['المكان ظل مغلقاً شهوراً', 'The place was closed for months'], x: ['نعيده كما كان، حتى الأماكن التي لا يراها أحد.', 'We bring it back, down to the corners nobody sees.']},
  {to: 'move', photo: 'gallery-22', t: ['انتهى التشطيب واقترب يوم الانتقال', 'The builders left and moving day is close'], x: ['نزيل آثار العمل، وتدخل مكاناً جاهزاً للسكن.', 'We clear what they left, and you walk into a place ready to live in.']},
];

export const coast = [['مارينا', 'Marina'], ['العلمين الجديدة', 'New Alamein'], ['مراسي', 'Marassi'], ['سيدي عبد الرحمن', 'Sidi Abdel Rahman'], ['هاسيندا', 'Hacienda'], ['تلال', 'Telal'], ['فوكا باي', 'Fouka Bay'], ['ألماظة باي', 'Almaza Bay'], ['ماونتن فيو', 'Mountain View']];
export const hours = ['كل يوم من 9 صباحاً إلى 6 مساءً', 'Every day, 9 AM to 6 PM'];
export const late = both((l) => l ? `Later by agreement, for ${LATE_EXTRA}% extra.` : `بعد السادسة بالاتفاق، بزيادة ${LATE_EXTRA}%.`);

const ul = (l, xs) => `<ul class="dots">${xs.map((x) => `<li>${x[l]}</li>`).join('')}</ul>`;
const p = (l, x) => `<p>${x[l]}</p>`;
const link = (l, href, t) => `<a href="${href}">${t[l]}</a>`;
const PRICES = (l) => link(l, `https://pricing.bobhomecare.com/?lang=${l ? 'en' : 'ar'}`, ['احسب سعر مكانك', 'Work out your price']);
export const faq = [
  {q: ['كم تكلفة التنظيف؟', 'How much does cleaning cost?'], a: (l) => ul(l, [[`الشقق الفندقية بين الضيوف: من ${P(N.low)[0]} إلى ${P(N.high)[0]}`, `Service apartments between guests: ${P(N.low)[1]} to ${P(N.high)[1]}`], [`غسيل المفروشات يضاف إلى سعر التنظيف: من ${money(A[0].laundry)} إلى ${P(A[A.length - 1].laundry)[0]} حسب عدد الغرف`, `Linen laundry is added to the cleaning price: ${money(A[0].laundry)} to ${P(A[A.length - 1].laundry)[1]}, by number of bedrooms`], [`التنظيف العميق: ${Q.deepCleaning} جنيه للمتر، والحد الأدنى ${P(N.deepMin)[0]}`, `Deep cleaning: ${Q.deepCleaning} EGP per m², smallest order ${P(N.deepMin)[1]}`], [`قبل السكن أو بعد التشطيب: من ${Q.moveInOut} إلى ${Q.moveInOutHeavy} جنيه للمتر`, `Move-in, move-out or after building work: ${Q.moveInOut} to ${Q.moveInOutHeavy} EGP per m²`], [`الكنب والكراسي والمراتب: من ${money(U.armchair)} إلى ${P(U.sectional)[0]} للقطعة، وأقل طلب ${stay(P(UPHOLSTERY_MINIMUM)[0])} إذا حجزتها وحدها`, `Sofas, chairs and mattresses: ${money(U.armchair)} to ${P(U.sectional)[1]} each, smallest order ${stay(P(UPHOLSTERY_MINIMUM)[1])} when you book them alone`]]) + `<p>${PRICES(l)}</p>`},
  {q: ['هل تحضرون المعدات ومواد التنظيف؟', 'Do you bring the equipment and cleaning products?'], a: (l) => p(l, ['نعم، كلها معنا وضمن السعر: مكانس كهربائية، وأجهزة بخار، ومعدات تنظيف الأقمشة، وأدوات الزجاج، ومواد التنظيف المناسبة لكل سطح.', 'Yes, all of it, and it is in the price: vacuum cleaners, steam machines, fabric cleaning equipment, glass tools, and the right product for each surface.'])},
  {q: ['هل المنتجات آمنة للأطفال والحيوانات الأليفة؟', 'Are the products safe for children and pets?'], a: (l) => p(l, ['نعم. وأخبرنا قبل الزيارة إذا كان في البيت رضيع أو حيوان أليف أو شخص عنده حساسية، لنختار المنتج المناسب.', 'Yes. Tell us before the visit if there is a baby, a pet or someone with allergies, so we choose the right product.'])},
  {q: ['هل يجب أن أكون موجوداً أثناء التنظيف؟', 'Do I need to be there during the cleaning?'], a: (l) => p(l, ['لا. كثير من العملاء يفتحون لنا الباب ثم يكملون يومهم.', 'No. Many clients give us access and get on with their day.'])},
  {q: ['قبل كم يوم أحجز؟ وهل تأتون في نفس اليوم؟', 'How early should I book? Can you come today?'], a: (l) => p(l, ['يومان أو ثلاثة أيام أفضل. ونأتي في نفس اليوم إذا كان هناك فريق متاح، بزيادة 25%.', 'Two or three days before is best. We can come the same day if a team is free, for 25% extra.'])},
  {q: ['هل يمكنني إلغاء الزيارة؟', 'Can I cancel a visit?'], a: (l) => p(l, ['الإلغاء مجاني حتى 6 مساءً في اليوم السابق. بعد ذلك تدفع نصف سعر الزيارة.', 'Cancelling is free until 6 PM the day before. After that, you pay half the price of the visit.'])},
  {q: ['ماذا لو كان الضيف ما زال في الشقة؟', 'What if my guest is still in the apartment?'], a: (l) => p(l, ['ننتظر 30 دقيقة، ثم تُلغى الزيارة وتدفع سعر التنظيف كاملاً بدون الغسيل.', 'We wait 30 minutes. Then the visit is cancelled and you pay the full cleaning price, without the laundry.'])},
  {q: ['ما مواعيد العمل؟', 'What are your working hours?'], a: (l) => `<p>${hours[l]}. ${late[l]}</p>`},
  {q: ['ما المناطق التي تخدمونها؟', 'Which areas do you cover?'], a: (l) => `<p>${['القاهرة الجديدة والساحل الشمالي، بنفس الأسعار.', 'New Cairo and the North Coast, at the same prices.'][l]} ${link(l, l ? '/en/sahel-cleaning.html' : '/sahel-cleaning.html', ['القرى التي نصل إليها', 'The villages we reach'])}</p>`},
  {q: ['كيف يعمل تأجير المفروشات؟', 'How does linen rental work?'], a: (l) => p(l, [`نحضر مفروشات وفوطاً نظيفة لكل ضيف، ونأخذ المستعملة ونغسلها. سعر الإيجار يضاف إلى سعر الغسيل. مثال لغرفة نوم واحدة: ${stay(`${money(A[0].laundry)} + ${money(A[0].rental)} = ${P(A[0].laundry + A[0].rental)[0]}`)} لكل تغيير.`, `We bring clean linen and towels for each guest, and take the used ones to wash. The rental price is added to the laundry price. For one bedroom, for example: ${stay(`${money(A[0].laundry)} + ${money(A[0].rental)} = ${P(A[0].laundry + A[0].rental)[1]}`)} for each change.`]) + p(l, [`تدفع تأميناً ${P(LINEN_DEPOSIT)[0]} مرة واحدة لكل سنة تعاقد، ونرده لك بعد خصم تكلفة القطع المفقودة أو التلف غير العادي إن وجدت. إذا خصمنا منه شيئاً خلال السنة، تكمله إلى ${stay(P(LINEN_DEPOSIT)[0])} من جديد.`, `You pay a deposit of ${P(LINEN_DEPOSIT)[1]} once for each contract year, and we return it after taking the cost of any lost pieces or damage beyond normal use. If we take something from it during the year, you top it up to ${stay(P(LINEN_DEPOSIT)[1])} again.`])},
  {q: ['ماذا لو لم تعجبني النتيجة؟', 'What if I am not happy with the result?'], a: (l) => p(l, ['أخبرنا، ونعيد تنظيف ما لم يعجبك مجاناً.', 'Tell us, and we clean what you did not like again, for free.'])},
  {q: ['كيف أدفع؟', 'How do I pay?'], a: (l) => p(l, ['عن طريق InstaPay، أو بتحويل بنكي، أو نقداً. إذا حجزت زيارة واحدة، تدفع قبل الزيارة. وإذا كان بيننا عقد، تصلك فاتورة كل 15 يوماً، وتدفعها خلال 15 يوماً.', 'By InstaPay, bank transfer or cash. If you book one visit, you pay before it. If you have a contract with us, you get an invoice every 15 days and pay it within 15 days.'])},
  {q: ['هل يجب أن أدفع بقشيشاً؟', 'Should I tip?'], a: (l) => p(l, ['البقشيش اختياري وليس مطلوباً. من يحب أن يشكر الفريق يعطي عادة من 10% إلى 15% من سعر الخدمة.', 'Tipping is up to you and never expected. People who want to thank the team usually give 10% to 15% of the price.'])},
];

// North Coast page: only what is different there
export const season = [
  {photo: 'ChaletMarina7-12', t: ['قبل الصيف', 'Before summer'], x: ['نفتح الشاليه قبل أن تصل: نزيل الرمال والأتربة، وننظف الشرفات والزجاج والأجهزة.', 'We open the chalet before you arrive: sand and dust cleared, balconies, glass and appliances cleaned.']},
  {photo: 'Stella-30', t: ['خلال الموسم', 'During the season'], x: ['ضيف يغادر ظهراً وآخر يصل مساءً. نجهز الشاليه بينهما، ونحضر المفروشات والفوط إذا أردت.', 'One guest leaves at noon, another arrives in the evening. We get the chalet ready in between, and bring linen and towels if you want.']},
  {photo: 'ChaletMarina7-4', t: ['بعد الصيف', 'After summer'], x: ['نغلق الشاليه للشتاء: تنظيف كامل، وثلاجة فارغة ومفتوحة، وأثاث مغطى.', 'We close the chalet for winter: a full clean, the fridge empty and open, the furniture covered.']},
];

// The changing words of the headline. They pass once, and the last one stays
export const ready = [['ليوم الانتقال', 'moving day'], ['لموسم الصيف', 'the summer'], ['للضيف القادم', 'the next guest']];
