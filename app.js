

let dice = [
  "./images/one.png",
  "./images/two.png",
  "./images/three.png",

  "./images/four.png",

  "./images/five.png",

  "./images/six.png"
 ];

  let img = document.getElementById("images");
  let store = document.getElementById("store");
  let scoreBoard = document.getElementById("score");
  let score=0;
  let sound = new Audio("./sound/dice-roll.mp3");

  function roll(){
    let randomIndex=Math.floor(Math.random()*dice.length);
    let diceRoll = dice[randomIndex];
    // sound
    sound.currentTime = 0;
    sound.play();

    // animation
    img.style.transform = "rotate(720deg)";
    
    setTimeout(() => {
      img.src=diceRoll;
      img.classList.add("shake");
        img.style.transform = "rotate(0deg)";
        
     }, 200);
     setTimeout(() => {
    img.classList.remove("shake");
}, 400);

      //  score
    score += randomIndex+1;
    scoreBoard.textContent='score '+score;

    //  history
    let item = document.createElement("div");
    item.classList.add('dice-roll');
    let newImg = document.createElement("img");
    newImg.classList.add('imags')
    newImg.src=diceRoll;

    
    number=document.createElement("div")
    number.classList.add("font");
      number.textContent = 'Roll' + (randomIndex+1);

    
    item.appendChild(newImg);
    item.appendChild(number);
    store.appendChild(item);
    
  }
  function reset() {
     score = 0;
     scoreBoard.textContent = "Score: 0";
     store.innerHTML = "";
     img.src = "./images/six.png";
  }