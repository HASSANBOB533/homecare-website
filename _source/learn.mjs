// "How we clean": the public part of our training manual (_Staging/2026-12-16_bob-home-care-warehouse/sop_build, version 5).
// No product names, codes or suppliers here. The room checklists are not approved yet, so they are not here either.
export const steps = [
  [['الهواء والصور', 'Air and photos'], ['نفتح الشباك، ونصور المكان قبل أن نلمس شيئاً.', 'We open a window and take photos before we touch anything.']],
  [['جمع المستعمل', 'Clear'], ['المفروشات والفوط المستعملة، والقمامة، وما نسيه الضيف.', 'Used linen and towels, rubbish, and anything the guest forgot.']],
  [['الغبار', 'Dust'], ['من الأعلى إلى الأسفل، والجاف قبل الرطب.', 'From top to bottom, dry work before wet work.']],
  [['المطبخ والحمام', 'Kitchen and bathroom'], ['نضع المنتج، ونتركه يعمل، ثم نمسح ونجفف.', 'We put the product on, let it work, then wipe and dry.']],
  [['السرير', 'The bed'], ['مفروشات نظيفة ومشدودة، ثم بكرة الوبر.', 'Fresh, tight linen, then the lint roller.']],
  [['الأرضية', 'The floor'], ['من أبعد زاوية إلى الباب.', 'From the far corner to the door.']],
  [['المراجعة', 'The last look'], ['ننظر بعين الضيف، ونصور، ثم رشة أو رشتان من المعطر.', 'We look with a guest\'s eyes, take photos, then one or two sprays of scent.']],
];

export const clips = [
  {f: 'shower', t: ['الدش', 'The shower'], x: ['الحنفية والأرفف والجدران باليد، ثم نجففها.', 'Taps, shelves and walls by hand, then dried.']},
  {f: 'mirror', t: ['المرآة', 'The mirror'], x: ['من الأعلى إلى الأسفل، ثم نجفف حتى لا تبقى خطوط.', 'From top to bottom, then dried so no lines stay.']},
  {f: 'hob', t: ['البوتاجاز', 'The hob'], x: ['البخار يفك الدهون. البوتاجاز مغلق وبارد.', 'Steam loosens the grease. The hob is off and cold.']},
  {f: 'roller', t: ['بكرة الوبر', 'The lint roller'], x: ['تلتقط ما لا تراه العين على السرير.', 'It picks up what the eye misses on the bed.']},
  {f: 'bed', t: ['السرير', 'The bed'], x: ['شخصان، واحد على كل جانب، والوسائد آخر خطوة.', 'Two people, one on each side. Cushions come last.']},
  {f: 'floor', t: ['الأرضية', 'The floor'], x: ['نرفع السجادة ونشفط تحتها، ثم نمسح.', 'We lift the rug and vacuum under it, then mop.']},
];

export const waits = {
  head: [['المكان', 'Where'], ['ماذا نستخدم', 'What we use'], ['ننتظر', 'We wait']],
  rows: [
    [['الحوض والحنفيات ومقابض الأبواب', 'Sink, taps and door handles'], ['مطهر على الفوطة، ثم فوطة مبلولة نظيفة', 'Disinfectant on the cloth, then a clean damp cloth'], ['5 دقائق', '5 minutes']],
    [['داخل المرحاض', 'Inside the toilet'], ['منظف المرحاض، ولا يخرج من القاعدة', 'Toilet cleaner, and it never leaves the bowl'], ['5 دقائق', '5 minutes']],
    [['داخل الثلاجة والميكروويف', 'Inside the fridge and microwave'], ['منظف آمن مع الطعام، ثم شطف وتجفيف', 'A food-safe cleaner, then rinse and dry'], ['5 دقائق', '5 minutes']],
    [['ترسبات الدش والحنفيات', 'Limescale on showers and taps'], ['ملعقتان كبيرتان من ملح الليمون في نصف لتر ماء دافئ', '2 tablespoons of citric acid in half a litre of warm water'], ['5 دقائق', '5 minutes']],
    [['العفن الأسود على السيليكون', 'Black mould on silicone'], ['ماء أكسجين 3%، ثم فرشاة ناعمة وشطف', '3% hydrogen peroxide, then a soft brush and a rinse'], ['10 إلى 15 دقيقة', '10 to 15 minutes']],
    [['بقع الكنب والمراتب', 'Stains on sofas and mattresses'], ['منظف أقمشة وفرشاة ناعمة', 'Fabric cleaner and a soft brush'], ['5 إلى 10 دقائق', '5 to 10 minutes']],
    [['غلاية الماء', 'The kettle'], ['ملعقة كبيرة من ملح الليمون في غلاية ممتلئة، نغليها، ثم نشطفها ونغلي ماء نظيفاً مرة', '1 tablespoon of citric acid in a full kettle, boil it, then rinse and boil clean water once'], ['15 دقيقة', '15 minutes']],
  ],
};

export const always = [
  ['لون فوطة للمرحاض، ولون لباقي الحمام، ولون للمطبخ، ولون للغرف', 'One cloth colour for the toilet, one for the rest of the bathroom, one for the kitchen, one for the rooms'],
  ['نطوي الفوطة أربع طيات، فنحصل على ثمانية وجوه نظيفة', 'Fold the cloth in four, and it gives eight clean faces'],
  ['نكتب على كل زجاجة اسمها', 'Every bottle carries its name'],
  ['نجرب المنتج أولاً على مكان مخفي', 'Test a product first on a hidden spot'],
  ['نجفف الزوايا والسيليكون بعد كل ضيف، حتى لا يعود العفن', 'Dry the corners and the silicone after every guest, so mould does not come back'],
];
export const never = [
  ['خلط منتجين معاً. بعض الخلطات تنتج غازاً ساماً', 'Mix two products. Some mixes make a toxic gas'],
  ['ملح الليمون أو الخل على الرخام', 'Put citric acid or vinegar on marble'],
  ['منظف في زجاجة ماء', 'Keep a cleaner in a water bottle'],
  ['الرش على مفاتيح النور والأجهزة. نرش على الفوطة', 'Spray on light switches or appliances. We spray the cloth'],
  ['بخار أو ماء واقف على أرضيات الخشب المصنع', 'Use steam or leave standing water on laminate floors'],
  ['تنظيف الفرن أو البوتاجاز وهو ساخن', 'Clean an oven or a hob while it is hot'],
];

export const quiz = [
  {q: ['بقع بيضاء على زجاج الدش. ماذا تستخدم؟', 'White marks on the shower glass. What do you use?'], a: ['ملح ليمون مذاب في ماء دافئ. اتركه 5 دقائق، ثم امسح بإسفنجة ناعمة واشطف وجفف. وليس على الرخام أبداً.', 'Citric acid in warm water. Leave it 5 minutes, wipe with a soft sponge, rinse and dry. Never on marble.']},
  {q: ['هل يكفي منظف الزجاج لمقبض الباب؟', 'Is glass cleaner enough for a door handle?'], a: ['لا. منظف الزجاج يلمّع ولا يقتل الجراثيم. المقابض تحتاج مطهراً على الفوطة، ويبقى المقبض مبلولاً 5 دقائق.', 'No. Glass cleaner shines but does not kill germs. Handles need a disinfectant on the cloth, and they stay wet for 5 minutes.']},
  {q: ['نظفت السيليكون مرتين وما زال أسود. ماذا تفعل؟', 'You cleaned the silicone twice and it is still black. What now?'], a: ['توقف. العفن داخل السيليكون نفسه، والحل أن يُغيّر.', 'Stop. The mould is inside the silicone itself, and it has to be replaced.']},
  {q: ['في الغرفة رائحة سيئة. هل ترش المعطر؟', 'The room smells bad. Do you spray scent?'], a: ['ليس الآن. ابحث عن المصدر ونظفه وأزل الرائحة. وعندما يجف المكان، رشة أو رشتان.', 'Not yet. Find the source, clean it and remove the smell. Once the place is dry, one or two sprays.']},
  {q: ['وجدت زجاجة بلا اسم. ماذا تفعل؟', 'You find a bottle with no name on it. What do you do?'], a: ['لا تستخدمها ولا تشمها. اسأل المشرف.', 'Do not use it and do not smell it. Ask the supervisor.']},
];
