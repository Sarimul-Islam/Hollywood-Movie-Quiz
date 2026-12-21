// ALL 30 QUESTIONS

const questions = [

{
q:"Who played Tony Stark in the Marvel movies?",
o:["Chris Evans","Robert Downey Jr.","Chris Hemsworth","Mark Ruffalo"],
a:1
},

{
q:"Which movie features the character Dominic Toretto?",
o:["Mission Impossible","Transporter","Fast & Furious","John Wick"],
a:2
},

{
q:"Who played Jack Dawson in Titanic?",
o:["Brad Pitt","Leonardo DiCaprio","Tom Cruise","Matt Damon"],
a:1
},

{
q:"What is the name of Harry Potter's owl?",
o:["Crookshanks","Hedwig","Dobby","Fawkes"],
a:1
},

{
q:"Which movie features the fictional kingdom of Wakanda?",
o:["Thor","Black Panther","Iron Man","Doctor Strange"],
a:1
},

{
q:"Who directed the movie Inception?",
o:["James Cameron","Steven Spielberg","Christopher Nolan","Ridley Scott"],
a:2
},

{
q:"Which actor played Jack Sparrow?",
o:["Orlando Bloom","Johnny Depp","Tom Hanks","Hugh Jackman"],
a:1
},

{
q:"In which movie does the character Neo appear?",
o:["The Matrix","Inception","Interstellar","Blade Runner"],
a:0
},

{
q:"Which movie features the character Forrest Gump?",
o:["The Green Mile","Cast Away","Forrest Gump","Saving Private Ryan"],
a:2
},

{
q:"Who played Wolverine in the X-Men movies?",
o:["Ryan Reynolds","Hugh Jackman","Christian Bale","Ben Affleck"],
a:1
},

{
q:"What is Thor's hammer called?",
o:["Excalibur","Mjolnir","Stormbreaker","Gungnir"],
a:1
},

{
q:"What is Batman's main city?",
o:["Metropolis","New York","Gotham City","Star City"],
a:2
},

{
q:"What is Superman's birth name?",
o:["Bruce Wayne","Clark Kent","Kal-El","Barry Allen"],
a:2
},

{
q:"Who plays Deadpool in the movies?",
o:["Ryan Gosling","Ryan Reynolds","Chris Pratt","Jake Gyllenhaal"],
a:1
},

{
q:"Which Infinity Stone is associated with time?",
o:["Mind Stone","Power Stone","Time Stone","Soul Stone"],
a:2
},

{
q:"What is the real name of Black Panther?",
o:["T'Challa","Erik Killmonger","M'Baku","Sam Wilson"],
a:0
},

{
q:"Who is known as the God of Mischief in Marvel?",
o:["Thor","Loki","Thanos","Odin"],
a:1
},

{
q:"Which actor played Batman in The Dark Knight trilogy?",
o:["Ben Affleck","Michael Keaton","Christian Bale","Robert Pattinson"],
a:2
},

{
q:"Which movie features the famous character John Wick?",
o:["Nobody","Taken","John Wick","The Equalizer"],
a:2
},

{
q:"In Interstellar, what is the name of the robot that accompanies the astronauts?",
o:["Jarvis","TARS","Ultron","Vision"],
a:1
},

{
q:"Which actor stars as Ethan Hunt in Mission: Impossible?",
o:["Tom Cruise","Brad Pitt","Keanu Reeves","Jason Statham"],
a:0
},

{
q:"Which movie features the quote 'I'll be back'?",
o:["Terminator","Predator","RoboCop","Die Hard"],
a:0
},

{
q:"What is the name of the planet in Avatar?",
o:["Krypton","Pandora","Arrakis","Tatooine"],
a:1
},

{
q:"Which movie features a computer system called HAL 9000?",
o:["The Matrix","Blade Runner","2001: A Space Odyssey","Interstellar"],
a:2
},

{
q:"Who played the Joker in The Dark Knight (2008)?",
o:["Joaquin Phoenix","Jared Leto","Heath Ledger","Jack Nicholson"],
a:2
},

{
q:"Which movie won Best Picture at the 2020 Academy Awards ceremony?",
o:["Joker","1917","Parasite","Once Upon a Time in Hollywood"],
a:2
},

{
q:"Who played Andy Dufresne in The Shawshank Redemption?",
o:["Morgan Freeman","Tim Robbins","Tom Hanks","Kevin Spacey"],
a:1
},

{
q:"Which actor played the main character in Gladiator (2000)?",
o:["Russell Crowe","Brad Pitt","Gerard Butler","Christian Bale"],
a:0
},

{
q:"What is the name of the fictional desert planet in Dune?",
o:["Hoth","Arrakis","Pandora","Endor"],
a:1
},

{
q:"Which movie features the character Tyler Durden?",
o:["American Psycho","Se7en","Fight Club","Shutter Island"],
a:2
}

];


// QUIZ VARIABLES

let current = 0;

let answers = new Array(questions.length).fill(null);

let submitted = false;


// DISPLAY QUESTION

function renderQuestion() {

  const q = questions[current];

  document.getElementById("questionCount").textContent =
    `Question ${current + 1} of ${questions.length}`;

  document.getElementById("answeredCount").textContent =
    `Answered: ${answers.filter(a => a !== null).length}/${questions.length}`;

  document.getElementById("progressBar").style.width =
    `${((current + 1) / questions.length) * 100}%`;

  let html = `
    <div class="question">
      <strong>${current + 1}. ${q.q}</strong>
    </div>
  `;

  q.o.forEach((option, i) => {

    const selected = answers[current] === i ? "selected" : "";

    html += `
      <div class="option ${selected}"
           onclick="selectAnswer(${i})">

        ${String.fromCharCode(65 + i)}. ${option}

      </div>
    `;

  });

  document.getElementById("questionArea").innerHTML = html;

  document.getElementById("prevBtn").disabled = current === 0;

  const nextBtn = document.getElementById("nextBtn");

  if (current === questions.length - 1) {

    nextBtn.textContent = "Submit Quiz ✓";
    nextBtn.classList.add("submit-btn");

  } else {

    nextBtn.textContent = "Next →";
    nextBtn.classList.remove("submit-btn");

  }

}


// SELECT ANSWER

function selectAnswer(i) {

  if (submitted) return;

  answers[current] = i;

  renderQuestion();

}


// NEXT / SUBMIT BUTTON

function nextQuestion() {

  if (submitted) return;

  // Move to next question

  if (current < questions.length - 1) {

    current++;

    renderQuestion();

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    return;

  }

  // Last question: validate all answers

  const unanswered = answers.filter(a => a === null).length;

  if (unanswered > 0) {

    alert(
      `You have ${unanswered} unanswered question(s). Please answer all questions before submitting.`
    );

    return;

  }

  // Submit quiz

  submitQuiz();

}


// PREVIOUS BUTTON

function previousQuestion() {

  if (current > 0 && !submitted) {

    current--;

    renderQuestion();

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  }

}


// SUBMIT QUIZ

function submitQuiz() {

  if (submitted) return;

  if (answers.length !== questions.length ||
      answers.some(a => a === null)) {

    alert("Please answer all 30 questions first!");

    return;

  }

  submitted = true;

  let score = 0;

  questions.forEach((q, i) => {

    if (answers[i] === q.a) {

      score++;

    }

  });

  // Hide quiz and show results

  document.getElementById("quiz").style.display = "none";

  document.getElementById("result").style.display = "block";

  document.getElementById("score").textContent =
    `${score} / ${questions.length}`;

  // Performance rating

  let rating;
  let message;

  if (score >= 26) {

    rating = "🏆 Hollywood Master!";

    message = "Outstanding! You know Hollywood inside out.";

  } else if (score >= 21) {

    rating = "🌟 Movie Expert!";

    message = "Excellent movie knowledge!";

  } else if (score >= 15) {

    rating = "🎥 Movie Buff!";

    message = "Great job! You know your Hollywood movies.";

  } else if (score >= 10) {

    rating = "🍿 Casual Movie Fan!";

    message = "Good effort! Keep watching movies.";

  } else {

    rating = "🎬 Beginner!";

    message = "Time for a Hollywood movie marathon!";

  }

  document.getElementById("rating").textContent = rating;

  document.getElementById("message").textContent = message;

  // Show answer review

  showReview();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


// ANSWER REVIEW

function showReview() {

  let html = "";

  questions.forEach((q, i) => {

    const correct = answers[i] === q.a;

    html += `

      <div class="review-item">

        <strong>${i + 1}. ${q.q}</strong>

        <br><br>

        Your answer:

        <span class="${correct ? 'feedback-correct' : 'feedback-wrong'}">

          ${String.fromCharCode(65 + answers[i])}. ${q.o[answers[i]]}

        </span>

        <br>

        Correct answer:

        <span class="feedback-correct">

          ${String.fromCharCode(65 + q.a)}. ${q.o[q.a]}

        </span>

        <br><br>

        ${correct ? "✅ Correct!" : "❌ Incorrect!"}

      </div>

    `;

  });

  document.getElementById("reviewArea").innerHTML = html;

}


// RESTART QUIZ

function restartQuiz() {

  current = 0;

  answers = new Array(questions.length).fill(null);

  submitted = false;

  document.getElementById("result").style.display = "none";

  document.getElementById("quiz").style.display = "block";

  renderQuestion();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


// START QUIZ

renderQuestion();
