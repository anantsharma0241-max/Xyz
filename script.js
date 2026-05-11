const startBtn =
document.getElementById("startBtn");

const introBox =
document.getElementById("introBox");

const quizBox =
document.getElementById("quizBox");

const resultBox =
document.getElementById("resultBox");

const letterBox =
document.getElementById("letterBox");

const letterBtn =
document.getElementById("letterBtn");

const question =
document.getElementById("question");

let current = 0;

const questions = [

"Who fell first? 😌",

"Who replies faster? 📱",

"Who gets jealous more? 😂",

"Who overthinks more? 😭",

"Who acts cute without trying? 🌸",

"Who says 'nothing' when upset? 😏",

"Who secretly loves more? ❤️",

"Who would lose every argument but still continue? 😂",

"Who makes normal days better? ✨",

"Who is more obsessed? 👀"
];

startBtn.onclick = () => {

  introBox.classList.add("hidden");

  quizBox.classList.remove("hidden");
};

function nextQuestion(){

  current++;

  if(current < questions.length){

    question.innerText =
    questions[current];
  }

  else{

    quizBox.classList.add("hidden");

    resultBox.classList.remove("hidden");
  }
}

letterBtn.onclick = () => {

  resultBox.classList.add("hidden");

  letterBox.classList.remove("hidden");
};

function openWhatsApp(){

  const number =
  "91XXXXXXXXXX";

  const msg =

`Virtual Hug Received 🤗❤️

Status:
Still cute together 😌✨`;

  window.open(

`https://wa.me/${number}?text=${encodeURIComponent(msg)}`,

"_blank"
  );
}