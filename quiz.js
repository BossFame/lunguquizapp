// quiz.js - Integrated version with:
// - 20-question banks (hard-coded)
// - pick 15 randomly (Fisher-Yates)
// - shuffle answers per question
// - server-time enforced exam window 14:00 - 14:45 (Africa/Lagos example)
// - auto-submit when time expires or when server time hits 14:45
// - preserves existing UI IDs & flow

/* -------------------------
   DOM references (unchanged)
   ------------------------- */
const firstScreen = document.getElementById("first-screen");
const option = document.getElementById("option-screen");
const third = document.getElementById("third");
const result = document.getElementById("result-screen");
const challenge = document.getElementById("challenge");
const read = document.getElementById("red");
const geography = document.getElementById("button1");
const history = document.getElementById("button2");
const science = document.getElementById("button3");
const questions = document.getElementById("question");
const currentQuestSpan = document.getElementById("current-question");
const totalQuestSpan = document.getElementById("total-question");
const currentScore = document.getElementById("current-score");
const answerCont = document.getElementById("answer-container");
const progressBar = document.getElementById("progress-bar");
const finalScore = document.getElementById("final-score");
const comment = document.getElementById("comment");
const restart = document.getElementById("restart-btn");
const endDuringQuiz = document.getElementById("end-during-quiz");
const timerDisplay = document.getElementById("timer-display");
const blog = document.getElementById("blog");
const back = document.getElementById("bac");
const term = document.getElementById("terminate");
const home = document.getElementById("lungu");
const btn = document.getElementById("logout-btn");

/* -------------------------
   UI interactions (unchanged)
   ------------------------- */
challenge.addEventListener("click", (e) => {
  firstScreen.classList.remove("active");
  option.classList.add("active");
});

read.addEventListener("click", (e) => {
  firstScreen.classList.remove("active");
  blog.classList.add("active");
});

back.addEventListener("click", (e)=>{
  blog.classList.remove("active");
  firstScreen.classList.add("active");
});

term.addEventListener("click", (e)=>{
  third.classList.remove("active");
  option.classList.add("active");
});

home.addEventListener("click", (e)=>{
  option.classList.remove("active");
  firstScreen.classList.add("active");
});

/* -------------------------
   QUESTION BANKS (20 each)
   - Hard-coded as requested (Option A)
   ------------------------- */

const geographyQuest = [
  { question: "Which river system forms the world's largest drainage basin?", answers: [ { text: "Amazon River", correct: true }, { text: "Congo River", correct: false }, { text: "Nile River", correct: false }, { text: "Mississippi River", correct: false }, ], },
  { question: "Mount Elbrus is located in which mountain range?", answers: [ { text: "Caucasus Mountains", correct: true }, { text: "Alps", correct: false }, { text: "Carpathians", correct: false }, { text: "Pyrenees", correct: false }, ], },
  { question: "Which country has most land borders?", answers: [ { text: "China", correct: true }, { text: "Russia", correct: false }, { text: "Brazil", correct: false }, { text: "India", correct: false }, ], },
  { question: "What is the deepest known point in the Earth’s oceans?", answers: [ { text: "Mariana Trench (Challenger Deep)", correct: true }, { text: "Tonga Trench", correct: false }, { text: "Puerto Rico Trench", correct: false }, { text: "Java Trench", correct: false }, ], },
  { question: "Which desert is the largest hot desert?", answers: [ { text: "Sahara Desert", correct: true }, { text: "Gobi Desert", correct: false }, { text: "Kalahari Desert", correct: false }, { text: "Great Victoria Desert", correct: false }, ], },
  { question: "Lake Baikal is found in which country?", answers: [ { text: "Russia", correct: true }, { text: "Kazakhstan", correct: false }, { text: "Mongolia", correct: false }, { text: "China", correct: false }, ], },
  { question: "Which two continents are entirely in the Southern Hemisphere?", answers: [ { text: "Australia and Antarctica", correct: true }, { text: "Africa and Antarctica", correct: false }, { text: "South America and Africa", correct: false }, { text: "Australia and South America", correct: false }, ], },
  { question: "The Strait of Malacca connects which bodies of water?", answers: [ { text: "Indian Ocean and South China Sea", correct: true }, { text: "Mediterranean Sea and Red Sea", correct: false }, { text: "Atlantic Ocean and Caribbean Sea", correct: false }, { text: "Black Sea and Aegean Sea", correct: false }, ], },
  { question: "Which country has the highest average elevation?", answers: [ { text: "Lesotho", correct: true }, { text: "Nepal", correct: false }, { text: "Bhutan", correct: false }, { text: "Tajikistan", correct: false }, ], },
  { question: "Which ocean current warms Western Europe?", answers: [ { text: "North Atlantic Drift", correct: true }, { text: "Canary Current", correct: false }, { text: "Benguela Current", correct: false }, { text: "Humboldt Current", correct: false }, ], },
  { question: "Which country has the largest population in Africa?", answers: [ { text: "Nigeria", correct: true }, { text: "Egypt", correct: false }, { text: "Ethiopia", correct: false }, { text: "South Africa", correct: false }, ], },
  { question: "What is the capital of Australia?", answers: [ { text: "Canberra", correct: true }, { text: "Sydney", correct: false }, { text: "Melbourne", correct: false }, { text: "Perth", correct: false }, ], },
  { question: "Which African country is the largest by land area?", answers: [ { text: "Algeria", correct: true }, { text: "Sudan", correct: false }, { text: "Democratic Republic of the Congo", correct: false }, { text: "Libya", correct: false }, ], },
  { question: "Which sea lies between Saudi Arabia and Africa?", answers: [ { text: "Red Sea", correct: true }, { text: "Black Sea", correct: false }, { text: "Caspian Sea", correct: false }, { text: "Arabian Sea", correct: false }, ], },
  { question: "What is the smallest country by land area?", answers: [ { text: "Vatican City", correct: true }, { text: "Monaco", correct: false }, { text: "Nauru", correct: false }, { text: "San Marino", correct: false }, ], },
  { question: "Which U.S. state is the largest by area?", answers: [ { text: "Alaska", correct: true }, { text: "Texas", correct: false }, { text: "California", correct: false }, { text: "Montana", correct: false }, ], },
  { question: "Mount Kilimanjaro is in which country?", answers: [ { text: "Tanzania", correct: true }, { text: "Kenya", correct: false }, { text: "Uganda", correct: false }, { text: "Ethiopia", correct: false }, ], },
  { question: "What is the longest mountain range on Earth?", answers: [ { text: "Andes", correct: true }, { text: "Himalayas", correct: false }, { text: "Rockies", correct: false }, { text: "Alps", correct: false }, ], },
  { question: "Which country controls the island of Greenland?", answers: [ { text: "Denmark", correct: true }, { text: "Canada", correct: false }, { text: "Iceland", correct: false }, { text: "Norway", correct: false }, ], },
  { question: "Which city is known as the 'Eternal City'?", answers: [ { text: "Rome", correct: true }, { text: "Athens", correct: false }, { text: "Jerusalem", correct: false }, { text: "Cairo", correct: false }, ], },
];

const historyQuest = [
  { question: "Who was the first President of the United States?", answers: [ { text: "George Washington", correct: true }, { text: "Thomas Jefferson", correct: false }, { text: "Abraham Lincoln", correct: false }, { text: "John Adams", correct: false }, ], },
  { question: "In which year did World War II end?", answers: [ { text: "1945", correct: true }, { text: "1942", correct: false }, { text: "1939", correct: false }, { text: "1948", correct: false }, ], },
  { question: "Who discovered the Americas in 1492?", answers: [ { text: "Christopher Columbus", correct: true }, { text: "Ferdinand Magellan", correct: false }, { text: "Amerigo Vespucci", correct: false }, { text: "Leif Erikson", correct: false }, ], },
  { question: "The fall of the Berlin Wall occurred in which year?", answers: [ { text: "1989", correct: true }, { text: "1987", correct: false }, { text: "1991", correct: false }, { text: "1993", correct: false }, ], },
  { question: "British monarch during the American Revolution?", answers: [ { text: "King George III", correct: true }, { text: "Queen Victoria", correct: false }, { text: "King Henry VIII", correct: false }, { text: "King Edward VII", correct: false }, ], },
  { question: "The Magna Carta was signed in which year?", answers: [ { text: "1215", correct: true }, { text: "1315", correct: false }, { text: "1415", correct: false }, { text: "1515", correct: false }, ], },
  { question: "Which empire was ruled by Julius Caesar?", answers: [ { text: "Roman Empire", correct: true }, { text: "Ottoman Empire", correct: false }, { text: "Persian Empire", correct: false }, { text: "Mongol Empire", correct: false }, ], },
  { question: "Who was the first emperor of China?", answers: [ { text: "Qin Shi Huang", correct: true }, { text: "Han Wudi", correct: false }, { text: "Sun Tzu", correct: false }, { text: "Emperor Taizong", correct: false }, ], },
  { question: "In which year did the Titanic sink?", answers: [ { text: "1912", correct: true }, { text: "1905", correct: false }, { text: "1920", correct: false }, { text: "1918", correct: false }, ], },
  { question: "Who led the Indian independence movement?", answers: [ { text: "Mahatma Gandhi", correct: true }, { text: "Jawaharlal Nehru", correct: false }, { text: "Subhas Chandra Bose", correct: false }, { text: "Bhagat Singh", correct: false }, ], },
  { question: "Who was the first female Prime Minister of the UK?", answers: [ { text: "Margaret Thatcher", correct: true }, { text: "Theresa May", correct: false }, { text: "Mary Robinson", correct: false }, { text: "Indira Gandhi", correct: false }, ], },
  { question: "Which war was fought between the North and South in the United States?", answers: [ { text: "American Civil War", correct: true }, { text: "World War I", correct: false }, { text: "Revolutionary War", correct: false }, { text: "War of 1812", correct: false }, ], },
  { question: "Who invented the printing press?", answers: [ { text: "Johannes Gutenberg", correct: true }, { text: "Thomas Edison", correct: false }, { text: "Alexander Graham Bell", correct: false }, { text: "Benjamin Franklin", correct: false }, ], },
  { question: "Which civilization built Machu Picchu?", answers: [ { text: "Inca", correct: true }, { text: "Aztec", correct: false }, { text: "Maya", correct: false }, { text: "Olmec", correct: false }, ], },
  { question: "Which event sparked World War I?", answers: [ { text: "Assassination of Archduke Franz Ferdinand", correct: true }, { text: "Bombing of Pearl Harbor", correct: false }, { text: "Invasion of Poland", correct: false }, { text: "Sinking of Lusitania", correct: false }, ], },
  { question: "Who sailed around the world first (credited)?", answers: [ { text: "Ferdinand Magellan (expedition)", correct: true }, { text: "Christopher Columbus", correct: false }, { text: "Vasco da Gama", correct: false }, { text: "James Cook", correct: false }, ], },
  { question: "Who was the famous civil rights leader who gave the 'I Have a Dream' speech?", answers: [ { text: "Martin Luther King Jr.", correct: true }, { text: "Malcolm X", correct: false }, { text: "Rosa Parks", correct: false }, { text: "Marcus Garvey", correct: false }, ], },
  { question: "What was the ancient writing system of Egypt called?", answers: [ { text: "Hieroglyphics", correct: true }, { text: "Cuneiform", correct: false }, { text: "Runes", correct: false }, { text: "Sanskrit", correct: false }, ], },
  { question: "Which country was formerly called Persia?", answers: [ { text: "Iran", correct: true }, { text: "Iraq", correct: false }, { text: "Turkey", correct: false }, { text: "Afghanistan", correct: false }, ], },
  { question: "Who built the Great Wall of China mainly to protect against invasions?", answers: [ { text: "Various Chinese dynasties (notably Qin)", correct: true }, { text: "Mongols", correct: false }, { text: "Romans", correct: false }, { text: "Japanese", correct: false }, ], },
];

const scienceQuest = [
  { question: "What is the chemical symbol for water?", answers: [ { text: "H2O", correct: true }, { text: "O2", correct: false }, { text: "CO2", correct: false }, { text: "HO", correct: false }, ], },
  { question: "Which planet is known as the Red Planet?", answers: [ { text: "Mars", correct: true }, { text: "Venus", correct: false }, { text: "Jupiter", correct: false }, { text: "Saturn", correct: false }, ], },
  { question: "What gas do plants absorb from the atmosphere?", answers: [ { text: "Carbon Dioxide", correct: true }, { text: "Oxygen", correct: false }, { text: "Nitrogen", correct: false }, { text: "Hydrogen", correct: false }, ], },
  { question: "How many bones in the adult human skeleton?", answers: [ { text: "206", correct: true }, { text: "201", correct: false }, { text: "208", correct: false }, { text: "210", correct: false }, ], },
  { question: "Which organ pumps blood throughout the body?", answers: [ { text: "Heart", correct: true }, { text: "Lungs", correct: false }, { text: "Liver", correct: false }, { text: "Kidney", correct: false }, ], },
  { question: "What is the boiling point of water at sea level (°C)?", answers: [ { text: "100°C", correct: true }, { text: "90°C", correct: false }, { text: "110°C", correct: false }, { text: "120°C", correct: false }, ], },
  { question: "Which particle has a negative charge?", answers: [ { text: "Electron", correct: true }, { text: "Proton", correct: false }, { text: "Neutron", correct: false }, { text: "Photon", correct: false }, ], },
  { question: "Which vitamin is produced when a person is exposed to sunlight?", answers: [ { text: "Vitamin D", correct: true }, { text: "Vitamin C", correct: false }, { text: "Vitamin B12", correct: false }, { text: "Vitamin A", correct: false }, ], },
  { question: "What is the process by which plants make food?", answers: [ { text: "Photosynthesis", correct: true }, { text: "Respiration", correct: false }, { text: "Transpiration", correct: false }, { text: "Fermentation", correct: false }, ], },
  { question: "What is the center of an atom called?", answers: [ { text: "Nucleus", correct: true }, { text: "Electron", correct: false }, { text: "Proton", correct: false }, { text: "Neutron", correct: false }, ], },
  { question: "What is the main gas in Earth's atmosphere?", answers: [ { text: "Nitrogen", correct: true }, { text: "Oxygen", correct: false }, { text: "Carbon Dioxide", correct: false }, { text: "Helium", correct: false }, ], },
  { question: "Which is the closest star to Earth?", answers: [ { text: "The Sun", correct: true }, { text: "Sirius", correct: false }, { text: "Alpha Centauri", correct: false }, { text: "Polaris", correct: false }, ], },
  { question: "Which organ removes waste and produces urine?", answers: [ { text: "Kidneys", correct: true }, { text: "Lungs", correct: false }, { text: "Liver", correct: false }, { text: "Skin", correct: false }, ], },
  { question: "What is the SI unit of force?", answers: [ { text: "Newton", correct: true }, { text: "Joule", correct: false }, { text: "Watt", correct: false }, { text: "Pascal", correct: false }, ], },
  { question: "Which gas is most abundant in the Sun?", answers: [ { text: "Hydrogen", correct: true }, { text: "Helium", correct: false }, { text: "Oxygen", correct: false }, { text: "Carbon", correct: false }, ], },
  { question: "Which process changes liquid water into vapor?", answers: [ { text: "Evaporation", correct: true }, { text: "Condensation", correct: false }, { text: "Precipitation", correct: false }, { text: "Transpiration", correct: false }, ], },
  { question: "Which organelle is the powerhouse of the cell?", answers: [ { text: "Mitochondrion", correct: true }, { text: "Nucleus", correct: false }, { text: "Ribosome", correct: false }, { text: "Golgi apparatus", correct: false }, ], },
  { question: "What is the speed of light (approx.) in vacuum (m/s)?", answers: [ { text: "3×10^8 m/s", correct: true }, { text: "3×10^6 m/s", correct: false }, { text: "3×10^5 m/s", correct: false }, { text: "3×10^7 m/s", correct: false }, ], },
  { question: "Which substance makes up the bulk of a plant cell wall?", answers: [ { text: "Cellulose", correct: true }, { text: "Chitin", correct: false }, { text: "Keratin", correct: false }, { text: "Collagen", correct: false }, ], },
  { question: "What kind of bond shares electrons between atoms?", answers: [ { text: "Covalent bond", correct: true }, { text: "Ionic bond", correct: false }, { text: "Hydrogen bond", correct: false }, { text: "Metallic bond", correct: false }, ], },
];

/* -------------------------
   Local state variables
   ------------------------- */
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;
let timer;
let timeLeft = 30;
let currentQuizArray = [];
let userAnswers = [];
let quizStartServerTime = null;
let examEndServerTime = null;
let serverSyncInterval = null;
let lastPool = null; // to track which pool was used last

/* ---------------
   Utilities
   --------------- */
// Fisher–Yates shuffle (in-place)
function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Prepare quiz from pool: deep-ish copy, shuffle questions, trim to 15, shuffle options
function prepareQuizFromPool(poolArray, desiredCount = 15) {
  // shallow-deep copy to avoid mutating global pools
  const copy = poolArray.map(q => ({
    question: q.question,
    answers: q.answers.map(a => ({ text: a.text, correct: a.correct }))
  }));

  shuffleArray(copy);
  const selected = copy.slice(0, Math.min(desiredCount, copy.length));
  selected.forEach(q => shuffleArray(q.answers));
  return selected;
}

// Fetch authoritative server time
function fetchServerTime() {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', 'server_time.php', true);
    xhr.onreadystatechange = function() {
      if (xhr.readyState !== 4) return;
      if (xhr.status === 200) {
        try {
          const res = JSON.parse(xhr.responseText);
          if (res.serverTime) resolve(new Date(res.serverTime));
          else reject(new Error('Invalid server_time response'));
        } catch (err) {
          reject(err);
        }
      } else {
        reject(new Error('Failed to fetch server time'));
      }
    };
    xhr.send();
  });
}

/* ---------------
   Event wiring for category buttons
   --------------- */
geography.addEventListener("click", () => startQuiz(geographyQuest, 'Geography'));
history.addEventListener("click", () => startQuiz(historyQuest, 'History'));
science.addEventListener("click", () => startQuiz(scienceQuest, 'Science'));

/* ---------------
   startQuiz - replaced
   - now enforces server window 14:00 - 14:45 (server time)
   - picks 15 questions and shuffles options
   - sets up server-sync interval
   --------------- */
function startQuiz(quizPoolArray, subjectName) {
  fetchServerTime().then((serverNow) => {
    // Create today's exam window in server timezone:
    const examOpen = new Date(serverNow);
    examOpen.setHours(14, 0, 0, 0); // 14:00:00

    const examClose = new Date(serverNow);
    examClose.setHours(14, 45, 0, 0); // 14:45:00

    if (serverNow < examOpen) {
      alert("Exam not open yet. The exam opens at 14:00 (server time). Please return at the scheduled time.");
      return;
    }

    if (serverNow >= examClose) {
      alert("Exam window has closed (14:45 server time). You cannot take the exam now.");
      return;
    }

    // We're inside the exam window
    quizStartServerTime = serverNow;
    examEndServerTime = examClose;

    // timeLeft in seconds until close of window (max 45 minutes)
    const remainingSec = Math.floor((examClose.getTime() - serverNow.getTime()) / 1000);
    timeLeft = Math.min(remainingSec, 45 * 60);

    // Prepare randomized 15-question quiz (does not mutate original pool)
    currentQuizArray = prepareQuizFromPool(quizPoolArray, 15);
    lastPool = quizPoolArray; // keep reference for restart
    userAnswers = new Array(currentQuizArray.length).fill(null);

    currentQuestionIndex = 0;
    score = 0;
    currentScore.textContent = score;

    totalQuestSpan.textContent = currentQuizArray.length; // show 15

    option.classList.remove("active");
    third.classList.add("active");

    alert("Your quiz starts now — timer is server-controlled.");
    startTimer();
    showQuiz();

    // Periodic server sync to enforce exact close at 14:45 server time
    if (serverSyncInterval) clearInterval(serverSyncInterval);
    serverSyncInterval = setInterval(() => {
      fetchServerTime().then((now) => {
        if (now >= examClose) {
          clearInterval(serverSyncInterval);
          serverSyncInterval = null;
          autoSubmit();
        } else {
          // update timeLeft to authoritative remainder
          const rem = Math.floor((examClose.getTime() - now.getTime()) / 1000);
          timeLeft = Math.max(0, rem);
          timerDisplay.textContent = `Time Left: ${timeLeft}s`;
        }
      }).catch(err => {
        // if server fetch fails, just log, client timer continues
        console.warn('Server sync failed', err);
      });
    }, 30000); // every 30 seconds
  }).catch((err) => {
    console.error('Could not start quiz — server time unavailable', err);
    alert('Unable to verify server time. Please check your connection and try again.');
  });
}

/* ---------------
   Timer (uses timeLeft)
   --------------- */
function startTimer() {
  clearInterval(timer);
  timerDisplay.textContent = `Time Left: ${timeLeft}s`;

  timer = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = `Time Left: ${timeLeft}s`;

    if (timeLeft <= 0) {
      clearInterval(timer);
      if (serverSyncInterval) {
        clearInterval(serverSyncInterval);
        serverSyncInterval = null;
      }
      autoSubmit();
    }
  }, 1000);
}

/* ---------------
   showQuiz - renders current question & answer buttons
   --------------- */
function showQuiz() {
  answersDisabled = false;
  const currentQuest = currentQuizArray[currentQuestionIndex];

  currentQuestSpan.textContent = currentQuestionIndex + 1;
  const progressPercent = (currentQuestionIndex / currentQuizArray.length) * 100;
  progressBar.style.width = progressPercent + "%";

  questions.textContent = currentQuest.question;

  answerCont.innerHTML = "";
  currentQuest.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");
    // store boolean properly
    button.dataset.correct = answer.correct ? "true" : "false";
    button.addEventListener("click", selectAnswer);
    answerCont.appendChild(button);
  });
}

/* ---------------
   selectAnswer - records user's selected answer and moves on
   --------------- */
function selectAnswer(event) {
  if (answersDisabled) return;
  answersDisabled = true;

  const selectedBtn = event.target;
  const isCorrect = selectedBtn.dataset.correct === "true";

  // Record user's answer (text + correctness)
  userAnswers[currentQuestionIndex] = {
    selectedText: selectedBtn.textContent,
    correct: isCorrect
  };

  Array.from(answerCont.children).forEach((btn) => {
    if (btn.dataset.correct === "true") btn.classList.add("correct");
  });

  if (!isCorrect) selectedBtn.classList.add("incorrect");

  if (isCorrect) {
    score++;
    currentScore.textContent = score;
  }

  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentQuizArray.length) {
      showQuiz();
    } else {
      // completed normally
      if (serverSyncInterval) {
        clearInterval(serverSyncInterval);
        serverSyncInterval = null;
      }
      showResults();
    }
  }, 1000);
}

/* ---------------
   showResults - uses current score & calls sendQuizResult
   - keeps your original UI result behavior
   --------------- */
function showResults() {
  clearInterval(timer);
  third.classList.remove("active");
  result.classList.add("active");
  finalScore.textContent = score;

  const percentage = (score / currentQuizArray.length) * 100;
  if (percentage === 100) comment.textContent = "Perfect! You're a genius";
  else if (percentage >= 80) comment.textContent = "Excellent work!";
  else if (percentage >= 60) comment.textContent = "Good effort! You’re getting there";
  else if (percentage >= 40) comment.textContent = "Not bad, but you need more practice";
  else if (percentage >= 20) comment.textContent = "Keep trying! You'll improve";
  else comment.textContent = "Don't give up! Review and try again";

  // Determine subject based on lastPool reference
  let subject = "";
  if (lastPool === geographyQuest) subject = "Geography";
  else if (lastPool === historyQuest) subject = "History";
  else if (lastPool === scienceQuest) subject = "Science";

  // compute time taken (server-based if available)
  let timeTakenStr = '00:00:00';
  try {
    const now = quizStartServerTime ? new Date() : null; // fallback
    if (quizStartServerTime && examEndServerTime) {
      // If timer ended normally, compute difference between now and start
      const end = new Date(); // approximate client end
      const diffMs = end.getTime() - quizStartServerTime.getTime();
      const hours = Math.floor(diffMs / 3600000);
      const minutes = Math.floor((diffMs % 3600000) / 60000);
      const seconds = Math.floor((diffMs % 60000) / 1000);
      timeTakenStr = `${String(hours).padStart(2,'0')}:${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`;
    }
  } catch (err) {
    timeTakenStr = '00:00:00';
  }

  // send to backend
  sendQuizResult({
    subject,
    score,
    percentage: percentage.toFixed(2),
    timeTaken: timeTakenStr,
    answers: userAnswers
  });
}

/* ---------------
   autoSubmit - called when time runs out or server hits close
   - computes score from userAnswers (handles unanswered)
   - calls sendQuizResult
   --------------- */
function autoSubmit() {
  // Compute score from recorded answers (handles partial)
  let computedScore = 0;
  for (let i = 0; i < userAnswers.length; i++) {
    const ans = userAnswers[i];
    if (ans && ans.correct) computedScore++;
  }

  // Show result UI
  clearInterval(timer);
  third.classList.remove("active");
  result.classList.add("active");
  finalScore.textContent = computedScore;

  const percentage = (computedScore / currentQuizArray.length) * 100;
  if (percentage === 100) comment.textContent = "Perfect! You're a genius";
  else if (percentage >= 80) comment.textContent = "Excellent work!";
  else if (percentage >= 60) comment.textContent = "Good effort! You’re getting there";
  else if (percentage >= 40) comment.textContent = "Not bad, but you need more practice";
  else if (percentage >= 20) comment.textContent = "Keep trying! You'll improve";
  else comment.textContent = "Don't give up! Review and try again";

  // Subject detection
  let subject = "";
  if (lastPool === geographyQuest) subject = "Geography";
  else if (lastPool === historyQuest) subject = "History";
  else if (lastPool === scienceQuest) subject = "Science";

  // compute timeTaken with serverStart if available:
  let timeTakenStr = '00:00:00';
  if (quizStartServerTime) {
    const now = new Date();
    const diffMs = now.getTime() - quizStartServerTime.getTime();
    const hours = Math.floor(diffMs / 3600000);
    const minutes = Math.floor((diffMs % 3600000) / 60000);
    const seconds = Math.floor((diffMs % 60000) / 1000);
    timeTakenStr = `${String(hours).padStart(2,'0')}:${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`;
  }

  // send to backend
  sendQuizResult({
    subject,
    score: computedScore,
    percentage: ((computedScore / currentQuizArray.length) * 100).toFixed(2),
    timeTaken: timeTakenStr,
    answers: userAnswers
  });
}

/* ---------------
   sendQuizResult - keeps original structure but sends extra details
   Expects your server save_result.php to accept JSON (update server side if needed)
   --------------- */
function sendQuizResult(resultData){
  const data = {
    subject: resultData.subject,
    score: resultData.score,
    percentage: resultData.percentage || null,
    timeTaken: resultData.timeTaken || null,
    answers: resultData.answers || []
  };

  const json = JSON.stringify(data);

  const xhr = new XMLHttpRequest();
  xhr.onreadystatechange = function() {
    if(xhr.readyState == 4) {
      // If server responds 200, attempt to parse JSON
      if (xhr.status == 200) {
        try {
          const res = JSON.parse(xhr.responseText);
          if(res.pass){
            alert(res.success || "Result saved.");
          } else if(res.error){
            alert(res.error);
          } else if (res.success) {
            alert(res.success);
          } else {
            // fallback
            console.log("Server response:", res);
          }
        } catch (err) {
          console.log("Response from server:", xhr.responseText);
        }
      } else {
        console.error("Failed to save result. Status:", xhr.status);
      }
    }
  };

  xhr.open("POST", "save_result.php", true);
  xhr.setRequestHeader("Content-Type", "application/json");
  xhr.send(json);
};

/* ---------------
   Restart / End handlers
   --------------- */
restart.addEventListener("click", () => {
  result.classList.remove("active");
  // Start a fresh quiz from same pool — ask server time again
  let pool = geographyQuest;
  if (lastPool === historyQuest) pool = historyQuest;
  else if (lastPool === scienceQuest) pool = scienceQuest;
  startQuiz(pool);
});

endDuringQuiz.addEventListener("click", ()=> {
  // If user chooses to end during quiz, stop timers and go back to options
  clearInterval(timer);
  if (serverSyncInterval) {
    clearInterval(serverSyncInterval);
    serverSyncInterval = null;
  }
  third.classList.remove("active");
  option.classList.add("active");
});

/* ---------------
   Logout button (unchanged)
   --------------- */
btn.addEventListener("click", (e) => {
  Swal.fire({
    title: "Are you sure?",
    text: "You will be logged out of your account.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#7b0d56",
    cancelButtonColor: "#ffce8a",
    cancelButtonText: "No",
    confirmButtonText: "Yes, log me Out"
  }).then((result) => {
    if (result.isConfirmed) {
      const xhr = new XMLHttpRequest();
      xhr.onreadystatechange = function() {
        if (xhr.readyState === 4 && xhr.status === 200) {
          try {
            const res = JSON.parse(xhr.responseText);
            if (res.success) {
              Swal.fire({
                title: "Logged out!",
                text: "You have been successfully logged out",
                icon: "success"
              }).then(() => {
                window.location.href = "quizhome.html";
              });
            } else {
              Swal.fire({
                title: "Error",
                text: res.message || "Logout failed. Try again.",
                icon: "error"
              });
            }
          } catch (err) {
            console.log("Logout response:", xhr.responseText);
            Swal.fire({
              title: "Logged out!",
              text: "You have been successfully logged out",
              icon: "success"
            }).then(() => {
              window.location.href = "quizhome.html";
            });
          }
        }
      };

      xhr.open("POST", "logout.php", true);
      xhr.setRequestHeader("Content-Type", "application/json");
      xhr.send(); // nothing to send
    } else if (result.dismiss === Swal.DismissReason.cancel) {
      Swal.fire({
        title: "Cancelled",
        text: "Logout cancelled. You're still logged in.",
        icon: "info",
        timer: 1500,
        showConfirmButton: false
      });
    }
  });
});











// const firstScreen = document.getElementById("first-screen");
// const option = document.getElementById("option-screen");
// const third = document.getElementById("third");
// const result = document.getElementById("result-screen");
// const challenge = document.getElementById("challenge");
// const read = document.getElementById("red");
// const geography = document.getElementById("button1");
// const history = document.getElementById("button2");
// const science = document.getElementById("button3");
// const questions = document.getElementById("question");
// const currentQuestSpan = document.getElementById("current-question");
// const totalQuestSpan = document.getElementById("total-question");
// const currentScore = document.getElementById("current-score");
// const answerCont = document.getElementById("answer-container");
// const progressBar = document.getElementById("progress-bar");
// const finalScore = document.getElementById("final-score");
// const comment = document.getElementById("comment");
// const restart = document.getElementById("restart-btn");
// const endDuringQuiz = document.getElementById("end-during-quiz");
// const timerDisplay = document.getElementById("timer-display");
// const blog = document.getElementById("blog");
// const back = document.getElementById("bac");
// const term = document.getElementById("terminate");
// const home = document.getElementById("lungu");
// const btn = document.getElementById("logout-btn");


// challenge.addEventListener("click", (e) => {
//   firstScreen.classList.remove("active");
//   option.classList.add("active");
// });

// read.addEventListener("click", (e) => {
//   firstScreen.classList.remove("active");
//   blog.classList.add("active");
// });

// back.addEventListener("click", (e)=>{
//   blog.classList.remove("active");
//   firstScreen.classList.add("active");
// });

// term.addEventListener("click", (e)=>{
//   third.classList.remove("active");
//   option.classList.add("active");
// });

// home.addEventListener("click", (e)=>{
//   option.classList.remove("active");
//   firstScreen.classList.add("active");
// });


// const geographyQuest = [
//   { question: "Which river system forms the world's largest drainage basin?", answers: [ { text: "Amazon River", correct: true }, { text: "Congo River", correct: false }, { text: "Nile River", correct: false }, { text: "Mississippi River", correct: false }, ], },
//   { question: "Mount Elbrus, Europe’s highest peak, is located in which mountain range?", answers: [ { text: "Alps", correct: false }, { text: "Caucasus Mountains", correct: true }, { text: "Carpathians", correct: false }, { text: "Pyrenees", correct: false }, ], },
//   { question: "Which country has the largest number of neighboring countries by land border?", answers: [ { text: "Russia", correct: false }, { text: "Brazil", correct: false }, { text: "China", correct: true }, { text: "India", correct: false }, ], },
//   { question: "What is the deepest known point in the Earth’s oceans?", answers: [ { text: "Mariana Trench (Challenger Deep)", correct: true }, { text: "Tonga Trench", correct: false }, { text: "Puerto Rico Trench", correct: false }, { text: "Java Trench", correct: false }, ], },
//   { question: "Which desert is the largest hot desert in the world?", answers: [ { text: "Gobi Desert", correct: false }, { text: "Kalahari Desert", correct: false }, { text: "Great Victoria Desert", correct: false }, { text: "Sahara Desert", correct: true }, ], },
//   { question: "Lake Baikal, the world’s deepest freshwater lake, is found in which country?", answers: [ { text: "Russia", correct: true }, { text: "Kazakhstan", correct: false }, { text: "Mongolia", correct: false }, { text: "China", correct: false }, ], },
//   { question: "Which two continents are entirely located in the Southern Hemisphere?", answers: [ { text: "Africa and Antarctica", correct: false }, { text: "Australia and Antarctica", correct: true }, { text: "South America and Africa", correct: false }, { text: "Australia and South America", correct: false }, ], },
//   { question: "The Strait of Malacca connects which two major bodies of water?", answers: [ { text: "Indian Ocean and South China Sea", correct: true }, { text: "Mediterranean Sea and Red Sea", correct: false }, { text: "Atlantic Ocean and Caribbean Sea", correct: false }, { text: "Black Sea and Aegean Sea", correct: false }, ], },
//   { question: "Which country has the highest average elevation in the world?", answers: [ { text: "Bhutan", correct: false }, { text: "Nepal", correct: false }, { text: "Tajikistan", correct: false }, { text: "Lesotho", correct: true }, ], },
//   { question: "Which ocean current is primarily responsible for the mild climate of Western Europe?", answers: [ { text: "North Atlantic Drift", correct: true }, { text: "Canary Current", correct: false }, { text: "Benguela Current", correct: false }, { text: "Humboldt Current", correct: false }, ], },
// ];

// const historyQuest = [
//   { question: "Who was the first President of the United States?", answers: [ { text: "George Washington", correct: true }, { text: "Thomas Jefferson", correct: false }, { text: "Abraham Lincoln", correct: false }, { text: "John Adams", correct: false }, ], },
//   { question: "In which year did World War II end?", answers: [ { text: "1942", correct: false }, { text: "1945", correct: true }, { text: "1939", correct: false }, { text: "1948", correct: false }, ], },
//   { question: "Who discovered the Americas in 1492?", answers: [ { text: "Christopher Columbus", correct: true }, { text: "Ferdinand Magellan", correct: false }, { text: "Amerigo Vespucci", correct: false }, { text: "Leif Erikson", correct: false }, ], },
//   { question: "The fall of the Berlin Wall occurred in which year?", answers: [ { text: "1987", correct: false }, { text: "1989", correct: true }, { text: "1991", correct: false }, { text: "1993", correct: false }, ], },
//   { question: "Who was the British monarch during the American Revolution?", answers: [ { text: "King George III", correct: true }, { text: "Queen Victoria", correct: false }, { text: "King Henry VIII", correct: false }, { text: "King Edward VII", correct: false }, ], },
//   { question: "The Magna Carta was signed in which year?", answers: [ { text: "1215", correct: true }, { text: "1315", correct: false }, { text: "1415", correct: false }, { text: "1515", correct: false }, ], },
//   { question: "Which empire was ruled by Julius Caesar?", answers: [ { text: "Roman Empire", correct: true }, { text: "Ottoman Empire", correct: false }, { text: "Persian Empire", correct: false }, { text: "Mongol Empire", correct: false }, ], },
//   { question: "Who was the first emperor of China?", answers: [ { text: "Qin Shi Huang", correct: true }, { text: "Han Wudi", correct: false }, { text: "Sun Tzu", correct: false }, { text: "Emperor Taizong", correct: false }, ], },
//   { question: "In which year did the Titanic sink?", answers: [ { text: "1912", correct: true }, { text: "1905", correct: false }, { text: "1920", correct: false }, { text: "1918", correct: false }, ], },
//   { question: "Who led the Indian independence movement?", answers: [ { text: "Mahatma Gandhi", correct: true }, { text: "Jawaharlal Nehru", correct: false }, { text: "Subhas Chandra Bose", correct: false }, { text: "Bhagat Singh", correct: false }, ], },
// ];

// const scienceQuest = [
//   { question: "What is the chemical symbol for water?", answers: [ { text: "H2O", correct: true }, { text: "O2", correct: false }, { text: "CO2", correct: false }, { text: "HO", correct: false }, ], },
//   { question: "What planet is known as the Red Planet?", answers: [ { text: "Mars", correct: true }, { text: "Venus", correct: false }, { text: "Jupiter", correct: false }, { text: "Saturn", correct: false }, ], },
//   { question: "What gas do plants absorb from the atmosphere?", answers: [ { text: "Carbon Dioxide", correct: true }, { text: "Oxygen", correct: false }, { text: "Nitrogen", correct: false }, { text: "Hydrogen", correct: false }, ], },
//   { question: "The human skeleton is made up of how many bones?", answers: [ { text: "206", correct: true }, { text: "201", correct: false }, { text: "208", correct: false }, { text: "210", correct: false }, ], },
//   { question: "Which organ pumps blood throughout the body?", answers: [ { text: "Heart", correct: true }, { text: "Lungs", correct: false }, { text: "Liver", correct: false }, { text: "Kidney", correct: false }, ], },
//   { question: "What is the boiling point of water at sea level?", answers: [ { text: "100°C", correct: true }, { text: "90°C", correct: false }, { text: "110°C", correct: false }, { text: "120°C", correct: false }, ], },
//   { question: "What particle has a negative charge?", answers: [ { text: "Electron", correct: true }, { text: "Proton", correct: false }, { text: "Neutron", correct: false }, { text: "Photon", correct: false }, ], },
//   { question: "Which vitamin is produced when a person is exposed to sunlight?", answers: [ { text: "Vitamin D", correct: true }, { text: "Vitamin C", correct: false }, { text: "Vitamin B12", correct: false }, { text: "Vitamin A", correct: false }, ], },
//   { question: "The process by which plants make food is called?", answers: [ { text: "Photosynthesis", correct: true }, { text: "Respiration", correct: false }, { text: "Transpiration", correct: false }, { text: "Fermentation", correct: false }, ], },
//   { question: "What is the center of an atom called?", answers: [ { text: "Nucleus", correct: true }, { text: "Electron", correct: false }, { text: "Proton", correct: false }, { text: "Neutron", correct: false }, ], },
// ];

// // --- QUIZ LOGIC ---
// let currentQuestionIndex = 0;
// let score = 0;
// let answersDisabled = false;
// let timer;
// let timeLeft = 30;
// let currentQuizArray = [];
// totalQuestSpan.textContent = 10; 

// geography.addEventListener("click", () => startQuiz(geographyQuest));
// history.addEventListener("click", () => startQuiz(historyQuest));
// science.addEventListener("click", () => startQuiz(scienceQuest));

// function startQuiz(quizArray) {
//   currentQuizArray = quizArray;
//   currentQuestionIndex = 0;
//   score = 0;
//   timeLeft = 100;
//   currentScore.textContent = 0;
//   option.classList.remove("active");
//   third.classList.add("active");
//   alert("Your quiz starts now");
//   startTimer();
//   showQuiz();
// }

// function startTimer() {
//   clearInterval(timer);
//   timerDisplay.textContent = `Time Left: ${timeLeft}s`;

//   timer = setInterval(() => {
//     timeLeft--;
//     timerDisplay.textContent = `Time Left: ${timeLeft}s`;

//     if (timeLeft <= 0) {
//       clearInterval(timer);
//       showResults();
//     }
//   }, 1000);
// }

// function showQuiz() {
//   answersDisabled = false;
//   const currentQuest = currentQuizArray[currentQuestionIndex];

//   currentQuestSpan.textContent = currentQuestionIndex + 1;
//   const progressPercent = (currentQuestionIndex / currentQuizArray.length) * 100;
//   progressBar.style.width = progressPercent + "%";

//   questions.textContent = currentQuest.question;

//   answerCont.innerHTML = "";
//   currentQuest.answers.forEach((answer) => {
//     const button = document.createElement("button");
//     button.textContent = answer.text;
//     button.classList.add("answer-btn");
//     button.dataset.correct = answer.correct;
//     button.addEventListener("click", selectAnswer);
//     answerCont.appendChild(button);
//   });
// }

// function selectAnswer(event) {
//   if (answersDisabled) return;
//   answersDisabled = true;

//   const selectedBtn = event.target;
//   const isCorrect = selectedBtn.dataset.correct === "true";

//   Array.from(answerCont.children).forEach((btn) => {
//     if (btn.dataset.correct === "true") btn.classList.add("correct");
//   });

//   if (!isCorrect) selectedBtn.classList.add("incorrect");

//   if (isCorrect) {
//     score++;
//     currentScore.textContent = score;
//   }

//   setTimeout(() => {
//     currentQuestionIndex++;
//     if (currentQuestionIndex < currentQuizArray.length) {
//       showQuiz();
//     } else {
//       showResults();
//     }
//   }, 1000);
// }


// function showResults() {
//   clearInterval(timer);
//   third.classList.remove("active");
//   result.classList.add("active");
//   finalScore.textContent = score;

//   const percentage = (score / currentQuizArray.length) * 100;
//   if (percentage === 100) comment.textContent = "Perfect! You're a genius";
//   else if (percentage >= 80) comment.textContent = "Excellent work!";
//   else if (percentage >= 60) comment.textContent = "Good effort! You’re getting there";
//   else if (percentage >= 40) comment.textContent = "Not bad, but you need more practice";
//   else if (percentage >= 20) comment.textContent = "Keep trying! You'll improve";
//   else comment.textContent = "Don't give up! Review and try again";

//   let subject = "";
//   if (currentQuizArray === geographyQuest) subject = "Geography";
//   else if (currentQuizArray === historyQuest) subject = "History";
//   else if (currentQuizArray === scienceQuest) subject = "Science";

//  sendQuizResult({ subject, score });
// }

// function sendQuizResult(resultData){
//   const data = {
//     subject: resultData.subject,
//     score: resultData.score
//   };

//   const json = JSON.stringify(data);

//   const xhr = new XMLHttpRequest();
//   xhr.onreadystatechange = function() {
//     if(xhr.readyState == 4 && xhr.status == 200) {
//       console.log(xhr.responseText);
//       const res = JSON.parse(xhr.responseText);

//       if(res.pass){
//         alert(res.success);
//       }else if(res.error){
//         alert(res.error);
//       }else{
//         alert(res.failed);
//       }

//     }
//   };

//   xhr.open("POST", "save_result.php", true);
//   xhr.setRequestHeader("Content-Type", "application/json");
//   xhr.send(json);

// };

// restart.addEventListener("click", () => {
//   result.classList.remove("active");
//   shuffleQuestions(currentQuizArray);
//   startQuiz(currentQuizArray);
// });

// function shuffleQuestions(array) {
//   for (let i = array.length - 1; i > 0; i--) {
//     const j = Math.floor(Math.random() * (i + 1));
//     [array[i], array[j]] = [array[j], array[i]];
//   }
// }


// endDuringQuiz.addEventListener("click", ()=> {
//   clearInterval(timer);
//   result.classList.remove("active");
//   option.classList.add("active");
// });

// btn.addEventListener("click", (e) => {
//   Swal.fire({
//     title: "Are you sure?",
//     text: "You will be logged out of your account.",
//     icon: "warning",
//     showCancelButton: true,
//     confirmButtonColor: "#7b0d56",
//     cancelButtonColor: "#ffce8a",
//     cancelButtonText: "No",
//     confirmButtonText: "Yes, log me Out"
//   }).then((result) => {
//     if (result.isConfirmed) {
//       const xhr = new XMLHttpRequest();
//       xhr.onreadystatechange = function() {
//         if (xhr.readyState === 4 && xhr.status === 200) {
//           console.log(xhr.responseText);
//           const res = JSON.parse(xhr.responseText);

//           if (res.success) {
//             Swal.fire({
//               title: "Logged out!",
//               text: "You have been successfully logged out",
//               icon: "success"
//             }).then(() => {
//               window.location.href = "quizhome.html";
//             });
//           } else {
//             Swal.fire({
//               title: "Error",
//               text: res.message || "Logout failed. Try again.",
//               icon: "error"
//             });
//           }
//         }
//       };

//       xhr.open("POST", "logout.php", true);
//       xhr.setRequestHeader("Content-Type", "application/json");
//       xhr.send(); // nothing to send
//     } else if (result.dismiss === Swal.DismissReason.cancel) {
//       Swal.fire({
//         title: "Cancelled",
//         text: "Logout cancelled. You're still logged in.",
//         icon: "info",
//         timer: 1500,
//         showConfirmButton: false
//       });
//     }
//   });
// });
