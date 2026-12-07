const enrollmentForm = document.getElementById("enrollmentForm");
const enrollmentSuccess = document.getElementById("enrollmentSuccess");
const languageChoice = document.getElementById("languageChoice");

// --------------------------------------------------
// Get selected course language
// --------------------------------------------------

const params = new URLSearchParams(window.location.search);
const selectedLanguage = params.get("language");

const enrollmentTitle = document.getElementById("enrollmentTitle");
const learningGoal = document.getElementById("learningGoal");
const currentLevel = document.getElementById("currentLevel");
const studentCountry = document.getElementById("studentCountry");
const coachingType = document.getElementById("coachingType");
const lessonFrequency = document.getElementById("lessonFrequency");
const countryLabel = document.getElementById("countryLabel");
const coachingTypeLabel = document.getElementById("coachingTypeLabel");
const frequencyLabel = document.getElementById("frequencyLabel");


// --------------------------------------------------
// Enrollment translations
// --------------------------------------------------

const enrollmentTranslations = {

  en: {
    title: "You're applying for {language} coaching",
    enterYourName: "Enter your name",
emailPlaceholder: "you@example.com",

    learningPlaceholder:
      "For example: I want to improve my Business English for international job interviews.",

    selectLanguage: "Select a language",
    english: "English",
    spanish: "Spanish",
    portuguese: "Portuguese",
    french: "French — Coming Soon",

    selectLevel: "Select your level",
    completeBeginner: "Complete Beginner",
    beginner: "Beginner (A1–A2)",
    intermediate: "Intermediate (B1–B2)",
    advanced: "Advanced (C1–C2)",

    countryLabel: "What country are you currently in?",
countryPlaceholder: "For example: France, China, Nigeria...",

coachingTypeLabel: "What type of coaching are you interested in?",
selectCoachingType: "Select coaching type",
generalCoaching: "General Language Coaching",
businessCoaching: "Business & Professional Coaching",
personalizedCoaching: "Personalized Coaching",

frequencyLabel: "How often would you like to have lessons?",
selectFrequency: "Select lesson frequency",
onceWeekly: "Once per week",
twiceWeekly: "Twice per week",
threeWeekly: "3 times per week",
fourPlusWeekly: "4 times per week",
notSure: "I'm not sure yet",

pricingTitle: "Your Lesson Pricing",
pricingCountry: "Country",
pricingCurrency: "Currency",
pricePerLesson: "Price per lesson",
fourWeekPackage: "Four-week package",
estimatedPricing: "Estimated pricing. Final price will be confirmed by Sulan.",
exchangeRateDate: "Exchange rate date",
requestQuote: "Request a quote",
selectPricingOptions: "Select your country and lesson frequency to view your pricing.",
calculatingPricing: "Calculating pricing...",
pricingUnavailable: "Pricing is temporarily unavailable. Please try again.",
selectCountry: "Select your country",
confirmedRegionalPricing: "Confirmed regional pricing. Final price confirmed by Sulan.",
  },

  es: {
    title: "Estás solicitando clases de {language}",

    enterYourName: "Introduce tu nombre",
emailPlaceholder: "tu@ejemplo.com",

    learningPlaceholder:
      "Por ejemplo: Quiero mejorar mi inglés de negocios para entrevistas de trabajo internacionales.",

    selectLanguage: "Selecciona un idioma",
    english: "Inglés",
    spanish: "Español",
    portuguese: "Portugués",
    french: "Francés — Próximamente",

    selectLevel: "Selecciona tu nivel",
    completeBeginner: "Principiante absoluto",
    beginner: "Principiante (A1–A2)",
    intermediate: "Intermedio (B1–B2)",
    advanced: "Avanzado (C1–C2)",

    countryLabel: "¿En qué país vives actualmente?",
countryPlaceholder: "Por ejemplo: Francia, China, Nigeria...",

coachingTypeLabel: "¿Qué tipo de clases te interesan?",
selectCoachingType: "Selecciona el tipo de clase",
generalCoaching: "Clases de idiomas generales",
businessCoaching: "Clases de idiomas para negocios y profesionales",
personalizedCoaching: "Clases personalizadas",

frequencyLabel: "¿Con qué frecuencia te gustaría tener clases?",
selectFrequency: "Selecciona la frecuencia",
onceWeekly: "Una vez por semana",
twiceWeekly: "Dos veces por semana",
threeWeekly: "3 veces por semana",
fourPlusWeekly: "4 o más veces por semana",
notSure: "Aún no estoy seguro/a",

pricingTitle: "Precios de las clases",
pricingCountry: "País",
pricingCurrency: "Moneda",
pricePerLesson: "Precio por clase",
fourWeekPackage: "Paquete de cuatro semanas",
estimatedPricing: "Precio estimado. Sulan confirmará el precio final.",
exchangeRateDate: "Fecha del tipo de cambio",
requestQuote: "Solicitar presupuesto",
selectPricingOptions: "Selecciona tu país y la frecuencia de las clases para consultar los precios.",
calculatingPricing: "Calculando precios...",
pricingUnavailable: "Los precios no están disponibles temporalmente. Inténtalo de nuevo.",
selectCountry: "Selecciona tu país",
confirmedRegionalPricing: "Precio regional confirmado por Sulan.",
  },

  pt: {
    title: "Você está se inscrevendo para aulas de {language}",

    enterYourName: "Digite seu nome",
emailPlaceholder: "voce@exemplo.com",

    learningPlaceholder:
      "Por exemplo: Quero melhorar meu inglês para entrevistas de emprego internacionais.",

    selectLanguage: "Selecione um idioma",
    english: "Inglês",
    spanish: "Espanhol",
    portuguese: "Português",
    french: "Francês — Em breve",

    selectLevel: "Selecione seu nível",
    completeBeginner: "Iniciante completo",
    beginner: "Iniciante (A1–A2)",
    intermediate: "Intermediário (B1–B2)",
    advanced: "Avançado (C1–C2)",

    countryLabel: "Em que país você mora atualmente?",
countryPlaceholder: "Por exemplo: França, China, Nigéria...",

coachingTypeLabel: "Que tipo de aulas você procura?",
selectCoachingType: "Selecione o tipo de aula",
generalCoaching: "Aulas de idiomas gerais",
businessCoaching: "Aulas de idiomas para negócios e profissionais",
personalizedCoaching: "Aulas personalizadas",

frequencyLabel: "Com que frequência você gostaria de ter aulas?",
selectFrequency: "Selecione a frequência",
onceWeekly: "Uma vez por semana",
twiceWeekly: "Duas vezes por semana",
threeWeekly: "3 vezes por semana",
fourPlusWeekly: "4 ou mais vezes por semana",
notSure: "Ainda não tenho certeza",

pricingTitle: "Preços das aulas",
pricingCountry: "País",
pricingCurrency: "Moeda",
pricePerLesson: "Preço por aula",
fourWeekPackage: "Pacote de quatro semanas",
estimatedPricing: "Preço estimado. O preço final será confirmado pela Sulan.",
exchangeRateDate: "Data da taxa de câmbio",
requestQuote: "Solicitar orçamento",
selectPricingOptions: "Selecione seu país e a frequência das aulas para consultar os preços.",   
calculatingPricing: "Calculando preços...",
pricingUnavailable: "Os preços estão temporariamente indisponíveis. Tente novamente.",
selectCountry: "Selecione seu país",
confirmedRegionalPricing: "Preço regional confirmado pela Sulan.",
 },

  zh: {
    title: "您正在申请{language}语言课程",

    enterYourName: "请输入您的姓名",
emailPlaceholder: "you@example.com",

    learningPlaceholder:
      "例如：我希望提高商务英语水平，以便参加国际工作面试。",

    selectLanguage: "选择语言",
    english: "英语",
    spanish: "西班牙语",
    portuguese: "葡萄牙语",
    french: "法语 — 即将推出",

    selectLevel: "选择您的水平",
    completeBeginner: "完全初学者",
    beginner: "初级 (A1–A2)",
    intermediate: "中级 (B1–B2)",
    advanced: "高级 (C1–C2)",

    countryLabel: "您目前居住在哪个国家？",
countryPlaceholder: "例如：法国、中国、尼日利亚……",

coachingTypeLabel: "您对哪种类型的课程感兴趣？",
selectCoachingType: "请选择课程类型",
generalCoaching: "通用语言课程",
businessCoaching: "商务与职业语言课程",
personalizedCoaching: "个性化课程",

frequencyLabel: "您希望多久上一次课？",
selectFrequency: "请选择上课频率",
onceWeekly: "每周一次",
twiceWeekly: "每周两次",
threeWeekly: "每周三次",
fourPlusWeekly: "每周四次或以上",
notSure: "暂时不确定",

pricingTitle: "课程价格",
pricingCountry: "国家",
pricingCurrency: "货币",
pricePerLesson: "每节课价格",
fourWeekPackage: "四周课程套餐",
estimatedPricing: "以上价格为预估价格，最终价格将由 Sulan 确认。",
exchangeRateDate: "汇率日期",
requestQuote: "请联系我们获取报价",
selectPricingOptions: "请选择您的国家和每周上课频率，以查看课程价格。",
calculatingPricing: "正在计算价格...",
pricingUnavailable: "价格暂时无法显示，请稍后重试。",
selectCountry: "请选择您的国家",
confirmedRegionalPricing: "Sulan 已确认的地区价格。",
  },

  fr: {
    title: "Vous vous inscrivez à des cours de {language}",

    enterYourName: "Entrez votre nom",
emailPlaceholder: "vous@exemple.com",

    learningPlaceholder:
      "Par exemple : Je souhaite améliorer mon anglais professionnel pour des entretiens d’embauche internationaux.",

    selectLanguage: "Sélectionnez une langue",
    english: "Anglais",
    spanish: "Espagnol",
    portuguese: "Portugais",
    french: "Français — Bientôt disponible",

    selectLevel: "Sélectionnez votre niveau",
    completeBeginner: "Débutant complet",
    beginner: "Débutant (A1–A2)",
    intermediate: "Intermédiaire (B1–B2)",
    advanced: "Avancé (C1–C2)",

    countryLabel: "Dans quel pays vivez-vous actuellement ?",
    countryPlaceholder: "Par exemple : France, Chine, Nigeria...",

    coachingTypeLabel: "Quel type de coaching vous intéresse ?",
    selectCoachingType: "Sélectionnez le type de coaching",
    generalCoaching: "Coaching linguistique général",
    businessCoaching: "Coaching professionnel et business",
    personalizedCoaching: "Coaching personnalisé",

    frequencyLabel: "À quelle fréquence souhaitez-vous avoir des cours ?",
    selectFrequency: "Sélectionnez la fréquence",
    onceWeekly: "Une fois par semaine",
    twiceWeekly: "Deux fois par semaine",
    threeWeekly: "3 fois par semaine",
    fourPlusWeekly: "4 fois ou plus par semaine",
    notSure: "Je ne suis pas encore sûr(e)",

    pricingTitle: "Tarifs des cours",
pricingCountry: "Pays",
pricingCurrency: "Devise",
pricePerLesson: "Prix par cours",
fourWeekPackage: "Forfait de quatre semaines",
estimatedPricing: "Prix estimé. Le tarif final sera confirmé par Sulan.",
exchangeRateDate: "Date du taux de change",
requestQuote: "Demander un devis",
selectPricingOptions: "Sélectionnez votre pays et la fréquence des cours pour consulter les tarifs.",
calculatingPricing: "Calcul en cours...",
pricingUnavailable: "Les tarifs ne sont pas disponibles temporairement. Veuillez réessayer plus tard.",
selectCountry: "Sélectionnez votre pays",
confirmedRegionalPricing: "Tarif régional confirmé par Sulan.",
  }

};


  // --------------------------------------------------
  // Translate enrollment page
  // --------------------------------------------------     

  function translateEnrollmentPage() {

    const currentLanguage =
      localStorage.getItem("language") || "en";

    const t =
      enrollmentTranslations[currentLanguage] ||
      enrollmentTranslations.en;

    // -------------------------
// Pricing summary
// -------------------------

const pricingTitle = document.getElementById("pricingTitle");
const pricingCountryLabel = document.getElementById("pricingCountryLabel");
const pricingCurrencyLabel = document.getElementById("pricingCurrencyLabel");
const pricePerLessonLabel = document.getElementById("pricePerLessonLabel");
const fourWeekPackageLabel = document.getElementById("fourWeekPackageLabel");

if (pricingTitle) pricingTitle.textContent = t.pricingTitle;
if (pricingCountryLabel) pricingCountryLabel.textContent = t.pricingCountry + ":";
if (pricingCurrencyLabel) pricingCurrencyLabel.textContent = t.pricingCurrency + ":";
if (pricePerLessonLabel) pricePerLessonLabel.textContent = t.pricePerLesson + ":";
if (fourWeekPackageLabel) fourWeekPackageLabel.textContent = t.fourWeekPackage + ":";


  // -------------------------
  // Course title
  // -------------------------

  if (selectedLanguage && enrollmentTitle) {

    
const courseLanguageNames = {
  es: {
    English: "inglés",
    Spanish: "español",
    Portuguese: "portugués",
    French: "francés"
  },
  pt: {
    English: "inglês",
    Spanish: "espanhol",
    Portuguese: "português",
    French: "francês"
  },
  zh: {
    English: "英语",
    Spanish: "西班牙语",
    Portuguese: "葡萄牙语",
    French: "法语"
  },
  fr: {
    English: "anglais",
    Spanish: "espagnol",
    Portuguese: "portugais",
    French: "français"
  }
};

const translatedCourseLanguage =
  courseLanguageNames[currentLanguage]?.[selectedLanguage] ||
  selectedLanguage;


    enrollmentTitle.textContent =
      t.title.replace("{language}", translatedCourseLanguage);
  }


  // -------------------------
  // Learning goal placeholder
  // -------------------------

  if (learningGoal) {
    learningGoal.placeholder = t.learningPlaceholder;
  }

  // Translate form placeholders

const placeholders = document.querySelectorAll("[data-i18n-placeholder]");

placeholders.forEach(function(element) {
  const key = element.getAttribute("data-i18n-placeholder");

  if (t[key]) {
    element.placeholder = t[key];
  }
});


// -------------------------
// Language dropdown
// -------------------------

if (languageChoice) {
  languageChoice.options[0].textContent = t.selectLanguage;
  languageChoice.options[1].textContent = t.english;
  languageChoice.options[2].textContent = t.spanish;
  languageChoice.options[3].textContent = t.portuguese;
  languageChoice.options[4].textContent = t.french;
}


// -------------------------
// Level dropdown
// -------------------------

if (currentLevel) {
  currentLevel.options[0].textContent = t.selectLevel;
  currentLevel.options[1].textContent = t.completeBeginner;
  currentLevel.options[2].textContent = t.beginner;
  currentLevel.options[3].textContent = t.intermediate;
  currentLevel.options[4].textContent = t.advanced;
}


// -------------------------
// Country
// -------------------------

if (countryLabel) {
  countryLabel.textContent = t.countryLabel;
}

if (studentCountry) {
  studentCountry.options[0].textContent = t.selectCountry;
}


// -------------------------
// Coaching type
// -------------------------

if (coachingTypeLabel) {
  coachingTypeLabel.textContent = t.coachingTypeLabel;
}

if (coachingType) {
  coachingType.options[0].textContent = t.selectCoachingType;
  coachingType.options[1].textContent = t.generalCoaching;
  coachingType.options[2].textContent = t.businessCoaching;
  coachingType.options[3].textContent = t.personalizedCoaching;
}


// -------------------------
// Lesson frequency
// -------------------------

if (frequencyLabel) {
  frequencyLabel.textContent = t.frequencyLabel;
}

if (lessonFrequency) {
  lessonFrequency.options[0].textContent = t.selectFrequency;
  lessonFrequency.options[1].textContent = t.onceWeekly;
  lessonFrequency.options[2].textContent = t.twiceWeekly;
  lessonFrequency.options[3].textContent = t.threeWeekly;
  lessonFrequency.options[4].textContent = t.fourPlusWeekly;
}

} // closes translateEnrollmentPage()

translateEnrollmentPage();
console.log("Website language:", localStorage.getItem("language"));
console.log("Enrollment translations:", enrollmentTranslations[localStorage.getItem("language")]);

// Update enrollment translations when language changes
const enrollmentLanguageSwitcher = document.getElementById("languageSwitcher");

if (enrollmentLanguageSwitcher) {
  enrollmentLanguageSwitcher.addEventListener("change", function () {
    localStorage.setItem("language", this.value);
    translateEnrollmentPage();
 if (typeof updateSulanPricing === "function") {
      updateSulanPricing();
    }
    
  });
}
// --------------------------------------------------
// Automatically select language from course page
// --------------------------------------------------

if (selectedLanguage && languageChoice) {
  languageChoice.value = selectedLanguage;
}


// --------------------------------------------------
// Submit application to Formspree
// --------------------------------------------------

if (enrollmentForm) {

  enrollmentForm.addEventListener("submit", async function (event) {

    event.preventDefault();

        const wantsFreeTrial = document.getElementById("freeTrialYes").checked;

    if (wantsFreeTrial && (!trialDateInput.value || !trialTimeInput.value)) {
      alert("Please select a date and time for your free trial lesson.");
      return;
    }

    const submitButton =
      enrollmentForm.querySelector('button[type="submit"]');

    submitButton.disabled = true;
    submitButton.textContent = "Submitting...";

    const formData =
      new FormData(enrollmentForm);

    try {

      const response = await fetch(
        enrollmentForm.action,
        {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json"
          }
        }
      );


      if (response.ok) {

        enrollmentForm.style.display = "none";

        enrollmentSuccess.classList.add("show");

      } else {

        submitButton.disabled = false;

        submitButton.textContent =
          "Submit Application";

        alert(
          "Something went wrong. Please try again."
        );

      }

    } catch (error) {

      submitButton.disabled = false;

      submitButton.textContent =
        "Submit Application";

      alert(
        "Unable to submit the application. Please check your connection and try again."
      );

    }

  });
}

// ==================================================
// FREE TRIAL BOOKING CALENDAR
// ==================================================

const calendarDays = document.getElementById("calendarDays");
const calendarMonth = document.getElementById("calendarMonth");
const previousMonthBtn = document.getElementById("previousMonth");
const nextMonthBtn = document.getElementById("nextMonth");

const trialTimeSlots = document.getElementById("trialTimeSlots");
const selectedDateLabel = document.getElementById("selectedDateLabel");
const studentTimezone = document.getElementById("studentTimezone");

const trialDateInput = document.getElementById("trialDate");
const trialTimeInput = document.getElementById("trialTime");
const trialTimezoneInput = document.getElementById("trialTimezone");

const trialSelectionText = document.getElementById("trialSelectionText");


// --------------------------------------------------
// STUDENT TIMEZONE
// --------------------------------------------------

const detectedTimezone =
  Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";

if (studentTimezone) {
  studentTimezone.textContent = detectedTimezone;
}

if (trialTimezoneInput) {
  trialTimezoneInput.value = detectedTimezone;
}


// --------------------------------------------------
// CALENDAR STATE
// --------------------------------------------------

const today = new Date();

today.setHours(0, 0, 0, 0);

let displayedYear = today.getFullYear();
let displayedMonth = today.getMonth();

let selectedTrialDate = null;
let selectedTrialTime = null;


function getTemporaryAvailability(date) {

  const day = date.getDay();
  const slots = [];

  // Sunday = unavailable
  if (day === 0) {
    return [];
  }

  // Saturday = 12:00 PM to midnight
  // Last 30-minute trial begins at 11:30 PM
  if (day === 6) {

    for (let hour = 12; hour < 24; hour++) {
      slots.push(
        `${String(hour).padStart(2, "0")}:00`,
        `${String(hour).padStart(2, "0")}:30`
      );
    }

    return slots;
  }

  // Monday-Friday = 5:00 AM to 5:00 PM
  // Last 30-minute trial begins at 4:30 PM
  for (let hour = 5; hour < 17; hour++) {
    slots.push(
      `${String(hour).padStart(2, "0")}:00`,
      `${String(hour).padStart(2, "0")}:30`
    );
  }

  return slots;
}



// --------------------------------------------------
// FORMAT MONTH
// --------------------------------------------------

function formatCalendarMonth(year, month) {

  const date = new Date(year, month, 1);

  return new Intl.DateTimeFormat(
    localStorage.getItem("language") || "en",
    {
      month: "long",
      year: "numeric"
    }
  ).format(date);
}


// --------------------------------------------------
// FORMAT DATE
// --------------------------------------------------

function formatSelectedDate(date) {

  return new Intl.DateTimeFormat(
    localStorage.getItem("language") || "en",
    {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric"
    }
  ).format(date);
}


// --------------------------------------------------
// FORMAT TIME
// --------------------------------------------------

function formatTrialTime(time) {

  const [hour, minute] = time.split(":");

  const date = new Date();

  date.setHours(
    Number(hour),
    Number(minute),
    0,
    0
  );

  return new Intl.DateTimeFormat(
    localStorage.getItem("language") || "en",
    {
      hour: "numeric",
      minute: "2-digit"
    }
  ).format(date);
}


// --------------------------------------------------
// CREATE CALENDAR
// --------------------------------------------------

function renderTrialCalendar() {

  if (!calendarDays || !calendarMonth) {
    return;
  }

  calendarDays.innerHTML = "";

  calendarMonth.textContent =
    formatCalendarMonth(displayedYear, displayedMonth);


  const firstDay =
    new Date(displayedYear, displayedMonth, 1);

  const lastDay =
    new Date(displayedYear, displayedMonth + 1, 0);

  const daysInMonth =
    lastDay.getDate();


  // Convert Sunday-first JS numbering
  // to Monday-first calendar numbering.

  let startingPosition = firstDay.getDay();

  startingPosition =
    startingPosition === 0
      ? 6
      : startingPosition - 1;


  // Empty spaces before day 1

  for (let i = 0; i < startingPosition; i++) {

    const emptyDay =
      document.createElement("div");

    emptyDay.className =
      "calendar-day empty";

    calendarDays.appendChild(emptyDay);
  }


  // Actual month days

  for (let dayNumber = 1; dayNumber <= daysInMonth; dayNumber++) {

    const date =
      new Date(
        displayedYear,
        displayedMonth,
        dayNumber
      );

    date.setHours(0, 0, 0, 0);


    const dayButton =
      document.createElement("button");

    dayButton.type = "button";
    dayButton.className = "calendar-day";
    dayButton.textContent = dayNumber;


    const availability =
      getTemporaryAvailability(date);


    // Past date

    if (date < today) {

      dayButton.classList.add("unavailable");
      dayButton.disabled = true;

    }

    // No availability

    else if (availability.length === 0) {

      dayButton.classList.add("unavailable");
      dayButton.disabled = true;

    }

    // Available

    else {

      dayButton.classList.add("available");

      dayButton.addEventListener(
        "click",
        function () {

          selectTrialDate(date);

        }
      );

    }


    // Keep selected day highlighted

    if (
      selectedTrialDate &&
      selectedTrialDate.getFullYear() === date.getFullYear() &&
      selectedTrialDate.getMonth() === date.getMonth() &&
      selectedTrialDate.getDate() === date.getDate()
    ) {

      dayButton.classList.add("selected");

    }


    calendarDays.appendChild(dayButton);
  }

}


// --------------------------------------------------
// SELECT DATE
// --------------------------------------------------

function selectTrialDate(date) {

  selectedTrialDate =
    new Date(date);

  selectedTrialTime = null;


  if (trialDateInput) {

    const year =
      selectedTrialDate.getFullYear();

    const month =
      String(
        selectedTrialDate.getMonth() + 1
      ).padStart(2, "0");

    const day =
      String(
        selectedTrialDate.getDate()
      ).padStart(2, "0");


    trialDateInput.value =
      `${year}-${month}-${day}`;

  }


  if (trialTimeInput) {
    trialTimeInput.value = "";
  }


  if (selectedDateLabel) {

    selectedDateLabel.textContent =
      formatSelectedDate(selectedTrialDate);

  }


  if (trialSelectionText) {

    trialSelectionText.textContent =
      "No time selected";

  }


  renderTrialCalendar();
  renderTrialTimes();

}


// --------------------------------------------------
// RENDER AVAILABLE TIMES
// --------------------------------------------------

function renderTrialTimes() {

  if (!trialTimeSlots || !selectedTrialDate) {
    return;
  }


  trialTimeSlots.innerHTML = "";


  const availableTimes =
    getTemporaryAvailability(
      selectedTrialDate
    );


  availableTimes.forEach(function (time) {

    const timeButton =
      document.createElement("button");

    timeButton.type = "button";

    timeButton.className =
      "trial-time-slot";

    timeButton.textContent =
      formatTrialTime(time);


    timeButton.addEventListener(
      "click",
      function () {

        selectTrialTime(
          time,
          timeButton
        );

      }
    );


    trialTimeSlots.appendChild(
      timeButton
    );

  });

}


// --------------------------------------------------
// SELECT TIME
// --------------------------------------------------

function selectTrialTime(time, clickedButton) {

  selectedTrialTime = time;


  document
    .querySelectorAll(".trial-time-slot")
    .forEach(function (button) {

      button.classList.remove("selected");

    });


  clickedButton.classList.add("selected");


  if (trialTimeInput) {
    trialTimeInput.value = time;
  }


  if (
    trialSelectionText &&
    selectedTrialDate
  ) {

    trialSelectionText.textContent =
      `${formatSelectedDate(selectedTrialDate)} · ${formatTrialTime(time)}`;

  }

}


// --------------------------------------------------
// PREVIOUS MONTH
// --------------------------------------------------

if (previousMonthBtn) {

  previousMonthBtn.addEventListener(
    "click",
    function () {

      const previousMonthDate =
        new Date(
          displayedYear,
          displayedMonth - 1,
          1
        );


      // Don't navigate to months
      // completely before the current month.

      const currentMonthStart =
        new Date(
          today.getFullYear(),
          today.getMonth(),
          1
        );


      if (previousMonthDate < currentMonthStart) {
        return;
      }


      displayedMonth--;

      if (displayedMonth < 0) {

        displayedMonth = 11;
        displayedYear--;

      }


      renderTrialCalendar();

    }
  );

}


// --------------------------------------------------
// NEXT MONTH
// --------------------------------------------------

if (nextMonthBtn) {

  nextMonthBtn.addEventListener(
    "click",
    function () {

      displayedMonth++;

      if (displayedMonth > 11) {

        displayedMonth = 0;
        displayedYear++;

      }


      renderTrialCalendar();

    }
  );

}


// --------------------------------------------------
// INITIAL RENDER
// --------------------------------------------------

renderTrialCalendar();

// =========================
// OPTIONAL FREE TRIAL
// =========================

function unlockTrialBooking() {
  if (!trialBooking) return;

  trialBooking.classList.remove("trial-booking-locked");
  if (trialTimezoneInput) {
  trialTimezoneInput.value = detectedTimezone;
}
}

function lockTrialBooking() {
  if (!trialBooking) return;

  trialBooking.classList.add("trial-booking-locked");

  // Clear any previously selected booking
  if (trialDateInput) trialDateInput.value = "";
  if (trialTimeInput) trialTimeInput.value = "";
  if (trialTimezoneInput) trialTimezoneInput.value = "";

  // Clear selected time-slot styling
  document.querySelectorAll(".trial-time-slot").forEach((slot) => {
    slot.classList.remove("selected");
  });

  // Reset selected booking text
  const trialSelectionText =
    document.getElementById("trialSelectionText");

  if (trialSelectionText) {
    trialSelectionText.textContent = "No time selected";
  }
}

if (freeTrialYes && freeTrialNo && trialBooking) {

  freeTrialYes.addEventListener("change", function () {
    if (this.checked) {
      unlockTrialBooking();
    }
  });

  freeTrialNo.addEventListener("change", function () {
    if (this.checked) {
      lockTrialBooking();
    }
  });

}

// =====================================
// SULAN PRICING FORM INTEGRATION
// =====================================

const pricingCountry = document.getElementById("pricingCountry");
const pricingCurrency = document.getElementById("pricingCurrency");
const pricePerLessonDisplay = document.getElementById("pricePerLesson");
const fourWeekPriceDisplay = document.getElementById("fourWeekPrice");
const pricingStatus = document.getElementById("pricingStatus");
const exchangeRateDateDisplay = document.getElementById("exchangeRateDate");

const applicationCurrency = document.getElementById("applicationCurrency");
const applicationPricePerLesson = document.getElementById("applicationPricePerLesson");
const applicationPackagePrice = document.getElementById("applicationPackagePrice");
const applicationPricingType = document.getElementById("applicationPricingType");
const applicationExchangeRateDate = document.getElementById("applicationExchangeRateDate");



async function updateSulanPricing() {
  const country = studentCountry?.value;
  const frequency = lessonFrequency?.value;

  const language = localStorage.getItem("language") || "en";
  

  const t =
    enrollmentTranslations[language] ||
    enrollmentTranslations.en;

    console.log("Pricing language:", language);
console.log("Pricing translations:", t);

  if (!country) {
    pricingCountry.textContent = t.selectCountry;
    pricingCurrency.textContent = "--";
    pricePerLessonDisplay.textContent = t.requestQuote;
    fourWeekPriceDisplay.textContent = t.requestQuote;
    pricingStatus.textContent = t.selectPricingOptions;
    exchangeRateDateDisplay.textContent = "";
    applicationCurrency.value = "";
applicationPricePerLesson.value = "";
applicationPackagePrice.value = "";
applicationPricingType.value = "";
applicationExchangeRateDate.value = "";
    return;
  }

  const currency = getSelectedCurrency(country);

  if (!currency) {
    pricingCountry.textContent = country;
    pricingCurrency.textContent = t.requestQuote;
    pricePerLessonDisplay.textContent = t.requestQuote;
    fourWeekPriceDisplay.textContent = t.requestQuote;
    pricingStatus.textContent = t.requestQuote;

    applicationCurrency.value = "";
    applicationPricePerLesson.value = "";
    applicationPackagePrice.value = "";
    applicationPricingType.value = "";
    applicationExchangeRateDate.value = "";
    return;
  }

  pricingCountry.textContent = country;
  pricingCurrency.textContent = currency;
  pricingStatus.textContent = t.calculatingPricing;

  try {
    const rates = await getExchangeRates();

    const price = calculateLessonPrice(country, currency, rates);
    const packagePrice = calculatePackagePrice(price, frequency);

    pricePerLessonDisplay.textContent =
      price === null ? t.requestQuote : formatPrice(price, currency);

    fourWeekPriceDisplay.textContent =
      packagePrice === null ? t.requestQuote : formatPrice(packagePrice, currency);

    const isRegionalPrice =
      Object.prototype.hasOwnProperty.call(SULAN_PRICING.regionalPrices, country) ||
      Object.prototype.hasOwnProperty.call(SULAN_PRICING.currencyPrices, currency);

    pricingStatus.textContent =
      price === null
        ? t.requestQuote
        : isRegionalPrice
          ? t.confirmedRegionalPricing
          : t.estimatedPricing;

    const rateData = localStorage.getItem("sulan_exchange_rates");
    const parsedRateData = rateData ? JSON.parse(rateData) : null;
    const parsedRateDate = parsedRateData?.rateDate || "";

    exchangeRateDateDisplay.textContent =
      parsedRateDate
        ? `${t.exchangeRateDate}: ${parsedRateDate}`
        : "";

    applicationCurrency.value = currency;
    applicationPricePerLesson.value = price ?? "";
    applicationPackagePrice.value = packagePrice ?? "";
    applicationPricingType.value =
      isRegionalPrice ? "Confirmed regional price" : "Estimated converted price";
    applicationExchangeRateDate.value = parsedRateDate;

  } catch (error) {
    console.error("Pricing error:", error);

    pricingStatus.textContent = t.pricingUnavailable;

    applicationCurrency.value = "";
    applicationPricePerLesson.value = "";
    applicationPackagePrice.value = "";
    applicationPricingType.value = "";
    applicationExchangeRateDate.value = "";
  }
}

  // Pricing event listeners
studentCountry?.addEventListener("change", updateSulanPricing);
lessonFrequency?.addEventListener("change", updateSulanPricing);

// Initial pricing display
updateSulanPricing();


