let number = 0;
let stoptext = document.getElementById("stoptext");
let image1 = document.getElementById("image1");
let button1 = document.getElementById("button1");

let shakeAnimation;

let sound = new Audio("scary-sound.mp3");

button1.onclick = () => {
   document.documentElement.requestFullscreen();
}
document.addEventListener("fullscreenchange", (e) => {
   if (document.fullscreenElement) {
      button1.style.display = 'none';
   }
   else if (!document.fullscreenElement) {
      button1.style.display = 'block';
   }
});

image1.onclick = () => {
   number += 1;

   console.clear();
   console.log(number);

   if (number == 1) {
      stoptext.textContent = "Don't click on my icon!";
   }
   else if (number == 5) {
      stoptext.textContent = "Just stop!";
   }
   else if (number == 10) {
      stoptext.textContent = "Something BAD will happen!";
      stoptext.style.color = '#ffff00';
   }
   else if (number == 20) {
      stoptext.textContent = "What do YOU want?";
   }
   else if (number == 30) {
      stoptext.textContent = "YOU need to stop or ...!";
   }
   else if (number == 40) {
      stoptext.textContent = "You are making me ANGRY!";
      stoptext.style.color = '#ffaa00';
   }
   else if (number == 50) {
      stoptext.textContent = "WHO are you!";
      document.documentElement.style.backgroundColor = '#000000';
      document.getElementById("text2").style.display = 'none';
      document.getElementById("upper-part").style.backgroundColor = '#111111';  
      button1.style.backgroundColor = '#111111';
      button1.style.border = '2px solid #000000';
      button1.style.color = '#000000';
      image1.style.filter = 'brightness(25%)';
   }
   else if (number == 60) {
      stoptext.textContent = "You can't continue!";
   }
   else if (number == 70) {
      stoptext.textContent = "I'm so mad!";
      stoptext.style.color = '#ff0000';
   }
   else if (number == 80) {
      stoptext.textContent = "Do not click my ICON!";
      shakeAnimation = stoptext.animate(
         [ 
         { translate: "0 0" },
         { translate: "-5px -5px" },
         { translate: "5px 5px" },
         { translate: "-5px -5px" },
         { translate: "5px 5px" },
         { translate: "0 0" }
         ],
         {
         duration: 200,
         iterations: Infinity
         }
      );
   }
   else if (number == 90) {
      sound.load();
      stoptext.textContent = "WAIT ddo noot cliiik it pleease!";
            shakeAnimation = stoptext.animate(
         [ 
         { translate: "0 0" },
         { translate: "-5px -5px" },
         { translate: "5px 5px" },
         { translate: "-5px -5px" },
         { translate: "5px 5px" },
         { translate: "0 0" }
         ],
         {
         duration: 150,
         iterations: Infinity
         }
      );
   }
   else if (number == 100) {
      stoptext.textContent = "";
      setTimeout(() => {
         sound.volume = 0.5;
         sound.play();
      },1000);
      setTimeout(() => {
         location.reload();
      },5000);
   }
}