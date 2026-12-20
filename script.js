/* Artur Fidanyan */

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

function wait1() {
   image1.style.pointerEvents = 'none';
   setTimeout(() => {
      image1.style.pointerEvents = 'all';
   },500);
}

image1.onclick = () => {
   number += 1;

   console.clear();
   console.log(number);

   if (number == 1) {
      stoptext.textContent = "Don't click on my icon!";

      wait1();
   }
   else if (number == 2) {
      stoptext.textContent = "I'm warning YOU!";

      wait1();
   }
   else if (number == 3) {
      stoptext.textContent = "Your decision is WRONG!";

      wait1();
   }
   else if (number == 4) {
      stoptext.textContent = "NO!";

      wait1();
   }
   else if (number == 5) {
      stoptext.textContent = "Just stop!";

      wait1();
   }
   else if (number == 6) {
      stoptext.textContent = "Something BAD will happen!";

      wait1();
   }
   else if (number == 7) {
      stoptext.textContent = "I'm speaking really seriously!";

      wait1();
   }
   else if (number == 8) {
      stoptext.textContent = "Nothing interesthing in the end!";

      wait1();
   }
   else if (number == 9) {
      stoptext.textContent = "HMM!";

      wait1();
   }
   else if (number == 10) {
      stoptext.textContent = "What do YOU want?";
      stoptext.style.color = '#ffff00';

      wait1();
   }
   else if (number == 11) {
      stoptext.textContent = "Are YOU unstoppable!";

      wait1();
   }
   else if (number == 12) {
      stoptext.textContent = "Incorect!";

      wait1();
   }
   else if (number == 13) {
      stoptext.textContent = "Making level in web dashers!";

      wait1();
   }
   else if (number == 14) {
      stoptext.textContent = "GO to my channel!";

      wait1();
   }
   else if (number == 15) {
      stoptext.textContent = "YOU need to stop or ...!";

      wait1();
   }
   else if (number == 16) {
      stoptext.textContent = "... or will be something BAD!";

      wait1();
   }
   else if (number == 17) {
      stoptext.textContent = "Get out!";

      wait1();
   }
   else if (number == 18) {
      stoptext.textContent = "I don't know what I can do!";

      wait1();
   }
   else if (number == 19) {
      stoptext.textContent = "Leave!";

      wait1();
   }
   else if (number == 20) {
      stoptext.textContent = "You are making me ANGRY!";
      stoptext.style.color = '#ffaa00';

      wait1();
   }
   else if (number == 21) {
      stoptext.textContent = "I don't want to repeat this!";

      wait1();
   }
   else if (number == 22) {
      stoptext.textContent = "You need to LEAVE from here!";

      wait1();
   }
   else if (number == 23) {
      stoptext.textContent = "My icon is not bad!";

      wait1();
   }
   else if (number == 24) {
      if (Math.ceil(Math.random() * 100) < 11) {
         stoptext.textContent = "This message is rare (10%)!";
      }
      else {
         stoptext.textContent = "This message is not rare (90%)!";
      }
      
      wait1();
   }
   else if (number == 25) {
      stoptext.textContent = "Will you stop right now!";

      document.documentElement.style.backgroundColor = '#000000';
      document.getElementById("text2").style.display = 'none';
      document.getElementById("upper-part").style.backgroundColor = '#111111';  
      button1.style.backgroundColor = '#111111';
      button1.style.border = '2px solid #000000';
      button1.style.color = '#000000';
      image1.style.filter = 'brightness(25%)';

      wait1();
   }
   else if (number == 26) {
      stoptext.textContent = "Okay, YOU don't want to stop or leave!";
      document.getElementById("button2").style.display = 'none';
      
      wait1();
   }
   else if (number == 27) {
      stoptext.textContent = "But you NEED TO!";
      
      wait1();
   }
   else if (number == 28) {
      stoptext.textContent = "STOP or LEAVE please!";
      
      wait1();
   }
   else if (number == 29) {
      stoptext.textContent = "How can I stop YOU!";
      
      wait1();
   }
   else if (number == 30) {
      stoptext.textContent = "You can't continue!";
      stoptext.style.color = '#ff0000';

      wait1();
   }
   else if (number == 31) {
      stoptext.textContent = "I don't know what to say!";
      
      wait1();
   }
   else if (number == 32) {
      stoptext.textContent = "I cant let you to continue!";
      
      wait1();
   }
   else if (number == 33) {
      stoptext.textContent = "JUST STOP or leave!";
      
      wait1();
   }
   else if (number == 34) {
      stoptext.textContent = "Something I can't say!";
      
      wait1();
   }
   else if (number == 35) {
      stoptext.textContent = "I'm so mad!";

      wait1();
   }
   else if (number == 36) {
      stoptext.textContent = "AAA!";
      
      wait1();
   }
   else if (number == 37) {
      stoptext.textContent = "WHY!";
      
      wait1();
   }
   else if (number == 38) {
      stoptext.textContent = "You will regret this!";
      
      wait1();
   }
   else if (number == 39) {
      stoptext.textContent = "Seriously STOP!";
      
      wait1();
   }
   else if (number == 40) {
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

      wait1();
   }
   else if (number == 41) {
      stoptext.textContent = "My icon is NOT a button!";
      shakeAnimation.cancel();
      
      wait1();
   }
   else if (number == 42) {
      stoptext.textContent = "I forgot my words ...!";
      
      wait1();
   }
   else if (number == 43) {
      stoptext.textContent = "BECAUSE you can't stop!";
      
      wait1();
   }
   else if (number == 44) {
      stoptext.textContent = "My icon is NOT a toy!";
      
      wait1();
   }
   else if (number == 45) {
      stoptext.textContent = "My icon is ... good icon!";
      
      wait1();
   }
   else if (number == 46) {
      stoptext.textContent = "So STOP clicking on my icon!";
      
      wait1();
   }
   else if (number == 47) {
      stoptext.textContent = "NOOO!";
      
      wait1();
   }
   else if (number == 48) {
      stoptext.textContent = "JUST STOP or LEAVE!";
      
      wait1();
   }
   else if (number == 49) {
      sound.load();
      stoptext.textContent = "WAIT ddo nnot cllik it pllease!";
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
         duration: 100,
         iterations: Infinity
         }
      );
      
      wait1();
   }
   else if (number == 50) {
      stoptext.textContent = "";
      shakeAnimation.cancel();
      image1.style.pointerEvents = 'none';

      setTimeout(() => {
         sound.volume = 0.5;
         sound.play();
      },1000);
      setTimeout(() => {
         stoptext.textContent = "I warned YOU";
      },2000);
      setTimeout(() => {
         stoptext.style.color = '#000000';
         stoptext.textContent = "Made by Artur Fidanyan:).\n© 2026 Artur Fidanyan. All rights reserved. Do not copy this website.";

         document.documentElement.style.backgroundColor = '#ffffff';
         document.getElementById("text2").style.display = 'block';
         document.getElementById("upper-part").style.backgroundColor = '#aaaaaa';  
         button1.style.backgroundColor = '';
         button1.style.border = '';
         button1.style.color = '';
         image1.style.filter = 'brightness(100%)';
         document.getElementById("button2").style.display = 'block';
      },5000);
      setTimeout(() => {
         stoptext.textContent = "";
      },15000);
   }
}

document.addEventListener("contextmenu", (e) => {
   e.preventDefault();
});