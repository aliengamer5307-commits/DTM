
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const translations = {
  uz: {
    workspace:"ISH MAYDONI",dashboard:"Bosh sahifa",lessons:"Mavzular",practice:"Test ishlash",exam:"DTM imtihoni",results:"Natijalar",personal:"SHAXSIY",settings:"Sozlamalar",
    ready:"Maqsadingizga yaqinlashing!",readyDesc:"Har kuni mashq qiling va natijangizni oshiring.",startNow:"Boshlash →",student:"O‘quvchi",freePlan:"Bepul tarif",
    learningSpace:"SIZNING O‘QUV MAYDONINGIZ",welcome:"Salom, bilimdon! 👋",welcomeDesc:"Bugun yangi bilimlar sari yana bir qadam tashlang.",newTest:"Yangi test",
    yourGoal:"SIZNING MAQSADINGIZ",heroTitle:"Matematikani mukammal o‘rganing.",heroDesc:"Muntazam mashq, aniq tahlil va samarali tayyorgarlik bilan maqsadingizga erishing.",exploreLessons:"Mavzularni ko‘rish",
    testsDone:"Ishlangan testlar",totalTests:"Jami testlar",accuracy:"Aniqlik darajasi",correctAnswers:"To‘g‘ri javoblar",studyTime:"O‘qish vaqti",minutes:"Daqiqa",bestScore:"Eng yaxshi natija",personalRecord:"Shaxsiy rekord",
    quickStart:"Tezkor boshlash",quickDesc:"O‘zingizga mos mashg‘ulotni tanlang.",topicLearning:"Mavzularni o‘rganish",topicLearningDesc:"Nazariya va formulalar",solveTests:"Testlarni yechish",solveTestsDesc:"Bilimingizni sinab ko‘ring",mockExam:"Sinov imtihoni",mockExamDesc:"Vaqt bilan ishlash",
    weeklyProgress:"Haftalik faollik",weeklyDesc:"Testlardagi natijalaringiz",mon:"Du",tue:"Se",wed:"Ch",thu:"Pa",fri:"Ju",sat:"Sh",sun:"Ya",activity:"Faollik",keepGoing:"Davom eting!",
    studyLibrary:"BILIMLAR KUTUBXONASI",allTopics:"Matematika mavzulari",topicsDesc:"Mavzuni tanlang va o‘rganishni boshlang.",searchTopic:"Mavzuni qidirish...",
    practiceZone:"MASHQ MAYDONI",practiceTitle:"Test ishlash",practiceDesc:"Bilimingizni tekshiring va xatolaringiz ustida ishlang.",readyForTest:"Testga tayyormisiz?",chooseTest:"Test savollari sonini tanlang va boshlang.",questions:"savol",startTest:"Testni boshlash →",demoNote:"Namuna savollar. Kitobdagi savollar uchun “Matematika Master” sahifalarini yuklang.",
    previous:"← Oldingi",next:"Keyingi →",examMode:"IMTIHON REJIMI",examTitle:"DTM sinov imtihoni",examDesc:"Haqiqiy imtihon muhitiga o‘xshash sharoitda mashq qiling.",challenge:"O‘ZINGIZNI SINANG",
    examBannerTitle:"Katta maqsadlar katta tayyorgarlikdan boshlanadi.",examBannerDesc:"Taymer bilan test ishlang va yakuniy natijangizni ko‘ring.",examQuestions:"Savollar soni",examDuration:"Ajratilgan vaqt",examReview:"Natija tahlili",
    examReady:"Imtihonni boshlashga tayyormisiz?",examReadyDesc:"Boshlash tugmasini bosing. Vaqt orqaga sanashni boshlaydi.",startExam:"Imtihonni boshlash →",
    yourStatistics:"SIZNING STATISTIKANGIZ",resultsTitle:"Natijalar va tahlil",resultsDesc:"O‘z rivojlanishingizni kuzatib boring.",testHistory:"Testlar tarixi",historyDesc:"Oxirgi ishlangan testlaringiz",
    preferences:"SOZLAMALAR",settingsTitle:"Shaxsiy sozlamalar",settingsDesc:"Platformani o‘zingizga moslang.",language:"Til",languageDesc:"Platforma tilini tanlang",appearance:"Ko‘rinish",appearanceDesc:"Kunduzgi yoki tungi rejim",changeTheme:"Rejimni almashtirish",
    resetData:"Ma’lumotlarni tozalash",resetDesc:"Test tarixi va statistikani o‘chirish",clear:"Tozalash",footerText:"Bilim — eng katta sarmoya.",
    startLesson:"O‘rganish",topics:"mavzu",noResults:"Mavzu topilmadi",question:"Savol",correct:"To‘g‘ri",incorrect:"Noto‘g‘ri",finish:"Natijani ko‘rish",completed:"Test yakunlandi!",score:"Sizning natijangiz",retry:"Qayta ishlash",home:"Bosh sahifa",timeUp:"Vaqt tugadi!",noHistory:"Hali test ishlamagansiz.",confirmReset:"Barcha test tarixi va statistikani o‘chirmoqchimisiz?",resetDone:"Ma’lumotlar tozalandi.",lessonInfo:"Bu bo‘limga kitobdagi nazariya va misollar kiritiladi.",min:"daq",examName:"DTM sinov imtihoni",practiceName:"Oddiy test"
  },
  ru: {
    workspace:"РАБОЧАЯ ЗОНА",dashboard:"Главная",lessons:"Темы",practice:"Тесты",exam:"Экзамен DTM",results:"Результаты",personal:"ЛИЧНОЕ",settings:"Настройки",
    ready:"Приближайтесь к своей цели!",readyDesc:"Тренируйтесь каждый день и улучшайте результат.",startNow:"Начать →",student:"Ученик",freePlan:"Бесплатный тариф",
    learningSpace:"ВАШЕ УЧЕБНОЕ ПРОСТРАНСТВО",welcome:"Привет, будущий математик! 👋",welcomeDesc:"Сделайте ещё один шаг к новым знаниям.",newTest:"Новый тест",
    yourGoal:"ВАША ЦЕЛЬ",heroTitle:"Изучайте математику в совершенстве.",heroDesc:"Регулярная практика и анализ помогут достичь вашей цели.",exploreLessons:"Смотреть темы",
    testsDone:"Пройдено тестов",totalTests:"Всего тестов",accuracy:"Точность",correctAnswers:"Правильные ответы",studyTime:"Время обучения",minutes:"Минут",bestScore:"Лучший результат",personalRecord:"Личный рекорд",
    quickStart:"Быстрый старт",quickDesc:"Выберите подходящее занятие.",topicLearning:"Изучение тем",topicLearningDesc:"Теория и формулы",solveTests:"Решать тесты",solveTestsDesc:"Проверьте свои знания",mockExam:"Пробный экзамен",mockExamDesc:"Работа со временем",
    weeklyProgress:"Активность за неделю",weeklyDesc:"Ваши результаты тестов",mon:"Пн",tue:"Вт",wed:"Ср",thu:"Чт",fri:"Пт",sat:"Сб",sun:"Вс",activity:"Активность",keepGoing:"Продолжайте!",
    studyLibrary:"БИБЛИОТЕКА ЗНАНИЙ",allTopics:"Темы математики",topicsDesc:"Выберите тему и начните обучение.",searchTopic:"Поиск темы...",
    practiceZone:"ЗОНА ПРАКТИКИ",practiceTitle:"Решение тестов",practiceDesc:"Проверьте знания и работайте над ошибками.",readyForTest:"Готовы к тесту?",chooseTest:"Выберите количество вопросов.",questions:"вопросов",startTest:"Начать тест →",demoNote:"Демонстрационные вопросы. Загрузите страницы книги «Matematika Master» для оригинальных заданий.",
    previous:"← Назад",next:"Далее →",examMode:"РЕЖИМ ЭКЗАМЕНА",examTitle:"Пробный экзамен DTM",examDesc:"Практикуйтесь в условиях, похожих на настоящий экзамен.",challenge:"ПРОВЕРЬТЕ СЕБЯ",
    examBannerTitle:"Большие цели начинаются с большой подготовки.",examBannerDesc:"Решайте тест с таймером и смотрите итоговый результат.",examQuestions:"Количество вопросов",examDuration:"Отведённое время",examReview:"Анализ результата",
    examReady:"Готовы начать экзамен?",examReadyDesc:"Нажмите кнопку, чтобы запустить обратный отсчёт.",startExam:"Начать экзамен →",
    yourStatistics:"ВАША СТАТИСТИКА",resultsTitle:"Результаты и анализ",resultsDesc:"Следите за своим прогрессом.",testHistory:"История тестов",historyDesc:"Ваши последние тесты",
    preferences:"НАСТРОЙКИ",settingsTitle:"Личные настройки",settingsDesc:"Настройте платформу под себя.",language:"Язык",languageDesc:"Выберите язык платформы",appearance:"Внешний вид",appearanceDesc:"Светлая или тёмная тема",changeTheme:"Изменить тему",
    resetData:"Очистить данные",resetDesc:"Удалить историю тестов и статистику",clear:"Очистить",footerText:"Знание — лучшая инвестиция.",
    startLesson:"Изучить",topics:"тем",noResults:"Темы не найдены",question:"Вопрос",correct:"Верно",incorrect:"Неверно",finish:"Посмотреть результат",completed:"Тест завершён!",score:"Ваш результат",retry:"Пройти снова",home:"Главная",timeUp:"Время вышло!",noHistory:"Вы ещё не проходили тесты.",confirmReset:"Удалить всю историю тестов и статистику?",resetDone:"Данные очищены.",lessonInfo:"Здесь будут размещены теория и примеры из книги.",min:"мин",examName:"Пробный экзамен DTM",practiceName:"Обычный тест"
  },
  en: {
    workspace:"WORKSPACE",dashboard:"Dashboard",lessons:"Topics",practice:"Practice",exam:"DTM Exam",results:"Results",personal:"PERSONAL",settings:"Settings",
    ready:"Get closer to your goal!",readyDesc:"Practice every day and improve your results.",startNow:"Start →",student:"Student",freePlan:"Free plan",
    learningSpace:"YOUR LEARNING SPACE",welcome:"Hello, future mathematician! 👋",welcomeDesc:"Take another step towards new knowledge today.",newTest:"New test",
    yourGoal:"YOUR GOAL",heroTitle:"Master mathematics.",heroDesc:"Reach your goals with regular practice, clear analysis and effective preparation.",exploreLessons:"Explore topics",
    testsDone:"Tests completed",totalTests:"Total tests",accuracy:"Accuracy rate",correctAnswers:"Correct answers",studyTime:"Study time",minutes:"Minutes",bestScore:"Best score",personalRecord:"Personal record",
    quickStart:"Quick start",quickDesc:"Choose the activity that suits you.",topicLearning:"Explore topics",topicLearningDesc:"Theory and formulas",solveTests:"Solve tests",solveTestsDesc:"Test your knowledge",mockExam:"Mock exam",mockExamDesc:"Practice with a timer",
    weeklyProgress:"Weekly activity",weeklyDesc:"Your test performance",mon:"Mon",tue:"Tue",wed:"Wed",thu:"Thu",fri:"Fri",sat:"Sat",sun:"Sun",activity:"Activity",keepGoing:"Keep going!",
    studyLibrary:"KNOWLEDGE LIBRARY",allTopics:"Mathematics topics",topicsDesc:"Choose a topic and start learning.",searchTopic:"Search topics...",
    practiceZone:"PRACTICE ZONE",practiceTitle:"Practice tests",practiceDesc:"Check your knowledge and work on your mistakes.",readyForTest:"Ready for a test?",chooseTest:"Choose the number of questions.",questions:"questions",startTest:"Start test →",demoNote:"Sample questions only. Upload pages from Matematika Master to add book-based questions.",
    previous:"← Previous",next:"Next →",examMode:"EXAM MODE",examTitle:"DTM mock exam",examDesc:"Practice in conditions similar to a real exam.",challenge:"CHALLENGE YOURSELF",
    examBannerTitle:"Big goals start with great preparation.",examBannerDesc:"Take a timed test and view your final score.",examQuestions:"Number of questions",examDuration:"Time allowed",examReview:"Result analysis",
    examReady:"Ready to start the exam?",examReadyDesc:"Press start to begin the countdown.",startExam:"Start exam →",
    yourStatistics:"YOUR STATISTICS",resultsTitle:"Results and analysis",resultsDesc:"Keep track of your progress.",testHistory:"Test history",historyDesc:"Your recently completed tests",
    preferences:"PREFERENCES",settingsTitle:"Personal settings",settingsDesc:"Customize the platform.",language:"Language",languageDesc:"Choose the platform language",appearance:"Appearance",appearanceDesc:"Light or dark mode",changeTheme:"Change theme",
    resetData:"Clear data",resetDesc:"Delete test history and statistics",clear:"Clear",footerText:"Knowledge is the best investment.",
    startLesson:"Study",topics:"topics",noResults:"No topics found",question:"Question",correct:"Correct",incorrect:"Incorrect",finish:"View results",completed:"Test completed!",score:"Your score",retry:"Try again",home:"Home",timeUp:"Time is up!",noHistory:"You have not taken any tests yet.",confirmReset:"Delete all test history and statistics?",resetDone:"Data cleared.",lessonInfo:"Theory and examples from the book will be added here.",min:"min",examName:"DTM mock exam",practiceName:"Practice test"
  }
};

const lessons = [
  {icon:"＋",uz:"Natural sonlar",ru:"Натуральные числа",en:"Natural numbers",desc:{uz:"Natural sonlar va ular ustida amallar.",ru:"Натуральные числа и действия над ними.",en:"Natural numbers and operations."}},
  {icon:"⅟",uz:"Kasrlar",ru:"Дроби",en:"Fractions",desc:{uz:"Oddiy va o‘nli kasrlar.",ru:"Обыкновенные и десятичные дроби.",en:"Common and decimal fractions."}},
  {icon:"%",uz:"Foizlar",ru:"Проценты",en:"Percentages",desc:{uz:"Foizga oid masalalar va hisoblashlar.",ru:"Задачи и вычисления с процентами.",en:"Percentage problems and calculations."}},
  {icon:"x²",uz:"Algebraik ifodalar",ru:"Алгебраические выражения",en:"Algebraic expressions",desc:{uz:"Ifodalarni soddalashtirish va hisoblash.",ru:"Упрощение и вычисление выражений.",en:"Simplifying and evaluating expressions."}},
  {icon:"=",uz:"Tenglamalar",ru:"Уравнения",en:"Equations",desc:{uz:"Chiziqli tenglamalar va yechimlar.",ru:"Линейные уравнения и решения.",en:"Linear equations and solutions."}},
  {icon:"√",uz:"Ildizlar",ru:"Корни",en:"Roots",desc:{uz:"Kvadrat ildiz va uning xossalari.",ru:"Квадратный корень и его свойства.",en:"Square roots and their properties."}},
  {icon:"△",uz:"Geometriya",ru:"Геометрия",en:"Geometry",desc:{uz:"Shakllar, burchaklar va yuzalar.",ru:"Фигуры, углы и площади.",en:"Shapes, angles and areas."}},
  {icon:"π",uz:"Trigonometriya",ru:"Тригонометрия",en:"Trigonometry",desc:{uz:"Sinus, kosinus va trigonometrik ifodalar.",ru:"Синус, косинус и выражения.",en:"Sine, cosine and trigonometric expressions."}},
  {icon:"∫",uz:"Funksiyalar",ru:"Функции",en:"Functions",desc:{uz:"Funksiya va uning grafiklari.",ru:"Функции и их графики.",en:"Functions and their graphs."}}
];

// Bu savollar faqat ishlash mexanizmini ko‘rsatish uchun namuna.
const sampleQuestions = [
  {topic:"Algebra",q:"Agar 3x + 5 = 20 bo‘lsa, x ni toping.",a:["3","5","7","10"],correct:1},
  {topic:"Foizlar",q:"200 sonining 25 foizi nechaga teng?",a:["25","40","50","75"],correct:2},
  {topic:"Kasrlar",q:"1/2 + 1/4 yig‘indisini toping.",a:["1/4","2/4","3/4","1"],correct:2},
  {topic:"Geometriya",q:"Kvadratning tomoni 5 cm. Uning yuzi qancha?",a:["10 cm²","20 cm²","25 cm²","15 cm²"],correct:2},
  {topic:"Algebra",q:"2(x + 3) = 14. x ni toping.",a:["3","4","5","6"],correct:1},
  {topic:"Darajalar",q:"2³ qiymatini toping.",a:["6","8","9","12"],correct:1},
  {topic:"Foizlar",q:"80 sonining 10 foizi nechaga teng?",a:["4","8","10","16"],correct:1},
  {topic:"Geometriya",q:"Uchburchak ichki burchaklari yig‘indisi necha gradus?",a:["90°","180°","270°","360°"],correct:1},
  {topic:"Algebra",q:"5x = 45 bo‘lsa, x nechaga teng?",a:["5","8","9","10"],correct:2},
  {topic:"Kasrlar",q:"3/4 ning o‘nli kasr ko‘rinishi qaysi?",a:["0.25","0.5","0.75","1.25"],correct:2},
  {topic:"Ildizlar",q:"√81 qiymatini toping.",a:["7","8","9","10"],correct:2},
  {topic:"Geometriya",q:"Tomoni 6 cm bo‘lgan kvadrat perimetri qancha?",a:["12 cm","18 cm","24 cm","36 cm"],correct:2},
  {topic:"Algebra",q:"x - 12 = 8 bo‘lsa, x ni toping.",a:["4","16","20","24"],correct:2},
  {topic:"Darajalar",q:"5² qiymatini toping.",a:["10","15","20","25"],correct:3},
  {topic:"Foizlar",q:"300 sonining 20 foizi nechaga teng?",a:["30","40","50","60"],correct:3},
  {topic:"Funksiyalar",q:"y = 2x da x = 4 bo‘lsa, y nechaga teng?",a:["2","4","6","8"],correct:3},
  {topic:"Kasrlar",q:"2/3 + 1/3 yig‘indisini toping.",a:["1/3","1","2/6","3/6"],correct:1},
  {topic:"Geometriya",q:"To‘g‘ri to‘rtburchak tomonlari 4 va 7. Yuzi qancha?",a:["11","22","28","32"],correct:2},
  {topic:"Algebra",q:"7x = 56 bo‘lsa, x ni toping.",a:["6","7","8","9"],correct:2},
  {topic:"Ildizlar",q:"√49 qiymatini toping.",a:["6","7","8","9"],correct:1}
];

let lang = localStorage.getItem("mm_lang") || "uz";
let theme = localStorage.getItem("mm_theme") || "light";
let selectedCount = 5;
let currentQuestions = [];
let answers = [];
let currentIndex = 0;
let timerInterval = null;
let secondsLeft = 0;
let testStartedAt = 0;
let isExam = false;

function t(key){
  return translations[lang]?.[key] || translations.uz[key] || key;
}

function setLanguage(value){
  lang = value;
  localStorage.setItem("mm_lang",lang);
  $("#languageSelect").value = lang;
  $("#languageSelectSettings").value = lang;
  document.documentElement.lang = lang;
  applyTranslations();
  renderLessons($("#lessonSearch")?.value || "");
  updateStats();
  if(!$("#quizPanel").classList.contains("hidden")) renderQuestion();
}

function applyTranslations(){
  $$("[data-i18n]").forEach(el=>{
    const key = el.dataset.i18n;
    if(translations[lang][key]) el.textContent = translations[lang][key];
  });
  $$("[data-i18n-placeholder]").forEach(el=>{
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  const active = $(".page.active");
  if(active) $("#pageTitle").textContent = t(active.id);
}

function setTheme(value){
  theme = value;
  document.body.classList.toggle("dark",theme==="dark");
  localStorage.setItem("mm_theme",theme);
  $("#themeToggle").textContent = theme==="dark" ? "☀" : "☾";
  $("#themeToggleSettings").innerHTML = (theme==="dark" ? "☀ " : "☾ ") + `<span>${t("changeTheme")}</span>`;
}

function toggleTheme(){
  setTheme(theme==="dark" ? "light" : "dark");
}

function showPage(page){
  $$(".page").forEach(p=>p.classList.toggle("active",p.id===page));
  $$(".nav-item").forEach(btn=>btn.classList.toggle("active",btn.dataset.page===page));
  $("#pageTitle").textContent = t(page);
  $("#sidebar").classList.remove("open");
  if(page==="results") renderHistory();
  if(page==="dashboard" || page==="results") updateStats();
  window.scrollTo({top:0,behavior:"smooth"});
}

function toggleSidebar(){
  $("#sidebar").classList.toggle("open");
}

function renderLessons(search=""){
  const grid=$("#lessonGrid");
  const filtered=lessons.filter(item=>{
    const name=item[lang].toLowerCase();
    return name.includes(search.toLowerCase());
  });
  grid.innerHTML=filtered.length ? filtered.map(item=>`
    <article class="lesson-card">
      <div class="lesson-icon">${item.icon}</div>
      <h3>${item[lang]}</h3>
      <p>${item.desc[lang]}</p>
      <div class="lesson-meta">
        <span>${t("lessonInfo")}</span>
        <button onclick="openLesson('${item.uz}')">${t("startLesson")} →</button>
      </div>
    </article>`).join("") : `<div class="panel">${t("noResults")}</div>`;
}

function openLesson(name){
  const lesson=lessons.find(item=>item.uz===name);
  if(!lesson) return;
  alert(`${lesson[lang]}\n\n${t("lessonInfo")}`);
}

function getHistory(){
  try{return JSON.parse(localStorage.getItem("mm_history")||"[]")}catch{return []}
}

function saveHistory(item){
  const history=getHistory();
  history.unshift(item);
  localStorage.setItem("mm_history",JSON.stringify(history.slice(0,50)));
}

function updateStats(){
  const history=getHistory();
  const total=history.length;
  const questions=history.reduce((sum,item)=>sum+item.total,0);
  const correct=history.reduce((sum,item)=>sum+item.correct,0);
  const accuracy=questions ? Math.round(correct/questions*100) : 0;
  const best=total ? Math.max(...history.map(item=>item.score)) : 0;
  const study=history.reduce((sum,item)=>sum+(item.minutes||0),0);

  $("#testsCount").textContent=total;
  $("#accuracyValue").textContent=accuracy+"%";
  $("#studyTimeValue").textContent=study;
  $("#bestScore").textContent=best+"%";
  $("#resultTests").textContent=total;
  $("#resultAccuracy").textContent=accuracy+"%";
  $("#resultBest").textContent=best+"%";
}

function resetQuizView(){
  $("#testSetup").classList.remove("hidden");
  $("#quizPanel").classList.add("hidden");
  $("#resultPanel").classList.add("hidden");
  clearInterval(timerInterval);
}

function startTest(exam){
  isExam=exam;
  const amount=exam ? 20 : selectedCount;
  currentQuestions=sampleQuestions.slice(0,amount).map(q=>({...q}));
  answers=Array(currentQuestions.length).fill(null);
  currentIndex=0;
  testStartedAt=Date.now();
  secondsLeft=exam ? 30*60 : 0;

  $("#testSetup").classList.add("hidden");
  $("#resultPanel").classList.add("hidden");
  $("#quizPanel").classList.remove("hidden");

  if(exam){
    $("#quizTimer").textContent="30:00";
    timerInterval=setInterval(()=>{
      secondsLeft--;
      const min=String(Math.floor(secondsLeft/60)).padStart(2,"0");
      const sec=String(secondsLeft%60).padStart(2,"0");
      $("#quizTimer").textContent=`${min}:${sec}`;
      if(secondsLeft<=0){
        clearInterval(timerInterval);
        finishTest(true);
      }
    },1000);
  }else{
    $("#quizTimer").textContent="∞";
  }
  renderQuestion();
  window.scrollTo({top:0,behavior:"smooth"});
}

function renderQuestion(){
  const q=currentQuestions[currentIndex];
  if(!q) return;
  $("#questionCounter").textContent=`${t("question")} ${currentIndex+1} / ${currentQuestions.length}`;
  $("#questionProgress").style.width=((currentIndex+1)/currentQuestions.length*100)+"%";
  $("#questionArea").innerHTML=`
    <div class="question-topic">${q.topic.toUpperCase()}</div>
    <div class="question-text">${q.q}</div>
    <div class="answers">
      ${q.a.map((answer,index)=>`
        <button class="answer-option ${answers[currentIndex]===index?"selected":""}" onclick="selectAnswer(${index})">
          <span class="answer-letter">${String.fromCharCode(65+index)}</span>
          <span>${answer}</span>
        </button>`).join("")}
    </div>`;
  $("#prevQuestion").disabled=currentIndex===0;
  $("#prevQuestion").style.opacity=currentIndex===0?".45":"1";
  $("#nextQuestion").textContent=currentIndex===currentQuestions.length-1?t("finish"):t("next");
}

function selectAnswer(index){
  answers[currentIndex]=index;
  renderQuestion();
}

function moveQuestion(direction){
  if(direction===1 && currentIndex===currentQuestions.length-1){
    finishTest(false);
    return;
  }
  currentIndex=Math.max(0,Math.min(currentQuestions.length-1,currentIndex+direction));
  renderQuestion();
}

function finishTest(timeEnded){
  clearInterval(timerInterval);
  const correct=currentQuestions.filter((q,index)=>answers[index]===q.correct).length;
  const total=currentQuestions.length;
  const score=Math.round(correct/total*100);
  const minutes=Math.max(1,Math.round((Date.now()-testStartedAt)/60000));
  saveHistory({
    name:isExam?t("examName"):t("practiceName"),
    total,correct,score,minutes,
    date:new Date().toLocaleDateString()
  });
  $("#quizPanel").classList.add("hidden");
  $("#resultPanel").classList.remove("hidden");
  $("#resultPanel").innerHTML=`
    <div class="setup-icon">🏆</div>
    <h2>${timeEnded?t("timeUp"):t("completed")}</h2>
    <div class="result-score">${score}%</div>
    <p>${t("score")}: ${correct} / ${total} · ${t("correct")}: ${correct} · ${t("incorrect")}: ${total-correct}</p>
    <div class="result-actions">
      <button class="primary-btn" onclick="startTest(${isExam})">${t("retry")}</button>
      <button class="secondary-btn" onclick="showPage('results')">${t("results")}</button>
      <button class="secondary-btn" onclick="showPage('dashboard')">${t("home")}</button>
    </div>`;
  updateStats();
}

function renderHistory(){
  const history=getHistory();
  $("#historyList").innerHTML=history.length ? history.map(item=>`
    <div class="history-item">
      <div><b>${item.name}</b><small>${item.date} · ${item.total} ${t("questions")} · ${item.minutes} ${t("min")}</small></div>
      <span class="history-score">${item.score}%</span>
    </div>`).join("") : `<p class="muted">${t("noHistory")}</p>`;
}

function resetData(){
  if(!confirm(t("confirmReset"))) return;
  localStorage.removeItem("mm_history");
  updateStats();
  renderHistory();
  alert(t("resetDone"));
}

$("#languageSelect").addEventListener("change",e=>setLanguage(e.target.value));
$("#languageSelectSettings").addEventListener("change",e=>setLanguage(e.target.value));
$("#themeToggle").addEventListener("click",toggleTheme);
$("#themeToggleSettings").addEventListener("click",toggleTheme);
$("#lessonSearch").addEventListener("input",e=>renderLessons(e.target.value));

$$(".test-option").forEach(button=>{
  button.addEventListener("click",()=>{
    $$(".test-option").forEach(item=>item.classList.remove("selected"));
    button.classList.add("selected");
    selectedCount=Number(button.dataset.count);
  });
});

// Dastlabki sozlamalar
$("#languageSelect").value=lang;
$("#languageSelectSettings").value=lang;
setTheme(theme);
applyTranslations();
renderLessons();
updateStats();
renderHistory();
