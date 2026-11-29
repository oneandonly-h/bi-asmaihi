/**
 * بأسمائه — بيانات الأسماء الحسنى
 *
 * المصدر الأساسي للأسماء ومعانيها الموجزة:
 * تقويم أم القرى — "أسماء الله الحسنى الـ٩٩ كاملة مع معانيها"
 * https://ummalquracalendar.org/arabic/أسماء-الله-الحسنى/
 *
 * (القائمة المشهورة برواية الترمذي؛ أصل الحديث متفق عليه دون سرد الأسماء،
 * وقد تكلم بعض أهل العلم في ثبوت هذا السرد بعينه — انظر صفحة "عن المصادر").
 *
 * الأدلة القرآنية/الحديثية لعدد من الأسماء مأخوذة من:
 * إسلام ويب — "معجم أسماء الله الحسنى (1)"
 * https://www.islamweb.net/ar/article/138324/
 *
 * المعاني هنا صياغة موجزة بأسلوب الموقع نفسه استنادًا إلى هذين المصدرين،
 * وليست توليدًا من الذكاء الاصطناعي؛ كل اسم يحيل إلى مصدره الأصلي ليتحقق القارئ بنفسه.
 */

const SOURCES = {
  uqc: {
    label: "تقويم أم القرى",
    url: "https://ummalquracalendar.org/arabic/%D8%A3%D8%B3%D9%85%D8%A7%D8%A1-%D8%A7%D9%84%D9%84%D9%87-%D8%A7%D9%84%D8%AD%D8%B3%D9%86%D9%89/"
  },
  iw: {
    label: "إسلام ويب — معجم أسماء الله الحسنى",
    url: "https://www.islamweb.net/ar/article/138324/"
  }
};

const NAMES = [
  { id: 1, name: "الرَّحْمَن", meaning: "صاحب الرحمة العامة التي شملت كل مخلوق", sources: ["uqc"] },
  { id: 2, name: "الرَّحِيم", meaning: "يخصّ عباده المؤمنين برحمة تتجدّد لهم", sources: ["uqc"] },
  { id: 3, name: "الْمَلِك", meaning: "المالك المتفرّد بالملك، المتصرّف فيه كيف يشاء", sources: ["uqc"] },
  { id: 4, name: "الْقُدُّوس", meaning: "المنزّه عن كل نقص أو عيب يُتصوَّر", sources: ["uqc"] },
  { id: 5, name: "السَّلَام", meaning: "السالم من كل نقص، يمنح عباده الأمن والسلامة", sources: ["uqc"] },
  { id: 6, name: "الْمُؤْمِن", meaning: "يصدّق وعده لأنبيائه، ويؤمّن عباده من الظلم", sources: ["uqc"] },
  { id: 7, name: "الْمُهَيْمِن", meaning: "الرقيب المطّلع على خلقه، الحافظ لشؤونهم", sources: ["uqc"] },
  { id: 8, name: "الْعَزِيز", meaning: "القوي الغالب الذي لا يعلوه أحد", sources: ["uqc"] },
  { id: 9, name: "الْجَبَّار", meaning: "القاهر فوق خلقه، الجابر لضعف الضعيف", sources: ["uqc", "iw"], evidence: "سورة الحشر، آية 23", evidenceSource: "iw" },
  { id: 10, name: "الْمُتَكَبِّر", meaning: "المتعالي عن مشابهة خلقه وعن كل نقص", sources: ["uqc"] },
  { id: 11, name: "الْخَالِق", meaning: "الذي أوجد كل شيء من العدم بقدرته", sources: ["uqc", "iw"], evidence: "سورة الحشر، آية 24", evidenceSource: "iw" },
  { id: 12, name: "الْبَارِئ", meaning: "الذي أنشأ الخلق مبتدَعًا بلا مثال سبقه", sources: ["uqc", "iw"], evidence: "سورة الحشر، آية 24", evidenceSource: "iw" },
  { id: 13, name: "الْمُصَوِّر", meaning: "الذي يمنح كل مخلوق شكله وهيئته الخاصة", sources: ["uqc"] },
  { id: 14, name: "الْغَفَّار", meaning: "الذي يغفر ذنوب عباده مهما تكررت", sources: ["uqc"] },
  { id: 15, name: "الْقَهَّار", meaning: "الذي يقهر كل شيء ولا يقهره شيء", sources: ["uqc"] },
  { id: 16, name: "الْوَهَّاب", meaning: "الذي يعطي عطاءً واسعًا دون مقابل", sources: ["uqc"] },
  { id: 17, name: "الرَّزَّاق", meaning: "المتكفّل بأرزاق جميع خلقه", sources: ["uqc"] },
  { id: 18, name: "الْفَتَّاح", meaning: "الحاكم العادل بين خلقه، الفاتح لهم أبواب الرحمة", sources: ["uqc"] },
  { id: 19, name: "الْعَلِيم", meaning: "الذي أحاط علمه بكل شيء ظاهرًا وباطنًا", sources: ["uqc"] },
  { id: 20, name: "الْقَابِض", meaning: "يقبض الأرزاق والأرواح بحكمته", sources: ["uqc"] },
  { id: 21, name: "الْبَاسِط", meaning: "يوسّع الرزق لمن يشاء من عباده", sources: ["uqc", "iw"], evidence: "حديث رواه الترمذي وصححه", evidenceSource: "iw" },
  { id: 22, name: "الْخَافِض", meaning: "يضع من يشاء ويُذلّ أهل الكبر والباطل", sources: ["uqc"] },
  { id: 23, name: "الرَّافِع", meaning: "يرفع درجات أوليائه وأهل طاعته", sources: ["uqc"] },
  { id: 24, name: "الْمُعِزّ", meaning: "يمنح العزّة لمن يشاء من خلقه", sources: ["uqc"] },
  { id: 25, name: "الْمُذِلّ", meaning: "يُذلّ من يشاء بعدله وحكمته", sources: ["uqc"] },
  { id: 26, name: "السَّمِيع", meaning: "الذي يسمع كل صوت خفيًا كان أو جليًا", sources: ["uqc"] },
  { id: 27, name: "الْبَصِير", meaning: "الذي يرى كل شيء دقيقه وجليله", sources: ["uqc", "iw"], evidence: "سورة الشورى، آية 11", evidenceSource: "iw" },
  { id: 28, name: "الْحَكَم", meaning: "الذي يفصل بين خلقه بحكمه العادل", sources: ["uqc", "iw"], evidence: "سورة الأعراف، آية 78؛ وحديث رواه أبو داود", evidenceSource: "iw" },
  { id: 29, name: "الْعَدْل", meaning: "المنزّه عن كل ظلم أو جور في قضائه", sources: ["uqc"] },
  { id: 30, name: "اللَّطِيف", meaning: "الرفيق بعباده، العليم بدقائق أمورهم وما خفي منها", sources: ["uqc"] },
  { id: 31, name: "الْخَبِير", meaning: "العليم ببواطن الأمور وما خفي منها", sources: ["uqc", "iw"], evidence: "سورة الأنعام، آية 18", evidenceSource: "iw" },
  { id: 32, name: "الْحَلِيم", meaning: "الذي لا يُعجّل بعقوبة العصاة، بل يُمهلهم", sources: ["uqc", "iw"], evidence: "سورة البقرة، آية 225", evidenceSource: "iw" },
  { id: 33, name: "الْعَظِيم", meaning: "صاحب العظمة المطلقة في ذاته وصفاته", sources: ["uqc"] },
  { id: 34, name: "الْغَفُور", meaning: "الذي يستر ذنوب عباده ويتجاوز عنها", sources: ["uqc"] },
  { id: 35, name: "الشَّكُور", meaning: "يجازي على العمل القليل بأجر عظيم", sources: ["uqc"] },
  { id: 36, name: "الْعَلِيّ", meaning: "المتعالي بذاته وقدره فوق جميع خلقه", sources: ["uqc"] },
  { id: 37, name: "الْكَبِير", meaning: "الذي لا أكبر منه، وكل شيء دونه", sources: ["uqc"] },
  { id: 38, name: "الْحَفِيظ", meaning: "يحفظ عباده وأعمالهم من الضياع", sources: ["uqc", "iw"], evidence: "سورة هود، آية 57", evidenceSource: "iw" },
  { id: 39, name: "الْمُقِيت", meaning: "يوصل الأقوات لخلقه، مقتدر على كل شيء", sources: ["uqc"] },
  { id: 40, name: "الْحَسِيب", meaning: "يكفي عباده ويحاسبهم على أعمالهم", sources: ["uqc", "iw"], evidence: "سورة النساء، آية 6", evidenceSource: "iw" },
  { id: 41, name: "الْجَلِيل", meaning: "صاحب الجلال والعظمة والرفعة", sources: ["uqc", "iw"], evidence: "سورة الرحمن، آية 27", evidenceSource: "iw" },
  { id: 42, name: "الْكَرِيم", meaning: "واسع الخير والعطاء والفضل", sources: ["uqc"] },
  { id: 43, name: "الرَّقِيب", meaning: "المطّلع على خلقه، لا يغيب عنه شيء", sources: ["uqc"] },
  { id: 44, name: "الْمُجِيب", meaning: "يستجيب لدعاء من دعاه", sources: ["uqc"] },
  { id: 45, name: "الْوَاسِع", meaning: "الذي وسعت رحمته وعلمه ورزقه كل شيء", sources: ["uqc"] },
  { id: 46, name: "الْحَكِيم", meaning: "يضع كل أمر في موضعه الصحيح بإتقان", sources: ["uqc", "iw"], evidence: "سورة البقرة، آية 32", evidenceSource: "iw" },
  { id: 47, name: "الْوَدُود", meaning: "يحب عباده الصالحين ويحبونه", sources: ["uqc"] },
  { id: 48, name: "الْمَجِيد", meaning: "الكامل في العظمة والشرف والكرم", sources: ["uqc"] },
  { id: 49, name: "الْبَاعِث", meaning: "يبعث الخلق للحساب يوم القيامة، وبعث الرسل للهداية", sources: ["uqc"] },
  { id: 50, name: "الشَّهِيد", meaning: "الحاضر المطّلع الذي لا يغيب عنه مشهد", sources: ["uqc"] },
  { id: 51, name: "الْحَقّ", meaning: "الثابت الذي لا يزول، وقوله ووعده حق", sources: ["uqc", "iw"], evidence: "سورة النور، آية 25", evidenceSource: "iw" },
  { id: 52, name: "الْوَكِيل", meaning: "يتكفّل بأمور من توكّل عليه ويكفيه", sources: ["uqc"] },
  { id: 53, name: "الْقَوِيّ", meaning: "الكامل القوة الذي لا يغلبه شيء", sources: ["uqc"] },
  { id: 54, name: "الْمَتِين", meaning: "شديد القوة، لا يتطرّق إليه ضعف أو تعب", sources: ["uqc"] },
  { id: 55, name: "الْوَلِيّ", meaning: "ناصر المؤمنين، المتولّي لأمورهم وشؤونهم", sources: ["uqc"] },
  { id: 56, name: "الْحَمِيد", meaning: "المستحق للحمد والثناء في كل حال", sources: ["uqc", "iw"], evidence: "سورة الحج، آية 64", evidenceSource: "iw" },
  { id: 57, name: "الْمُحْصِي", meaning: "أحصى كل شيء عددًا وعلمًا فلم يفته شيء", sources: ["uqc"] },
  { id: 58, name: "الْمُبْدِئ", meaning: "أنشأ الخلق أول مرة من غير مثال سابق", sources: ["uqc"] },
  { id: 59, name: "الْمُعِيد", meaning: "يعيد الخلق مرة أخرى بعد فنائهم", sources: ["uqc"] },
  { id: 60, name: "الْمُحْيِي", meaning: "يهب الحياة لمن يشاء من خلقه", sources: ["uqc"] },
  { id: 61, name: "الْمُمِيت", meaning: "قدّر الموت على كل حي", sources: ["uqc"] },
  { id: 62, name: "الْحَيّ", meaning: "له الحياة الكاملة الدائمة التي لا يعتريها زوال", sources: ["uqc", "iw"], evidence: "سورة البقرة، آية 255", evidenceSource: "iw" },
  { id: 63, name: "الْقَيُّوم", meaning: "القائم بذاته، الذي يُقيم أمر كل شيء سواه", sources: ["uqc"] },
  { id: 64, name: "الْوَاجِد", meaning: "الغني عن كل شيء، لا يعوزه شيء", sources: ["uqc"] },
  { id: 65, name: "الْمَاجِد", meaning: "صاحب المجد والشرف والكرم الواسع", sources: ["uqc"] },
  { id: 66, name: "الْوَاحِد", meaning: "المتفرّد بالألوهية والكمال، لا شريك له", sources: ["uqc"] },
  { id: 67, name: "الصَّمَد", meaning: "الذي تُقصد إليه الحوائج، وهو غني عن كل أحد", sources: ["uqc"] },
  { id: 68, name: "الْقَادِر", meaning: "له القدرة الكاملة على كل شيء", sources: ["uqc"] },
  { id: 69, name: "الْمُقْتَدِر", meaning: "كامل القدرة، لا يعجزه شيء ولا يمتنع عليه أمر", sources: ["uqc"] },
  { id: 70, name: "الْمُقَدِّم", meaning: "يقدّم من يشاء ويرفعه بحكمته", sources: ["uqc"] },
  { id: 71, name: "الْمُؤَخِّر", meaning: "يؤخّر من يشاء بحكمته وعدله", sources: ["uqc"] },
  { id: 72, name: "الْأَوَّل", meaning: "الذي لا بداية لوجوده، وليس قبله شيء", sources: ["uqc", "iw"], evidence: "سورة الحديد، آية 3؛ وحديث رواه مسلم", evidenceSource: "iw" },
  { id: 73, name: "الْآخِر", meaning: "الذي لا نهاية لوجوده، وليس بعده شيء", sources: ["uqc", "iw"], evidence: "سورة الحديد، آية 3؛ وحديث رواه مسلم", evidenceSource: "iw" },
  { id: 74, name: "الظَّاهِر", meaning: "العالي الذي ليس فوقه شيء، وتظهر آياته في خلقه", sources: ["uqc"] },
  { id: 75, name: "الْبَاطِن", meaning: "المحتجب عن الأبصار، العالم بما خفي من الأمور", sources: ["uqc", "iw"], evidence: "سورة الحديد، آية 3؛ وحديث رواه مسلم", evidenceSource: "iw" },
  { id: 76, name: "الْوَالِي", meaning: "المتصرّف في الملك والتدبير وحده", sources: ["uqc"] },
  { id: 77, name: "الْمُتَعَالِي", meaning: "المرتفع في ذاته وقدره عن كل نقص", sources: ["uqc"] },
  { id: 78, name: "الْبَرّ", meaning: "الواسع الإحسان والبر بخلقه", sources: ["uqc", "iw"], evidence: "سورة الطور، آية 28", evidenceSource: "iw" },
  { id: 79, name: "التَّوَّاب", meaning: "يقبل توبة عباده كلما رجعوا إليه", sources: ["uqc", "iw"], evidence: "سورة البقرة، آية 37", evidenceSource: "iw" },
  { id: 80, name: "الْمُنْتَقِم", meaning: "يأخذ حق المظلوم ممن أصرّ على الظلم والعناد", sources: ["uqc"] },
  { id: 81, name: "الْعَفُوّ", meaning: "يمحو الذنوب ويتجاوز عن المعاصي", sources: ["uqc"] },
  { id: 82, name: "الرَّءُوف", meaning: "شديد الرأفة والعطف بعباده", sources: ["uqc"] },
  { id: 83, name: "مَالِكُ الْمُلْك", meaning: "يمنح الملك من يشاء وينزعه ممن يشاء", sources: ["uqc"] },
  { id: 84, name: "ذُو الْجَلَالِ وَالْإِكْرَام", meaning: "صاحب العظمة والجلال، المُكرِم لأوليائه", sources: ["uqc", "iw"], evidence: "سورة الرحمن، آية 78؛ وحديث رواه أحمد", evidenceSource: "iw" },
  { id: 85, name: "الْمُقْسِط", meaning: "العادل في كل حكمه وقضائه", sources: ["uqc"] },
  { id: 86, name: "الْجَامِع", meaning: "يجمع الخلائق كلهم ليوم الحساب", sources: ["uqc"] },
  { id: 87, name: "الْغَنِيّ", meaning: "الغني المطلق، لا يحتاج إلى أحد من خلقه", sources: ["uqc"] },
  { id: 88, name: "الْمُغْنِي", meaning: "يغني من يشاء من عباده بفضله", sources: ["uqc"] },
  { id: 89, name: "الْمَانِع", meaning: "يمنع ما يشاء عن حكمة، ابتلاءً أو رحمة", sources: ["uqc"] },
  { id: 90, name: "الضَّارّ", meaning: "يقدّر الضرّ بحكمته على من يشاء", sources: ["uqc"] },
  { id: 91, name: "النَّافِع", meaning: "يوصل النفع لمن يشاء من عباده", sources: ["uqc"] },
  { id: 92, name: "النُّور", meaning: "نوّر السماوات والأرض، وهدى القلوب بنوره", sources: ["uqc"] },
  { id: 93, name: "الْهَادِي", meaning: "يرشد من يشاء إلى طريق الحق", sources: ["uqc"] },
  { id: 94, name: "الْبَدِيع", meaning: "مبدع الأشياء على غير مثال سبقه", sources: ["uqc", "iw"], evidence: "سورة البقرة، آية 117", evidenceSource: "iw" },
  { id: 95, name: "الْبَاقِي", meaning: "الدائم الذي لا يعتريه فناء ولا زوال", sources: ["uqc"] },
  { id: 96, name: "الْوَارِث", meaning: "الباقي بعد فناء الخلق، وارث كل شيء", sources: ["uqc"] },
  { id: 97, name: "الرَّشِيد", meaning: "الذي يرشد خلقه إلى ما فيه صلاحهم", sources: ["uqc"] },
  { id: 98, name: "الصَّبُور", meaning: "الذي لا يُعجّل بعقوبة من عصاه", sources: ["uqc"] }
];

// نسخة مبسّطة من الاسم بلا تشكيل، تُستخدم في البحث
function stripDiacritics(str) {
  return str.replace(/[\u064B-\u0652\u0670]/g, "");
}

NAMES.forEach(n => {
  n.plain = stripDiacritics(n.name);
});

if (typeof module !== "undefined") {
  module.exports = { NAMES, SOURCES };
}
