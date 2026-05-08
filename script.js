 function controller(event){

    if(event.key == "Enter"){
    alert("Press ENTER to start the game");
      if(runWorker == 0){
         run();
         runSound.play();
         updateScore();
         moveBackground();
         flameMarginLeft.forEach(flameCreateAndMove);
      }
    }
  
    
    if (event.key == " "){
        if(jumpWorker == 0){
             if(runWorker != 0) {
               clearInterval(runWorker);
                runSound.pause();
                jump();
                jumpSound.play();
    
            }
        }
      }
    }
    
    var runImage = 1;
    var runWorker = 0;
    var runSound = new Audio("run.mp3");
    runSound.loop = true;
    
    function run(){
    
         runWorker = setInterval(()=>{
            runImage = runImage + 1;
    
        if(runImage == 9){
           runImage = 1;
    }
    
    document.getElementById("boy").src = "run" + runImage + ".png";
    },150);
    }
    
    var jumpImage = 1;
    var jumpWorker = 0;
    var jumpSound = new Audio("jump.mp3");
    var jumpMarginTop = 420;
    
    function jump(){

      jumpWorker = setInterval(() => {
      jumpImage = jumpImage + 1;
      if (jumpImage < 8) {
      jumpMarginTop = jumpMarginTop - 40;
      document.getElementById("boy").style.marginTop = jumpMarginTop + "px";
      }
      if (jumpImage >= 8) {
      jumpMarginTop = jumpMarginTop + 40;
      document.getElementById("boy").style.marginTop = jumpMarginTop + "px";
      }
      if (jumpImage == 13) {
      jumpImage = 1;
      clearInterval(jumpWorker);
      jumpSound.pause();
      jumpWorker = 0;
      run();
      
      runSound.play();
      }
      document.getElementById("boy").src = "jump" + jumpImage + ".png";
      }, 100);
      }
      

    var score = 0;
    var scoreWorker = 0;
    
    function updateScore(){;
    
    scoreWorker = setInterval(()=>{
    if(score == 1550){
    
    alert("You Won!!! press OK to restart");
    window.location.reload();
    }
    score = score + 10;
    
    document.getElementById("score").innerHTML = score;
    },100);
    }
    
    var backgroundX = 0;
    var BackgroundWorker =0;
    
    function moveBackground(){
    BackgroundWorker = setInterval(()=>{
    backgroundX = backgroundX -10;
    document.getElementById("background").style.backgroundPositionX = backgroundX + "px";
    },50);
    }
    
    var deadImage = 1;
    var deadWorker = 0;
    var deadSound = new Audio("dead.mp3");
    
    function dead(){
    deadWorker = setInterval(()=>{
    
    deadImage = deadImage + 1;
    
    if(deadImage == 11){
    deadImage = 1;
    clearInterval(deadWorker);
    alert("Game over!!! press OK to retart");
    window.location.reload();
    }
    document.getElementById("boy").src = "dead" + deadImage + ".png";
    },100);
    }
    
    var flameMarginLeft = [1000,1270,2000,2400,2900];
    var flameWorker = 0;
    
    function flameCreateAndMove(x){
    
    var i = document.createElement("img");
    i.src = "flame.gif";
    i.style.height ="150px"
    i.style.marginTop ="444px"
    i.className = "flame";
    i.style.marginLeft = x + "px";
    document.getElementById("background").appendChild(i);
    
    flameWorker = setInterval(
      ()=>{
        
        if(flameWorker != 0){
          x = x - 10;
          i.style.marginLeft = x + "px";
        if(x == 110){
          if(jumpWorker ==0){
            clearInterval(runWorker);
            runSound.pause();
            
            clearInterval(scoreWorker);
            clearInterval(BackgroundWorker);
            clearInterval(flameWorker);
            flameWorker = 0;
            dead();
            deadSound.play();
            jumpWorker = 1;
          }
        }
    
      }
     },50);
    }
