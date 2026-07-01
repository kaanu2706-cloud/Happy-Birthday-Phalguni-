// ----------------------------
// LOADING SCREEN
// ----------------------------

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loader").style.display = "none";

    }, 3000);

});

// ----------------------------
// RUNNING BUTTON 😂
// ----------------------------

const wrongBtn = document.getElementById("wrongBtn");

wrongBtn.addEventListener("mouseover", () => {

    wrongBtn.style.position = "absolute";

    wrongBtn.style.left = Math.random() * 80 + "%";

    wrongBtn.style.top = Math.random() * 80 + "%";

});

// ----------------------------
// RIGHT BUTTON ❤️
// ----------------------------

document.getElementById("rightBtn").addEventListener("click", () => {

    document.getElementById("hero").scrollIntoView({
        behavior: "smooth"
    });

});

// ----------------------------
// TYPING EFFECT
// ----------------------------

const letter = `Hey Love ❤️

Today is the most precious day for us because it is your birthday!!!!

HAPPY BIRTHDAY MY CUTIE!! 🥹❤️

Sorry for the late wish...

I actually made this website just for you because you deserve something special.

And...

I'm really sorry for our fight. 🥺

I hope this little surprise makes you smile.

I wish all your dreams come true.

Thank you for being such a beautiful part of my life.

I love you so much.

Mwaahhhhhhh!!!!!!!! ❤️

— Kaanu ❤️`;

let index = 0;

function typeLetter() {

    if(index < letter.length){

        if(letter.charAt(index) === "\n"){

            document.getElementById("typingText").innerHTML += "<br>";

        }else{

            document.getElementById("typingText").innerHTML += letter.charAt(index);

        }

        index++;

        setTimeout(typeLetter,35);

    }

}

setTimeout(typeLetter,3500);

// ----------------------------
// FLOATING HEARTS
// ----------------------------

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";

    heart.style.left = Math.random()*100 + "vw";

    heart.style.fontSize = (20 + Math.random()*20) + "px";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },8000);

}

setInterval(createHeart,500);

// ----------------------------
// GIFT SURPRISE
// ----------------------------

document.getElementById("giftBox").addEventListener("click",()=>{

    document.getElementById("giftBox").innerHTML="💖";

    document.getElementById("finalMessage").innerHTML=`

🎉 HAPPY BIRTHDAY PHALGUNI ❤️

No matter how much we fight...

You'll always be my favorite person.

Thank you for being YOU.

I Love You Forever ❤️

— Kaanu ❤️

`;

});
// Create Stars

const stars=document.getElementById("stars");

if(stars){

for(let i=0;i<200;i++){

const star=document.createElement("div");

star.classList.add("star");

star.style.left=Math.random()*100+"%";

star.style.top=Math.random()*100+"%";

star.style.animationDelay=Math.random()*3+"s";

stars.appendChild(star);

}

}