const array = [
  {
    question: "What is the national flower of Japan?",

    answer: [
      { option: "rose flower", correct: false },
      { option: "Cherry blossom", correct: true },
      {
        option: "Daisy",
        correct: false,
      },
      {
        option: "Tulip",
        correct: false,
      },
    ],
  },
  {
    question: "How many stripes are there on the U.S. flag? ",

    answer: [
      {
        option: "13",
        correct: true,
      },
      {
        option: "10",
        correct: false,
      },
      {
        option: "11",
        correct: false,
      },
      {
        option: "15",
        correct: false,
      },
    ],
  },
  {
    question: "What is the smallest country in the world?",

    answer: [
      {
        option: "Marshall Islands",
        correct: false,
      },
      {
        option: "Vatican City",
        correct: true,
      },
      {
        option: "Tuvalu",
        correct: false,
      },
      {
        option: "Nauru",
        correct: false,
      },
    ],
  },
  {
    question: "Which country is known for the 'One Belt, One Road' initiative?",
    answer: [
      {
        option: "china",
        correct: true,
      },
      {
        option: "korea",
        correct: false,
      },
      {
        option: "UK",
        correct: false,
      },
      {
        option: "USA",
        correct: false,
      },
    ],
  },
];

const questions = document.getElementById("question");
const answerButton = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

// variable to store the question index or scroe
let currentQuestionIndex = 0;
let score = 0;

//  function when the quiz is strated
function StartQuiz() {
  // question index start from 0
  currentQuestionIndex = 0;
  score = 0;
  // at the end of the quiz we will restart it so button shouuld be next
  nextButton.innerHTML = " Next";
  // then it will call the function which show next question
  ShowQuestion();
}

function ShowQuestion() {
  resetState();
  // returns question and question index
  let currentQuestion = array[currentQuestionIndex];
  // show question number if the index is 0 the question number will be 1
  let questionNo = currentQuestionIndex + 1;
  // adding questions in html
  questions.innerHTML = questionNo + ". " + currentQuestion.question;
  // dislpay the answers
  currentQuestion.answer.forEach((answers) => {
    // it will create a button tag
    const button = document.createElement("button");
    // adding answer text in button
    button.innerHTML = answers.option;
    // adding class
    button.classList.add("btn");
    // displaying button in the div
    answerButton.appendChild(button);
    if (answers.correct) {
      button.dataset.correct = answers.correct;
    }
    // when answer button is called it will call the selectAnwer function
    button.addEventListener("click", selectAnswer);
  });
}

// reset the quiz
function resetState() {
  nextButton.style.display = "none";
  while (answerButton.firstChild) {
    answerButton.removeChild(answerButton.firstChild);
  }
}
function selectAnswer(e) {
  // when the button is select it will add the selected button in this varaible
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }
  //
  Array.from(answerButton.children).forEach((button) => {
    // foreach button it will check the dateset if it is true then it will add classname correct
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    // if the correct button is clicked it will disabled the other buttons
    button.disabled = true;
  });
  // the it will dislpay the next button
  nextButton.style.display = "block";
}

function showScore(){
resetState();
questions.innerHTML = `you scored ${score} out of ${array.length}!`
nextButton.innerHTML = 'Play Again'
nextButton.style.display = "block"
}

function handleNextbutton() {
  currentQuestionIndex++;
  // it will display the next question
  if(currentQuestionIndex < array.length){
    ShowQuestion()
  }
  // if there is no more questions it will display the score
  else{
    showScore()
  }
}

nextButton.addEventListener("click", () => {
  // if questionindex is less than question number it will add the handlenextbutton function
  if (currentQuestionIndex < array.length) {
    handleNextbutton();
  } else {
    StartQuiz();
  }
});
StartQuiz();
