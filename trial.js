const trialForm = document.getElementById("trialForm");
const trialSuccess = document.getElementById("trialSuccess");
const trialLanguage = document.getElementById("languageChoice");

const params = new URLSearchParams(window.location.search);
const selectedLanguage = params.get("language");


// Detect children's bookings
const isChildBooking = params.get("type") === "child";


if (isChildBooking) {
  document.querySelectorAll(".child-only").forEach(field => {
    field.hidden = false;

    field.querySelectorAll("input").forEach(input => {
      input.required = true;
    });
  });

  document.querySelectorAll(".adult-language-option").forEach(option => {
  option.remove();
});
  document.querySelectorAll(".child-language-option").forEach(option => {
    option.hidden = false;
  });
  document.querySelector('label[for="studentName"]').textContent = "Parent/Guardian Name";
  document.getElementById("studentCountry").value = "Nigeria";
  document.querySelector('label[for="studentEmail"]').textContent = "Parent/Guardian Email";
  document.querySelector('label[for="languageChoice"]').textContent = "Which language would you like your child to learn?";
  document.querySelector('label[for="currentLevel"]').textContent = "What is your child's current language level?";
  document.querySelector(".trial-booking-header h2").textContent = "Choose a Convenient Lesson Time";
  document.querySelector(".language-menu")?.setAttribute("hidden", "");
}



const dateLocales = {
  en: "en-US",
  es: "es-ES",
  pt: "pt-PT",
  fr: "fr-FR",
  zh: "zh-CN"
};

let currentDate = new Date();
let selectedDate = null;
let selectedTime = null;

const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

function getCurrentLanguage() {
  return localStorage.getItem("language") || "en";
}

function getTrialTranslations() {
  const language = getCurrentLanguage();
  return translations[language] || translations.en;
}

function getTrialLocale() {
  const language = getCurrentLanguage();
  return dateLocales[language] || dateLocales.en;
}

// Preselect course language from URL
if (selectedLanguage && trialLanguage) {
  trialLanguage.value = selectedLanguage;
}

// Display timezone
const timezoneDisplay = document.getElementById("studentTimezone");

if (timezoneDisplay) {
  timezoneDisplay.textContent = userTimezone;
}

// Temporary availability rules
function getTemporaryAvailability(date) {
  const day = date.getDay();

  if (day === 0) return [];

  const startHour = day === 6 ? 12 : 5;
  const endHour = day === 6 ? 24 : 17;

  const slots = [];

  for (let hour = startHour; hour < endHour; hour++) {
    slots.push(`${String(hour).padStart(2, "0")}:00`);
    slots.push(`${String(hour).padStart(2, "0")}:30`);
  }

  return slots;
}

// Date formatting
function formatCalendarMonth(date) {
  return new Intl.DateTimeFormat(getTrialLocale(), {
    month: "long",
    year: "numeric"
  }).format(date);
}

function formatSelectedDate(date) {
  return new Intl.DateTimeFormat(getTrialLocale(), {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);
}

function formatTrialTime(time) {
  const [hours, minutes] = time.split(":").map(Number);

  const date = new Date();
  date.setHours(hours, minutes, 0, 0);

  return new Intl.DateTimeFormat(getTrialLocale(), {
    hour: "numeric",
    minute: "2-digit"
  }).format(date);
}

// Render calendar
function renderTrialCalendar() {
  const calendarDays = document.getElementById("calendarDays");
  const calendarMonth = document.getElementById("calendarMonth");

  if (!calendarDays || !calendarMonth) return;

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  calendarMonth.textContent = formatCalendarMonth(currentDate);
  calendarDays.innerHTML = "";

  // Monday-first calendar layout
  const firstDay = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  for (let i = 0; i < firstDay; i++) {
    const emptyCell = document.createElement("div");
    emptyCell.className = "calendar-empty";
    calendarDays.appendChild(emptyCell);
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);

    const dateString =
      `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "calendar-date";
    button.textContent = day;

    if (date < today || getTemporaryAvailability(date).length === 0) {
      button.disabled = true;
      button.classList.add("unavailable");
    }

    if (selectedDate === dateString) {
      button.classList.add("selected");
    }

    button.addEventListener("click", () => {
      selectTrialDate(dateString);
    });

    calendarDays.appendChild(button);
  }

  updateSelectedDateDisplay();
}

// Selected date display
function updateSelectedDateDisplay() {
  const selectedDateLabel = document.getElementById("selectedDateLabel");

  if (!selectedDateLabel) return;

  const t = getTrialTranslations();

  if (!selectedDate) {
    selectedDateLabel.textContent = t.selectDateFirst || "";
    return;
  }

  const [year, month, day] = selectedDate.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  selectedDateLabel.textContent = formatSelectedDate(date);
}

// Select date
function selectTrialDate(dateString) {
  selectedDate = dateString;
  selectedTime = null;

  document.getElementById("trialDate").value = selectedDate;
  document.getElementById("trialTime").value = "";

  renderTrialCalendar();
  renderTrialTimes();
  updateTrialSummary();
}

// Render available times
function renderTrialTimes() {
  const timeSlots = document.getElementById("trialTimeSlots");

  if (!timeSlots) return;

  timeSlots.innerHTML = "";

  if (!selectedDate) return;

  const [year, month, day] = selectedDate.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  const slots = getTemporaryAvailability(date);

  slots.forEach(time => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "time-slot";
    button.textContent = formatTrialTime(time);

    if (selectedTime === time) {
      button.classList.add("selected");
    }

    button.addEventListener("click", () => {
      selectTrialTime(time);
    });

    timeSlots.appendChild(button);
  });
}

// Select time
function selectTrialTime(time) {
  selectedTime = time;

  document.getElementById("trialTime").value = selectedTime;

  renderTrialTimes();
  updateTrialSummary();
}

// Update trial summary
function updateTrialSummary() {
  const summary = document.getElementById("trialSelectionText");

  if (!summary) return;

  const t = getTrialTranslations();

  if (!selectedDate || !selectedTime) {
    summary.textContent = t.noTimeSelected || "";
    return;
  }

  const [year, month, day] = selectedDate.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  summary.textContent =
    `${formatSelectedDate(date)} — ${formatTrialTime(selectedTime)}`;
}

// Calendar navigation
document.getElementById("previousMonth")?.addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderTrialCalendar();
});

document.getElementById("nextMonth")?.addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderTrialCalendar();
});

// Language change
languageSwitcher?.addEventListener("change", () => {
  renderTrialCalendar();
  renderTrialTimes();
  updateSelectedDateDisplay();
  updateTrialSummary();
});

// Initial rendering
document.getElementById("trialTimezone").value = userTimezone;

renderTrialCalendar();
renderTrialTimes();
updateTrialSummary();

// Form submission
trialForm?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const t = getTrialTranslations();

  if (!selectedDate || !selectedTime) {
    alert(t.trialSelectDateTimeError);
    return;
  }

  const submitButton = trialForm.querySelector('button[type="submit"]');

  if (!submitButton) return;

  const originalButtonText = submitButton.textContent;

  submitButton.disabled = true;
  submitButton.textContent = t.trialSubmitting;

  const formData = new FormData(trialForm);

  try {
    const response = await fetch("https://formspree.io/f/xgawpkpn", {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json"
      }
    });

    if (response.ok) {
      trialForm.style.display = "none";

      if (trialSuccess) {
        trialSuccess.style.display = "block";
      }
    } else {
      throw new Error("Form submission failed");
    }
  } catch (error) {
    submitButton.disabled = false;
    submitButton.textContent = originalButtonText;

    alert(t.trialSubmissionError);
  }
});