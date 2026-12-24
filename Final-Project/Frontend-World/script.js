"use strict";

// الوضع الليلي والنهاري
var themeBtn = document.querySelector("#themeBtn");
function setTheme(dark) {
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  themeBtn.textContent = dark ? "☀️ نهاري" : "🌙 ليلي";
}
var savedTheme;
try { savedTheme = localStorage.getItem("frontend.theme"); } catch {}
setTheme(savedTheme ? savedTheme === "dark" : window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
themeBtn.addEventListener("click", function () {
  var dark = document.documentElement.dataset.theme !== "dark";
  setTheme(dark);
  try { localStorage.setItem("frontend.theme", dark ? "dark" : "light"); } catch {}
});

// رسائل قصيرة
var toast = document.querySelector("#toast"),
  toastTimer = null;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 2600);
}
document.querySelectorAll("[data-toast]").forEach(function (b) {
  b.addEventListener("click", function () {
    showToast(b.getAttribute("data-toast"));
  });
});

// تجربة الاسم والزر
// نعرض الاسم كنص داخل البطاقة فقط، من دون تخزينه.
document.querySelector("#yourName").addEventListener("input", function () {
  var name = this.value.trim();
  document.querySelector("#demoTitle").textContent = name ? "أهلاً يا " + name + "!" : "أهلاً فيك!";
});

var demoColor = "#82d6be",
  demoCol = false,
  clicks = 0;
var demoBtn = document.querySelector("#demoBtn"),
  demoInner = document.querySelector("#demoInner"),
  demoCode = document.querySelector("#demoCode");
function renderDemoCode() {
  demoCode.innerHTML =
    '<span class="c">/* تنسيق الزر وترتيب اللغات */</span>\n' +
    '<span class="k">#demoBtn</span> {\n' +
    '  background: <span class="s">' +
    demoColor +
    "</span>;\n" +
    "}\n" +
    '<span class="k">#demoInner</span> {\n' +
    "  display: flex;\n" +
    '  flex-direction: <span class="s">' +
    (demoCol ? "column" : "row") +
    "</span>;\n" +
    "}";
}
document.querySelectorAll(".swatch").forEach(function (sw) {
  sw.addEventListener("click", function () {
    document.querySelectorAll(".swatch").forEach(function (x) {
      x.setAttribute("aria-pressed", "false");
    });
    sw.setAttribute("aria-pressed", "true");
    demoColor = sw.getAttribute("data-color");
    demoBtn.style.background = demoColor;
    demoBtn.style.color = demoColor === "#82d6be" ? "#122f37" : "#e1f5ef";
    renderDemoCode();
  });
});
document.querySelector("#layoutBtn").addEventListener("click", function () {
  demoCol = !demoCol;
  demoInner.classList.toggle("col", demoCol);
  renderDemoCode();
});
demoBtn.addEventListener("click", function () {
  clicks++;
  demoBtn.textContent =
    "ضغطتني " + clicks + (clicks === 1 ? " مرة" : " مرات") + " — هذا JavaScript يعمل";
});
renderDemoCode();

// إظهار تأثير كل لغة
var layers = { html: true, css: true, js: true };
var profile = document.querySelector("#profileCard"),
  followBtn = document.querySelector("#followBtn"),
  followCount = document.querySelector("#followCount"),
  stageNote = document.querySelector("#stageNote"),
  avatarEl = document.querySelector("#avatarEl");
var following = false,
  count = 128;
function renderLayers() {
  if (!layers.html) {
    profile.style.visibility = "hidden";
    stageNote.textContent = "بدون HTML: لا محتوى أصلاً — صفحة فارغة مهما كان الشكل جميلاً.";
    return;
  }
  profile.style.visibility = "visible";
  profile.classList.toggle("styled", layers.css);
  avatarEl.textContent = layers.css ? "س" : "[صورة سارة]";
  followBtn.disabled = !layers.js;
  if (!layers.css && !layers.js)
    stageNote.textContent = "هيكل عارٍ بلا شكل ولا حركة: هكذا يبدو موقع بلا CSS وJavaScript.";
  else if (!layers.css)
    stageNote.textContent = "بدون CSS: المحتوى موجود ويعمل، لكنه بلا أي تنسيق — كتاب بلا غلاف.";
  else if (!layers.js)
    stageNote.textContent = "بدون JavaScript: شكل جميل لكن الزر ميت. جرّب تضغطه — لن يحدث شيء.";
  else
    stageNote.textContent =
      "الطبقات الثلاث شغّالة: بطاقة كاملة الشكل وتستجيب للضغط. جرّب تطفئ واحدة.";
}
document.querySelectorAll(".layer-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var key = btn.getAttribute("data-layer");
    layers[key] = !layers[key];
    btn.classList.toggle("off", !layers[key]);
    btn.setAttribute("aria-pressed", String(layers[key]));
    btn.querySelector(".state").textContent = layers[key] ? "شغّالة" : "مطفية";
    renderLayers();
  });
});
followBtn.addEventListener("click", function () {
  if (!layers.js) return;
  following = !following;
  count += following ? 1 : -1;
  followCount.textContent = count;
  followBtn.textContent = following ? "تتابعها ✓" : "تابعها";
});
renderLayers();

// مختبر تنسيق البطاقة
var lab = { radius: 18, pad: 24, shadow: 6, rotate: 0, bg: "#105c56", justify: "flex-start" };
var labCard = document.querySelector("#labCard"),
  labPills = document.querySelector("#labPills"),
  labCode = document.querySelector("#labCode");
function labCssText() {
  return `#labCard {
  background: ${lab.bg};
  color: ${labCard.style.color};
  border-radius: ${lab.radius}px;
  padding: ${lab.pad}px;
  box-shadow: ${lab.shadow}px ${lab.shadow}px 0 #122f37;
  transform: rotate(${lab.rotate}deg);
}
#labPills {
  display: flex;
  flex-wrap: wrap;
  justify-content: ${lab.justify};
}`;
}
function renderLab() {
  labCard.style.background = lab.bg;
  labCard.style.borderRadius = lab.radius + "px";
  labCard.style.padding = lab.pad + "px";
  labCard.style.boxShadow = lab.shadow + "px " + lab.shadow + "px 0 #122f37";
  labCard.style.transform = "rotate(" + lab.rotate + "deg)";
  labPills.style.justifyContent = lab.justify;
  document.querySelector("#oRadius").textContent = lab.radius + "px";
  document.querySelector("#oPad").textContent = lab.pad + "px";
  document.querySelector("#oShadow").textContent = lab.shadow + "px";
  document.querySelector("#oRotate").textContent = lab.rotate + "deg";
  var message = "ابدأ بتقليل استدارة الزوايا.";
  if (lab.radius === 0) message = "تمام، هلأ قلّل الظل للصفر.";
  if (lab.radius === 0 && lab.shadow === 0) message = "صح! صارت البطاقة بزوايا مربّعة ومن دون ظل.";
  document.querySelector("#feedback").textContent = message;
  labCard.style.color = lab.bg === "#82d6be" ? "#122f37" : "#e1f5ef";
  labCode.textContent = labCssText();
}
// نقرأ القيم من المنزلقات ثم نحدّث البطاقة والكود معاً.
function updateCard() {
  lab.radius = Number(document.getElementById("inRadius").value);
  lab.pad = Number(document.getElementById("inPad").value);
  lab.shadow = Number(document.getElementById("inShadow").value);
  lab.rotate = Number(document.getElementById("inRotate").value);
  renderLab();
}
document.querySelectorAll("#lab input[type=range]").forEach(function (slider) {
  slider.addEventListener("input", updateCard);
});
function connectOptions(id, attr, key) {
  var box = document.getElementById(id);
  box.querySelectorAll("button").forEach(function (b) {
    b.addEventListener("click", function () {
      box.querySelectorAll("button").forEach(function (x) {
        x.setAttribute("aria-pressed", "false");
      });
      b.setAttribute("aria-pressed", "true");
      lab[key] = b.getAttribute(attr);
      renderLab();
    });
  });
}
connectOptions("labColors", "data-bg", "bg");
connectOptions("labJustify", "data-j", "justify");
document.querySelector("#copyCss").addEventListener("click", function () {
  var text = labCssText();
  function done() {
    showToast("✓ نُسخ كود CSS — الصقه في أي ملف style.css");
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done, function () {
      showToast(text);
    });
  } else {
    showToast("انسخ الكود يدوياً من الصندوق الأسود");
  }
});
renderLab();

// خطة التعلّم وحفظ الإنجاز
var road = [
  {
    t: "HTML",
    s: "الهيكل والمحتوى",
    d: "تتعلّم بناء هيكل أي صفحة: العناوين والفقرات والروابط والصور والقوائم والنماذج، وكيف ترتّبها بمعنى واضح لمحركات البحث وقارئات الشاشة.",
    chips: ["الوسوم والعناصر", "الروابط والصور", "النماذج Forms", "HTML الدلالي"],
    p: "صفحة سيرة ذاتية كاملة من صفحة واحدة: اسمك، مهاراتك، وروابطك — بلا أي تنسيق بعد.",
    time: "أسبوع واحد",
  },
  {
    t: "CSS",
    s: "الشكل والتخطيط",
    d: "تلوّن وتُنسّق كل شيء: الألوان والخطوط والمسافات، ثم الأهم — التخطيط بـ Flexbox وGrid، وجعل الصفحة تتجاوب مع الجوال والشاشات الكبيرة.",
    chips: ["الألوان والخطوط", "Flexbox", "Grid", "Responsive Design"],
    p: "أعد تنسيق صفحة سيرتك الذاتية حتى تبدو احترافية على الجوال والحاسوب معاً.",
    time: "أسبوعان – ٣ أسابيع",
  },
  {
    t: "JavaScript",
    s: "الحركة والتفاعل",
    d: "تجعل الصفحة تستجيب: المتغيرات والدوال والأحداث، والتلاعب بعناصر الصفحة (DOM)، وجلب بيانات حقيقية من الإنترنت عبر API.",
    chips: ["المتغيرات والدوال", "الأحداث Events", "DOM", "Fetch و API"],
    p: "تطبيق قائمة مهام يضيف ويحذف ويحفظ، أو صفحة طقس تجلب بيانات حقيقية.",
    time: "٣ – ٤ أسابيع",
  },
  {
    t: "Git",
    s: "حفظ الشغل ومشاركته",
    d: "نظام يحفظ تاريخ كل تعديل على كودك، فلا يضيع شغلك أبداً، وتشاركه على GitHub حيث يراه أصحاب العمل والفرق.",
    chips: ["Commit", "Branches", "GitHub", "نشر الموقع"],
    p: "ارفع مشاريعك الثلاثة السابقة إلى GitHub وانشر واحداً منها برابط حي.",
    time: "أيام قليلة",
  },
  {
    t: "إطار عمل",
    s: "React أو Vue",
    d: "عندما تكبر المشاريع، إطار العمل ينظّم الواجهة كمكونات قابلة لإعادة الاستخدام ويدير الحالة بدل التلاعب اليدوي بكل عنصر.",
    chips: ["المكونات Components", "الحالة State", "الخصائص Props", "التوجيه Routing"],
    p: "أعد بناء تطبيق المهام بـ React مقسّماً إلى مكونات صغيرة نظيفة.",
    time: "٣ – ٤ أسابيع",
  },
  {
    t: "مشروع كامل",
    s: "من الفكرة للنشر",
    d: "تجمع كل ما سبق في مشروع واحد متكامل: تصميم، بيانات، تفاعل، ونشر على الإنترنت — هذا هو ما تعرضه عند التقديم لأي فرصة.",
    chips: ["تخطيط المشروع", "ربط API حقيقي", "اختبار وتجاوب", "النشر Deployment"],
    p: "متجر صغير أو لوحة متابعة كاملة منشورة برابط حي، مع شرح لما بنيته.",
    time: "أسبوعان – ٣ أسابيع",
  },
];
var roadSteps = document.querySelector("#roadSteps");
road.forEach(function (step, i) {
  var b = document.createElement("button");
  b.type = "button";
  b.className = "road-step";
  b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
  b.innerHTML =
    '<span class="num">' + (i + 1) + "</span>" + step.t + "<small>" + step.s + "</small>";
  b.addEventListener("click", function () {
    selectRoad(i);
  });
  roadSteps.appendChild(b);
});
// لكل مرحلة قيمة تدل على إكمالها. نحفظ التقدّم في هذا المتصفح.
var currentStep = 0;
var finished = [];
var canSave = true;
try {
  finished = JSON.parse(localStorage.getItem("frontend.steps")) || [];
  if (!Array.isArray(finished)) finished = [];
} catch (error) {
  canSave = false;
}

function showProgress() {
  var count = 0;
  road.forEach(function (step, i) {
    if (finished[i]) count++;
    roadSteps.children[i].classList.toggle("done", Boolean(finished[i]));
  });
  document.querySelector("#completed").checked = Boolean(finished[currentStep]);
  document.querySelector("#total").max = road.length;
  document.querySelector("#total").value = count;
  document.querySelector("#count").textContent =
    count + " من " + road.length + (canSave ? " · على هذا المتصفح" : " · مؤقتاً في الصفحة");
}

document.querySelector("#completed").addEventListener("change", function () {
  finished[currentStep] = this.checked;
  try {
    localStorage.setItem("frontend.steps", JSON.stringify(finished));
  } catch (error) {
    canSave = false;
  }
  showProgress();
});

function selectRoad(i) {
  currentStep = i;
  showProgress();
  Array.from(roadSteps.children).forEach(function (el, j) {
    el.setAttribute("aria-pressed", j === i ? "true" : "false");
  });
  var s = road[i];
  document.querySelector("#roadTitle").textContent =
    "المرحلة " + (i + 1) + ": " + s.t + " — " + s.s;
  document.querySelector("#roadDesc").textContent = s.d;
  document.querySelector("#roadProject").textContent = s.p;
  document.querySelector("#roadTime").textContent = s.time;
  document.querySelector("#roadChips").innerHTML = s.chips
    .map(function (c) {
      return "<span>" + c + "</span>";
    })
    .join("");
}
selectRoad(0);

// أمثلة على عناصر الصفحة
var notify = document.querySelector("#notifySwitch");
notify.addEventListener("change", function () {
  document.querySelector("#notifyLabel").textContent = notify.checked
    ? "الإشعارات شغّالة 🔔"
    : "الإشعارات مطفية";
});
var email = document.querySelector("#emailInput"),
  emailHint = document.querySelector("#emailHint");
email.addEventListener("input", function () {
  var v = email.value.trim();
  if (!v) emailHint.textContent = "اكتب بريداً إلكترونياً وشوف التحقق الفوري.";
  else if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
    emailHint.innerHTML = "✓ صيغة بريد صحيحة — هكذا يطمئن المستخدم قبل الإرسال.";
  else emailHint.innerHTML = "✗ لسا ناقص شيء… البريد يحتاج @ ونقطة بعدها.";
});
var prog = 35;
document.querySelector("#progBtn").addEventListener("click", function () {
  prog = prog >= 100 ? 0 : Math.min(100, prog + 15);
  document.querySelector("#progBar").style.width = prog + "%";
  document.querySelector("#progPct").textContent = prog + "%";
  if (prog === 100) showToast("🎉 اكتمل التقدّم — اضغط مجدداً للبدء من الصفر");
});
var modalBack = document.querySelector("#modalBack");
document.querySelector("#openModal").addEventListener("click", function () {
  modalBack.classList.add("open");
});
document.querySelector("#modalNo").addEventListener("click", function () {
  modalBack.classList.remove("open");
});
document.querySelector("#modalYes").addEventListener("click", function () {
  modalBack.classList.remove("open");
  showToast("✓ تم التأكيد — النافذة أغلقت نفسها");
});
modalBack.addEventListener("click", function (e) {
  if (e.target === modalBack) modalBack.classList.remove("open");
});

// أسئلة الاختبار وحساب النتيجة
var quiz = [
  {
    q: 'ما وظيفة <span class="mono">HTML</span> في أي صفحة؟',
    opts: ["تلوين الصفحة وتنسيقها", "بناء هيكل المحتوى وعناصره", "جعل الأزرار تستجيب للضغط"],
    a: 1,
    why: "HTML هو الهيكل: العناوين والنصوص والأزرار. التلوين وظيفة CSS، والاستجابة وظيفة JavaScript.",
  },
  {
    q: "أي خاصية CSS تجعل العناصر تصطف بجانب بعضها بمرونة؟",
    opts: [
      '<span class="mono">display: flex</span>',
      '<span class="mono">color: red</span>',
      '<span class="mono">font-size: 20px</span>',
    ],
    a: 0,
    why: "Flexbox صُمم أصلاً لترتيب العناصر في صف أو عمود والتحكم بمحاذاتها ومسافاتها.",
  },
  {
    q: "ماذا يعني أن الموقع Responsive؟",
    opts: ["أنه سريع التحميل فقط", "أنه يتكيّف شكله مع حجم الشاشة", "أنه يعمل بلا إنترنت"],
    a: 1,
    why: "الموقع المتجاوب يعيد ترتيب نفسه على الجوال والتابلت والحاسوب ليبقى مقروءاً وسهلاً في كل حجم.",
  },
  {
    q: 'في JavaScript، ماذا يفعل <span class="mono">addEventListener</span>؟',
    opts: ["يضيف لوناً جديداً", "ينتظر حدثاً مثل الضغط وينفّذ كوداً عند وقوعه", "يحذف عنصراً من الصفحة"],
    a: 1,
    why: "هو أذن الصفحة: يراقب الضغط والكتابة والتمرير، ويشغّل دالتك لحظة حدوثها.",
  },
  {
    q: "ما أول خطوة صحيحة قبل كتابة أي كود لمشروع جديد؟",
    opts: ["اختيار إطار العمل الأشهر", "رسم تخطيط بسيط للصفحة وفهم هدفها", "كتابة CSS مباشرة"],
    a: 1,
    why: "تخطيط بسيط على ورقة يوفّر ساعات من التخبط: تعرف ماذا تبني قبل أن تسأل كيف تبنيه.",
  },
];
var qi = 0,
  score = 0,
  answered = false;
var qEl = document.querySelector("#quizQ"),
  optsEl = document.querySelector("#quizOpts"),
  whyEl = document.querySelector("#quizWhy"),
  nextBtn = document.querySelector("#quizNext");
function renderQuiz() {
  answered = false;
  var item = quiz[qi];
  document.querySelector("#quizStep").textContent = "السؤال " + (qi + 1) + " من " + quiz.length;
  document.querySelector("#quizScore").textContent = score;
  document.querySelector("#quizBar").style.width = (qi / quiz.length) * 100 + "%";
  qEl.innerHTML = item.q;
  whyEl.className = "quiz-why";
  whyEl.textContent = "";
  nextBtn.style.display = "none";
  optsEl.innerHTML = "";
  item.opts.forEach(function (text, idx) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "opt";
    b.innerHTML = text;
    b.addEventListener("click", function () {
      if (answered) return;
      answered = true;
      var correct = idx === item.a;
      if (correct) score++;
      else mistakes.push(item);
      Array.from(optsEl.children).forEach(function (el, j) {
        el.disabled = true;
        if (j === item.a) el.classList.add("correct");
        else if (j === idx) el.classList.add("wrong");
      });
      whyEl.textContent = (correct ? "✓ إجابة صحيحة. " : "✗ ليست هذه. ") + item.why;
      whyEl.classList.add("show");
      document.querySelector("#quizScore").textContent = score;
      document.querySelector("#quizBar").style.width = ((qi + 1) / quiz.length) * 100 + "%";
      nextBtn.textContent = qi === quiz.length - 1 ? "شوف النتيجة" : "السؤال التالي";
      nextBtn.style.display = "inline-flex";
    });
    optsEl.appendChild(b);
  });
}
var mistakes = [];
var finishedQuiz = false;
nextBtn.addEventListener("click", function () {
  if (finishedQuiz) {
    finishedQuiz = false;
    mistakes = [];
    qi = 0;
    score = 0;
    renderQuiz();
    return;
  }
  if (qi < quiz.length - 1) {
    qi++;
    renderQuiz();
    return;
  }
  var msg =
    score === 5
      ? "علامة كاملة! أساسياتك ثابتة، جاهز للمرحلة التالية في الخارطة."
      : score >= 3
        ? "أساس جيد! راجع الشروحات التي أخطأت فيها وستثبت تماماً."
        : "بداية طبيعية جداً — ارجع لقسم الطبقات الثلاث والمختبر، ثم أعد المحاولة.";
  qEl.innerHTML = "نتيجتك: " + score + " من " + quiz.length;
  optsEl.innerHTML = "";
  whyEl.textContent = msg;
  whyEl.classList.add("show");
  document.querySelector("#quizStep").textContent = "انتهى التحدي";
  nextBtn.textContent = "العب من جديد ↻";
  finishedQuiz = true;
  mistakes.forEach(function (item) {
    const review = document.createElement("details");
    review.className = "review";
    // السؤال والإجابة من قائمة الاختبار الثابتة.
    review.innerHTML = `<summary>${item.q}</summary><b>الإجابة الصحيحة</b> ${item.opts[item.a]}<p>${item.why}</p>`;
    optsEl.appendChild(review);
  });
});
renderQuiz();

// اختيار فكرة عشوائية
var types = [
  "موقع مقهى محلي",
  "صفحة هبوط لتطبيق",
  "معرض صور فوتوغرافي",
  "متجر منتجات يدوية",
  "موقع فريق كرة قدم",
  "مدونة وصفات طبخ",
  "صفحة حجز عيادة",
  "موقع مكتبة صغيرة",
];
var feats = [
  "بحث وفلترة فورية",
  "سلة شراء تفاعلية",
  "وضع ليلي ونهاري",
  "عدّاد تنازلي حي",
  "نموذج حجز بخطوات",
  "خريطة مواقع تفاعلية",
  "تقييم بالنجوم",
  "حاسبة أسعار",
];
var twists = [
  "بألوان جريئة غير معتادة",
  "مستوحى من ملصقات ورقية",
  "بحركات انسيابية عند التمرير",
  "بخط عربي كبير كعنصر تصميم",
  "بأسلوب بسيط جداً بلا زخرفة",
  "ببطاقات مائلة وظلال صلبة",
];
function pick(a) {
  return a[Math.floor(Math.random() * a.length)];
}
document.querySelector("#ideaBtn").addEventListener("click", function () {
  document.querySelector("#ideaOut").innerHTML =
    "<div><b>" +
    pick(types) +
    "</b><span>مع " +
    pick(feats) +
    "، " +
    pick(twists) +
    ".</span></div>";
});

// البحث في المصطلحات وتصفيتها
var terms = [
  ["HTML", "لغة الهيكل", "الوسوم التي تبني محتوى الصفحة: عناوين ونصوص وأزرار وصور.", "الأساسيات"],
  ["CSS", "لغة الشكل", "تتحكم بالألوان والخطوط والمسافات والتخطيط لكل عنصر.", "الأساسيات"],
  ["JavaScript", "لغة البرمجة", "تجعل الصفحة تستجيب للضغط والكتابة وتجلب البيانات.", "الأساسيات"],
  ["DOM", "شجرة العناصر", "تمثيل الصفحة كعناصر يستطيع JavaScript قراءتها وتعديلها.", "البرمجة"],
  ["Flexbox", "تخطيط مرن", "ترتيب العناصر في صف أو عمود مع تحكم كامل بالمحاذاة.", "التصميم"],
  ["Grid", "تخطيط شبكي", "تقسيم الصفحة لصفوف وأعمدة، مثالي للمعارض واللوحات.", "التصميم"],
  ["Responsive", "التجاوب", "تكيّف التصميم مع الجوال والتابلت والحاسوب تلقائياً.", "التصميم"],
  ["Component", "مكوّن", "قطعة واجهة مستقلة قابلة لإعادة الاستخدام، كزر أو بطاقة.", "التصميم"],
  ["API", "واجهة بيانات", "طريقة تطلب بها صفحتك بيانات من خادم، كالطقس أو المنتجات.", "البرمجة"],
  ["Variable", "متغير", "اسم تحفظ فيه قيمة لتستخدمها وتغيّرها لاحقاً في الكود.", "البرمجة"],
  ["Event", "حدث", "شيء يفعله المستخدم: ضغطة، كتابة، تمرير — والكود يرد عليه.", "البرمجة"],
  [
    "DevTools",
    "أدوات المتصفح",
    "افتحها من خيار فحص العنصر لتجربة لون جديد قبل تعديل ملف CSS.",
    "أدوات التطوير",
  ],
  [
    "Git",
    "إدارة الإصدارات",
    "نظام يسجل كل تعديل على كودك فتستطيع الرجوع لأي نسخة.",
    "أدوات التطوير",
  ],
];
var glossGrid = document.querySelector("#glossGrid");
var category = "الكل";
document.querySelectorAll("#categories button").forEach(function (button) {
  button.addEventListener("click", function () {
    category = button.textContent;
    document.querySelectorAll("#categories button").forEach(function (item) {
      item.setAttribute("aria-pressed", item === button);
    });
    renderGloss(document.querySelector("#glossSearch").value);
  });
});
function renderGloss(filter) {
  var searchText = (filter || "").trim().toLowerCase();
  var shown = 0;
  glossGrid.innerHTML = "";
  terms.forEach(function (term) {
    const [english, arabic, description, group] = term;
    if (category !== "الكل" && category !== group) return;
    const text = english + " " + arabic + " " + description;
    if (!text.toLowerCase().includes(searchText)) return;
    shown++;
    const card = document.createElement("div");
    card.className = "term";
    card.innerHTML = `<b>${english}</b> <span class="ar">· ${arabic}</span><p>${description}</p>`;
    glossGrid.appendChild(card);
  });
  document.querySelector("#glossEmpty").style.display = shown ? "none" : "block";
}
renderGloss("");
document.querySelector("#glossSearch").addEventListener("input", function (e) {
  renderGloss(e.target.value);
});

// قائمة الأقسام للشاشات الصغيرة
const menuButton = document.getElementById("menu");
const sections = document.getElementById("sections");
function toggleSections(open) {
  sections.classList.toggle("expanded", open);
  menuButton.setAttribute("aria-expanded", String(open));
}
menuButton.onclick = function () {
  toggleSections(!sections.classList.contains("expanded"));
};
sections.onclick = function () { toggleSections(false); };
document.addEventListener("keydown", function (event) {
  if (event.key !== "Escape") return;
  if (sections.classList.contains("expanded")) {
    toggleSections(false);
    menuButton.focus();
  }
  if (modalBack.classList.contains("open")) {
    document.getElementById("modalNo").click();
    document.getElementById("openModal").focus();
  }
});

// تعديل البطاقة محلياً من دون إرسال البيانات
function editCard(inputId, selector) {
  const input = document.getElementById(inputId);
  const target = labCard.querySelector(selector);
  const original = target.textContent;
  input.oninput = function () {
    target.textContent = input.value.trim() || original;
  };
}
editCard("cardName", "h3");
editCard("cardBio", "p");

document.getElementById("resetStyle").onclick = function () {
  document.querySelectorAll("#lab input[type=range]").forEach(function (input) {
    input.value = input.defaultValue;
  });
  document.querySelector("#labColors button").click();
  document.querySelector("#labJustify button").click();
  updateCard();
};

// نحفظ البطاقة وحدها في ملف يفتح بدون إنترنت
document.getElementById("saveCard").onclick = function () {
  const page = `<!doctype html><html lang="ar" dir="rtl">
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>بطاقتي</title><style>
  body{background:#d3e5e1;display:grid;place-items:center;min-height:100vh;margin:0;font:18px/1.65 system-ui}
  #labCard{width:min(340px,80vw);box-sizing:border-box;overflow-wrap:anywhere;border:2px solid #122f37}
  #labPills{gap:8px}span{border:1px solid;border-radius:20px;padding:2px 8px}
  ${labCssText()}</style><body>${labCard.outerHTML}</body></html>`;
  const file = new Blob([page], {type:"text/html;charset=utf-8"});
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = "my-card.html";
  link.click();
  setTimeout(function () { URL.revokeObjectURL(link.href); }, 3000);
};
