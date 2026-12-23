const doctors = [
  {
    name: "Сергеева (Зуева) Маргарита Валерьевна",
    role: "Врач-косметолог, дерматолог",
    photo: "assets/images/doctors/doctor-1.jpg",
    text: [
      "Специалист занимается эстетической косметологией, дерматологией и индивидуальным подбором процедур для пациентов.",
      "В работе уделяет внимание безопасности, состоянию кожи, противопоказаниям и естественному результату.",
      "Проводит консультации, составляет план процедур и сопровождает пациента на всех этапах лечения и ухода.",
      "Регулярно повышает квалификацию и использует современные методики эстетической медицины.",
    ],
    certificates: [
      "assets/images/certificates/doctor-1/cert-1.jpg",
      "assets/images/certificates/doctor-1/cert-2.jpg",
      "assets/images/certificates/doctor-1/cert-3.jpg",
      "assets/images/certificates/doctor-1/cert-4.jpg",
      "assets/images/certificates/doctor-1/cert-5.jpg",
      "assets/images/certificates/doctor-1/cert-6.jpg",
      "assets/images/certificates/doctor-1/cert-7.jpg",
      "assets/images/certificates/doctor-1/cert-8.jpg",
      "assets/images/certificates/doctor-1/cert-9.jpg",
    ],
  },
  {
    name: "Медведева Марина Алексеевна",
    role: "Врач-косметолог, дерматолог",
    photo: "assets/images/doctors/doctor-2.jpg",
    text: [
      "2019г. с отличием окончила Курский Государственный Медицинский Университет лечебный факультет. Специализация — «Врач-лечебник»",
      "2021г. Клиническая ординатура на базе КГМУ по специальности «Дерматовенерология»; Специализация – «Врач дерматолог».",
      "2021г. Первичная специализация по специальности «Косметология». Специализация - «Врач косметолог».",
    ],
    certificates: [
      "assets/images/certificates/doctor-2/cert-1.jpg",
      "assets/images/certificates/doctor-2/cert-2.jpg",
      "assets/images/certificates/doctor-2/cert-3.jpg",
    ],
  },
  {
    name: "Королёва Ольга Олеговна",
    role: "Врач дерматолог-косметолог",
    photo: "assets/images/doctors/doctor-3.jpg",
    text: [
      "Специалист работает с эстетическими процедурами и программами улучшения качества кожи.",
      "Подбирает процедуры индивидуально, учитывая особенности кожи, возрастные изменения и пожелания пациента.",
      "В работе придерживается аккуратного и профессионального подхода.",
    ],
    certificates: [
      "assets/images/certificates/doctor-3/cert-1.jpg",
    ],
  },
  {
    name: "Гудожникова Анна Алексеевна",
    role: "Эстетист",
    photo: "assets/images/doctors/doctor-4.jpg",
    text: [
      "Окончила Государственное бюджетное образовательное учреждение высшего профессионального образования Курский государственный медицинский университет Министерства здравоохранения Российской Федерации г. Курск в 2016 году по специальности Фармацевт.",
      "В Частном образовательном учреждении дополнительного профессионального образования учебном центре Леди Виктори присвоена квалификация Косметик-эстетист в 2020г.",
    ],
    certificates: [
      "assets/images/certificates/doctor-4/cert-1.jpg",
      "assets/images/certificates/doctor-4/cert-2.jpg",
      "assets/images/certificates/doctor-4/cert-3.jpg",
    ],
  },
  {
    name: "Макарова (Соболева) Анна Сергеевна",
    role: "Врач-косметолог, дерматолог",
    photo: "assets/images/doctors/doctor-5.jpg",
    text: [
      "2013- 2019 г. - Курский Государственный Медицинский Университет программа «Лечебное дело»",
      "2019-2021 ординатура по профилю «Дерматовенерология» на базе КГМУ",
      "В 2021 профессиональная переподготовка по программе «Косметология» в АНО ДПО «Институт косметологии, эстетической медицины и визажного искусства-Дом Русской Косметики»",
      "В 2024 году заграничная стажировка по инъекционной косметологии от компании Vivacy",
    ],
    certificates: [
      "assets/images/certificates/doctor-5/cert-1.jpg",
      "assets/images/certificates/doctor-5/cert-2.jpg",
      "assets/images/certificates/doctor-5/cert-3.jpg",
    ],
  },
  {
    name: "Карцева Анна Алексеевна",
    role: "Косметолог-эстетист",
    photo: "assets/images/doctors/doctor-6.jpg",
    text: [
      "Анна Алексеевна является специалистом со средним медицинским образованием и в сентябре 2022 года она прошла подготовку и получила диплом косметолога-эстетиста.",
      "Данный специалист регулярно посещает обучающие семинары передовых космецевтических компаний, поэтому в своей практике она применяет только самые современные и востребованные методики.",
      "Позднее данный специалист прошел обучение по массажным техникам. Ее «коронная процедура» - дренажный и лифтинговый массажи лица. За плечами Анны Алексеевны огромный багаж семинаров по дренажным техникам, последний из которых курс практического обучения массажу у Баранчиковой Елены г.Москва.",
      "Кроме перечисленного выше, Анна Алексеевна выполняет профессиональные чистки, химические пилинги и профессиональный уход ."
    ],
    certificates: [
      "assets/images/certificates/doctor-6/cert-1.jpg",
      "assets/images/certificates/doctor-6/cert-2.jpg",
      "assets/images/certificates/doctor-6/cert-3.jpg",
      "assets/images/certificates/doctor-6/cert-4.jpg",
      "assets/images/certificates/doctor-6/cert-5.jpg",
      "assets/images/certificates/doctor-6/cert-6.jpg",
    ],
  },
  {
    name: "Исмаилова Эльвира Хандулаевна",
    role: "Врач дерматолог, миколог, косметолог",
    photo: "assets/images/doctors/doctor-7.jpg",
   text: [
  "<b>Образование</b>\n• 2015 год — Курский государственный медицинский университет, педиатрия.\n• 2016 год — Курский государственный медицинский университет, дерматовенерология.",

  "<b>Дополнительное образование</b>\n• Сертификат дерматовенеролога 2016 года.\n• Международный дерматологический форум «Актуальные вопросы дерматологии, онкологии, эстетической и интегративной медицины», «Терапия изотретиноином. Современные тренды».\n• Конференция «Тонкие нюансы ведения пациентов с розацеа».\n• Конференция «Применение ГИБПТ в лечении бляшечного псориаза, среднетяжёлой и тяжёлой степени активного псориатического артрита».",

  "Специалист широкого профиля. Занимается диагностикой и лечением заболеваний кожи, ногтей, волосистой части головы, в том числе экземы, розацеа, себореи, онихомикозов, дерматомикозов, псориаза, дерматита, акне.",

  "Имеет большой опыт работы в назначении системных ретиноидов при тяжёлых и среднетяжёлых формах акне, а также розацеа, себорейного и периорального дерматитов.",

  "Имеет опыт ведения пациентов, страдающих распространёнными формами псориаза. Лечение врачом подбирается индивидуально. Применяет новейшие методики терапии в лечении данного заболевания.",
],
    certificates: [
      "assets/images/certificates/doctor-7/cert-1.jpg",
      "assets/images/certificates/doctor-7/cert-2.jpg",
      "assets/images/certificates/doctor-7/cert-3.jpg",
      "assets/images/certificates/doctor-7/cert-4.jpg",
      "assets/images/certificates/doctor-7/cert-5.jpg",
      "assets/images/certificates/doctor-7/cert-6.jpg",
      "assets/images/certificates/doctor-7/cert-7.jpg",
      "assets/images/certificates/doctor-7/cert-8.jpg",
      "assets/images/certificates/doctor-7/cert-9.jpg",
      "assets/images/certificates/doctor-7/cert-10.jpg",
    ],
  },
  {
    name: "Кондаурова Анастасия Юрьевна",
    role: "Врач-ординатор",
    photo: "assets/images/doctors/doctor-8.jpg",
    text: [
      "В 2024 году окончила Курский Государственный Медицинский Университет – факультет «Педиатрия».",
      "В данный момент врач-ординатор 2 года обучения по специальности «Дерматовенерология».",
      "В Частном образовательном учреждении дополнительного профессионального образования в учебном центре Леди Виктори присвоена квалификация косметик-эстетист в 2024 году.",
    ],
    certificates: [
      "assets/images/certificates/doctor-8/cert-1.jpg",
      "assets/images/certificates/doctor-8/cert-2.jpg",
    ],
  },
];

const params = new URLSearchParams(window.location.search);
const doctorId = Number(params.get("id"));
const doctor = doctors[doctorId] || doctors[0];

const doctorName = document.getElementById("doctorName");
const doctorRole = document.getElementById("doctorRole");
const doctorPhoto = document.getElementById("doctorPhoto");
const doctorText = document.getElementById("doctorText");
const doctorCertificates = document.getElementById("doctorCertificates");
const certificatesEmpty = document.getElementById("certificatesEmpty");

document.title = `${doctor.name} — С7`;

doctorName.textContent = doctor.name;
doctorRole.textContent = doctor.role;
doctorPhoto.src = doctor.photo;
doctorPhoto.alt = doctor.name;

doctorText.innerHTML = doctor.text.map((item) => `<p>${item}</p>`).join("");

function checkCertificates() {
  const visibleCards = doctorCertificates.querySelectorAll(".certificate-card");

  certificatesEmpty.style.display = visibleCards.length ? "none" : "block";
}

let currentCertificateIndex = 0;

const certificateModal = document.getElementById("certificateModal");
const certificateModalImage = document.getElementById("certificateModalImage");
const certificateModalClose = document.querySelector(".certificate-modal-close");
const certificateModalPrev = document.querySelector(".certificate-modal-prev");
const certificateModalNext = document.querySelector(".certificate-modal-next");

function openCertificate(index) {
  currentCertificateIndex = index;

  certificateModalImage.src = doctor.certificates[currentCertificateIndex];
  certificateModalImage.alt = `Сертификат ${currentCertificateIndex + 1} — ${doctor.name}`;

  certificateModal.classList.add("open");
  certificateModal.setAttribute("aria-hidden", "false");

  document.body.classList.add("no-scroll");
}

function closeCertificate() {
  certificateModal.classList.remove("open");
  certificateModal.setAttribute("aria-hidden", "true");

  certificateModalImage.src = "";

  document.body.classList.remove("no-scroll");
}

function showPrevCertificate() {
  currentCertificateIndex =
    currentCertificateIndex === 0
      ? doctor.certificates.length - 1
      : currentCertificateIndex - 1;

  certificateModalImage.src = doctor.certificates[currentCertificateIndex];
  certificateModalImage.alt = `Сертификат ${currentCertificateIndex + 1} — ${doctor.name}`;
}

function showNextCertificate() {
  currentCertificateIndex =
    currentCertificateIndex === doctor.certificates.length - 1
      ? 0
      : currentCertificateIndex + 1;

  certificateModalImage.src = doctor.certificates[currentCertificateIndex];
  certificateModalImage.alt = `Сертификат ${currentCertificateIndex + 1} — ${doctor.name}`;
}

doctor.certificates.forEach((path, index) => {
  const card = document.createElement("button");
  card.className = "certificate-card";
  card.type = "button";
  card.setAttribute("aria-label", `Открыть сертификат ${index + 1}`);

  const image = document.createElement("img");
  image.src = path;
  image.alt = `Сертификат ${index + 1} — ${doctor.name}`;

  image.addEventListener("error", () => {
    card.remove();
    checkCertificates();
  });

  card.addEventListener("click", () => {
    openCertificate(index);
  });

  card.append(image);
  doctorCertificates.append(card);
});

certificateModalClose?.addEventListener("click", closeCertificate);
certificateModalPrev?.addEventListener("click", showPrevCertificate);
certificateModalNext?.addEventListener("click", showNextCertificate);

certificateModal?.addEventListener("click", (event) => {
  if (event.target === certificateModal) {
    closeCertificate();
  }
});

document.addEventListener("keydown", (event) => {
  if (!certificateModal.classList.contains("open")) return;

  if (event.key === "Escape") {
    closeCertificate();
  }

  if (event.key === "ArrowLeft") {
    showPrevCertificate();
  }

  if (event.key === "ArrowRight") {
    showNextCertificate();
  }
});

checkCertificates();

const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav");

burger?.addEventListener("click", () => {
  nav?.classList.toggle("is-open");

  const isOpen = nav?.classList.contains("is-open");
  burger.setAttribute("aria-expanded", String(isOpen));
});