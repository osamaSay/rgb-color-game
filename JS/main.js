/////////// HTML Element ///////////

let rgbSyntax = document.getElementById('rgbSyntax');
let easyBtn = document.getElementById('easyBtn');
let hardBtn = document.getElementById('hardBtn');
let getColorsBtn = document.getElementById('getColorsBtn');
let colorsContainer = document.getElementById('colorsContainer');




/////////// App variables ///////////
let levels = {
  easy: {
    name: "easy",
    numberOfCards: 3,
  },
  hard: {
    name: "hard",
    numberOfCards: 6,
  },
}
let correctAnswer;
let selectedLevel = "easy";

/////////// Functions ///////////

// Generate Random Color
function generateRandomColor() {
  let red = Math.trunc(Math.random() * 256);
  let green = Math.trunc(Math.random() * 256);
  let blue = Math.trunc(Math.random() * 256);
  let color = `rgb(${red},${green},${blue})`;
  return color
}

// Generate Cards According To Level
function askQuestion(level) {
  let numberCards = levels[level].numberOfCards;
  let colors = [];
  for (let i = 1; i <= numberCards; i++) {
    colors.push(generateRandomColor())
  }
  displayCards(colors)
  correctAnswer = colors[Math.trunc(Math.random() * colors.length)]
  rgbSyntax.innerHTML = correctAnswer;

}

// Display Cards Color

function displayCards(colorsArr) {
  let cartana = ``;
  for (let i = 0; i < colorsArr.length; i++) {
    cartana += `
        <div class="col-md-4">
          <div class="color-card rounded" style="background-color:${colorsArr[i]}"></div>
        </div> `
  }
  colorsContainer.innerHTML = cartana;
  checkAnswer("color-card")
}

function checkAnswer(){
  let allCards = document.querySelectorAll(".color-card");
  for (let i = 0; i < allCards.length; i++) {
    allCards[i].addEventListener("click", function(e) {
      if (e.target.style.backgroundColor.replaceAll(" ", "") === correctAnswer) {
        alert("Congratualtions");
        askQuestion(selectedLevel)
      } else {
        alert("try again");
        e.target.style.display = "none";
      }
      
    })
  }
}

/////////// Events ///////////

getColorsBtn.addEventListener("click", () => {
  generateRandomColor()
  askQuestion(selectedLevel)
})

hardBtn.addEventListener("click",()=> {
  selectedLevel = "hard";
  hardBtn.classList.add("active");
  easyBtn.classList.remove("active");
  askQuestion(selectedLevel)
})

easyBtn.addEventListener("click",()=> {
  selectedLevel = "easy";
  hardBtn.classList.remove("active");
  easyBtn.classList.add("active");
  askQuestion(selectedLevel)
})