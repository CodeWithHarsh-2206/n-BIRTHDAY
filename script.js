// =============================
// PIN SETTINGS
// =============================

const correctPin = "2208";

let enteredPin = "";

const lockScreen = document.getElementById("lockScreen");

const dots = document.querySelectorAll("#pinDots span");

const dialButtons = document.querySelectorAll(".dial button");

const okBtn = document.getElementById("okBtn");

const clearBtn = document.getElementById("clearBtn");

// =============================
// UPDATE DOTS
// =============================

function updateDots(){

    dots.forEach((dot,index)=>{

        if(index < enteredPin.length){

            dot.classList.add("active");

        }else{

            dot.classList.remove("active");

        }

    });

}

// =============================
// DIAL BUTTONS
// =============================

dialButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        const value = button.innerText;

        if(value==="🔓" || value==="⌫") return;

        if(enteredPin.length>=4) return;

        enteredPin += value;

        updateDots();

    });

});

// =============================
// CLEAR
// =============================

clearBtn.onclick=()=>{

    enteredPin=enteredPin.slice(0,-1);

    updateDots();

};

// =============================
// OPEN LOCK
// =============================

okBtn.onclick=()=>{

    if(enteredPin===correctPin){

        lockScreen.style.opacity="0";

        lockScreen.style.pointerEvents="none";

        setTimeout(()=>{

            lockScreen.remove();

        },700);

    }

    else{

        enteredPin="";

        updateDots();

        lockScreen.animate([

            {transform:"translateX(-10px)"},
            {transform:"translateX(10px)"},
            {transform:"translateX(-10px)"},
            {transform:"translateX(10px)"},
            {transform:"translateX(0)"}

        ],{

            duration:400

        });

    }

};

// =============================
// NEXT PAGE
// =============================

const pages=document.querySelectorAll(".page");

const nextButtons=document.querySelectorAll(".nextBtn");

nextButtons.forEach((btn,index)=>{

    btn.addEventListener("click",()=>{

        if(index+1<pages.length){

            pages[index+1].scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

// =====================================
// HEART PHOTO ANIMATION
// =====================================

const heartContainer = document.getElementById("heartContainer");

let heartStarted = false;

function startHeartAnimation() {

    if (heartStarted) return;

    heartStarted = true;

    setTimeout(() => {

        heartContainer.classList.add("makeHeart");

    }, 500);

}

// =====================================
// SCROLL DETECTION
// =====================================

window.addEventListener("scroll", () => {

    const heartSection = document.querySelector("#page2");

    if (!heartSection) return;

    const rect = heartSection.getBoundingClientRect();

    if (rect.top < window.innerHeight - 150) {

        startHeartAnimation();

    }

});

// =====================================
// FLOATING HEARTS
// =====================================

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "floatingHeart";

    heart.innerHTML = "❤";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.animationDuration =
        (5 + Math.random() * 4) + "s";

    heart.style.fontSize =
        (20 + Math.random() * 25) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 9000);

}

setInterval(createHeart, 500);

// =====================================
// TYPING EFFECT
// =====================================

const typingElement =
document.getElementById("typingText");

if (typingElement) {

    const fullText =
    typingElement.innerText;

    typingElement.innerText = "";

    let i = 0;

    function typing() {

        if (i < fullText.length) {

            typingElement.innerHTML += fullText.charAt(i);

            i++;

            setTimeout(typing, 35);

        }

    }

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                typing();

                observer.disconnect();

            }

        });

    });

    observer.observe(typingElement);

}

// =====================================
// PHOTO POP EFFECT
// =====================================

const galleryImages =
document.querySelectorAll(".galleryTrack img");

galleryImages.forEach((img) => {

    img.addEventListener("mouseenter", () => {

        img.style.transform =
            "scale(1.08) rotate(-3deg)";

    });

    img.addEventListener("mouseleave", () => {

        img.style.transform =
            "scale(1) rotate(0deg)";

    });

});

// =====================================
// GLOW EFFECT
// =====================================

setInterval(() => {

    galleryImages.forEach((img) => {

        img.style.boxShadow =
            `0 0 ${
                15 + Math.random() * 25
            }px hotpink`;

    });

}, 1000);

// ======================================
// PROPOSAL SECTION
// ======================================

const teddy = document.getElementById("teddyFace");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const moodText = document.getElementById("moodText");
const result = document.getElementById("proposalResult");

let angryLevel = 0;

// ======================================
// YES BUTTON
// ======================================

yesBtn.addEventListener("click", () => {

    teddy.innerHTML = "🥰";

    teddy.classList.remove("angry");
    teddy.classList.add("happy");

    moodText.innerHTML =
        "Yayyyyy ❤️ Thank You My Love ❤️";

    result.innerHTML =
        "💍 Forever Together 💍";

    launchConfetti();

    createFireworks();

    for(let i=0;i<50;i++){

        setTimeout(createHeart,i*120);

    }

});

// ======================================
// NO BUTTON
// ======================================

noBtn.addEventListener("mouseover", moveButton);
noBtn.addEventListener("click", moveButton);

function moveButton(){

    angryLevel++;

    const x=Math.random()*250-125;
    const y=Math.random()*180-90;

    noBtn.style.transform=
        `translate(${x}px,${y}px)`;

    switch(angryLevel){

        case 1:

            teddy.innerHTML="🙂";
            moodText.innerHTML="Think Again ❤️";
            break;

        case 2:

            teddy.innerHTML="😕";
            moodText.innerHTML="Please...";
            break;

        case 3:

            teddy.innerHTML="😠";
            moodText.innerHTML="Don't Press No 😤";
            teddy.classList.add("angry");
            break;

        case 4:

            teddy.innerHTML="😡";
            moodText.innerHTML="I'm Angry 😡";
            break;

        case 5:

            teddy.innerHTML="😭";
            moodText.innerHTML="Please Say Yes 🥺";
            break;

        default:

            teddy.innerHTML="🥺";
            moodText.innerHTML="Only YES Allowed ❤️";

            noBtn.style.display="none";

            yesBtn.style.transform="scale(1.4)";
            yesBtn.style.boxShadow=
            "0 0 35px hotpink";

    }

}

// ======================================
// CONFETTI
// ======================================

function launchConfetti(){

    for(let i=0;i<120;i++){

        const conf=document.createElement("div");

        conf.style.position="fixed";

        conf.style.left=Math.random()*100+"vw";

        conf.style.top="-20px";

        conf.style.width="10px";

        conf.style.height="18px";

        conf.style.background=
            `hsl(${Math.random()*360},100%,60%)`;

        conf.style.zIndex="99999";

        conf.style.transform=
            `rotate(${Math.random()*360}deg)`;

        document.body.appendChild(conf);

        conf.animate([

            {
                transform:"translateY(0)"
            },

            {
                transform:
                `translateY(${window.innerHeight+50}px)
                rotate(720deg)`
            }

        ],{

            duration:
            2500+Math.random()*2000,

            easing:"linear"

        });

        setTimeout(()=>{

            conf.remove();

        },4500);

    }

}

// ======================================
// FIREWORKS
// ======================================

function createFireworks(){

    for(let i=0;i<25;i++){

        const fire=document.createElement("div");

        fire.className="firework";

        fire.style.left=
            Math.random()*100+"vw";

        fire.style.top=
            Math.random()*60+"vh";

        fire.style.background=
            `hsl(${Math.random()*360},100%,60%)`;

        document.body.appendChild(fire);

        setTimeout(()=>{

            fire.remove();

        },1000);

    }

}

// ======================================
// AUTO HEARTS AFTER YES
// ======================================

setInterval(()=>{

    if(result.innerHTML!==""){

        createHeart();

    }

},300);

// ======================================
// FINAL TEXT
// ======================================

setTimeout(()=>{

    if(result.innerHTML!==""){

        result.innerHTML=`

        ❤️ FOREVER TOGETHER ❤️
        <br><br>
        I LOVE YOU SO MUCH 💕

        `;

    }

},8000);

// ======================================
// LOADING SCREEN
// ======================================

window.addEventListener("load", () => {

    const loader = document.createElement("div");

    loader.id = "loader";

    loader.innerHTML = `
        <h1>❤️ Loading Surprise ❤️</h1>
    `;

    loader.style.cssText = `
        position:fixed;
        inset:0;
        background:#090214;
        display:flex;
        justify-content:center;
        align-items:center;
        color:white;
        font-size:40px;
        z-index:999999;
        transition:1s;
    `;

    document.body.appendChild(loader);

    setTimeout(() => {

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.remove();

        },1000);

    },2500);

});


// ======================================
// BACKGROUND MUSIC
// ======================================

const music = new Audio("music.mp3");

music.loop = true;

music.volume = 0.4;

document.body.addEventListener("click",()=>{

    music.play();

},{once:true});


// ======================================
// SPARKLES
// ======================================

function sparkle(){

    const s=document.createElement("div");

    s.innerHTML="✨";

    s.style.position="fixed";

    s.style.left=Math.random()*100+"vw";

    s.style.top=Math.random()*100+"vh";

    s.style.fontSize=(10+Math.random()*20)+"px";

    s.style.pointerEvents="none";

    s.style.zIndex="999";

    document.body.appendChild(s);

    s.animate([

        {opacity:0,transform:"scale(.3)"},

        {opacity:1,transform:"scale(1.5)"},

        {opacity:0,transform:"scale(.2)"}

    ],{

        duration:1800

    });

    setTimeout(()=>{

        s.remove();

    },1800);

}

setInterval(sparkle,250);


// ======================================
// Hearts
// ======================================

function floatingBigHeart(){

    const heart=document.createElement("div");

    heart.innerHTML="❤️";

    heart.style.position="fixed";

    heart.style.left=Math.random()*100+"vw";

    heart.style.bottom="-80px";

    heart.style.fontSize=(35+Math.random()*30)+"px";

    heart.style.pointerEvents="none";

    heart.style.zIndex="999";

    document.body.appendChild(heart);

    heart.animate([

        {
            transform:"translateY(0) scale(.8)",
            opacity:1
        },

        {
            transform:"translateY(-120vh) scale(1.5)",
            opacity:0
        }

    ],{

        duration:7000,
        easing:"linear"

    });

    setTimeout(()=>{

        heart.remove();

    },7000);

}

setInterval(floatingBigHeart,900);


// ======================================
// IPHONE UNLOCK EFFECT
// ======================================

function unlockAnimation(){

    document.body.animate([

        {

            transform:"scale(.9)"

        },

        {

            transform:"scale(1)"

        }

    ],{

        duration:500

    });

}

okBtn.addEventListener("click",()=>{

    if(enteredPin===correctPin){

        unlockAnimation();

    }

});


// ======================================
// PAGE TRANSITION
// ======================================

pages.forEach(page=>{

    page.style.opacity="0";

    page.style.transform="translateY(80px)";

});

const revealObserver=new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.transition=".8s";

            entry.target.style.opacity="1";

            entry.target.style.transform="translateY(0)";

        }

    });

});

pages.forEach(page=>{

    revealObserver.observe(page);

});

// ======================================
// GRAND FINALE
// ======================================

function grandFinale() {

    document.body.style.overflow = "hidden";

    const finale = document.createElement("div");

    finale.id = "grandFinale";

    finale.style.cssText = `
        position:fixed;
        inset:0;
        background:linear-gradient(135deg,#090214,#2c0d48,#090214);
        display:flex;
        flex-direction:column;
        justify-content:center;
        align-items:center;
        color:white;
        z-index:999999;
        text-align:center;
        animation:fadeIn 1s;
    `;

    finale.innerHTML = `
        <h1 style="font-size:70px;color:#ff4da6;">
            ❤️ Forever Together ❤️
        </h1>

        <h2 style="margin-top:20px;font-size:35px;">
            Happy Birthday My Love 🎂
        </h2>

        <p style="
            max-width:700px;
            margin-top:30px;
            line-height:1.8;
            font-size:22px;
        ">
            Thank you for coming into my life.
            Every day with you is the best day of my life.
            I promise to love you forever.
            ❤️
        </p>

        <div style="
            margin-top:50px;
            font-size:120px;
            animation:heartbeat 1s infinite;
        ">
            💍
        </div>

        <h2 style="margin-top:40px;">
            Harsh ❤️ Riya
        </h2>
    `;

    document.body.appendChild(finale);

    roseRain();

}

// ======================================
// ROSE PETALS
// ======================================

function roseRain(){

    const interval = setInterval(()=>{

        const rose=document.createElement("div");

        rose.innerHTML="🌹";

        rose.style.position="fixed";

        rose.style.left=Math.random()*100+"vw";

        rose.style.top="-50px";

        rose.style.fontSize=
        (20+Math.random()*30)+"px";

        rose.style.pointerEvents="none";

        document.body.appendChild(rose);

        rose.animate([

            {

                transform:
                "translateY(0) rotate(0deg)"

            },

            {

                transform:
                `translateY(${window.innerHeight+100}px)
                rotate(${Math.random()*360}deg)`

            }

        ],{

            duration:7000,

            easing:"linear"

        });

        setTimeout(()=>{

            rose.remove();

        },7000);

    },250);

}

// ======================================
// HEARTBEAT
// ======================================

const style=document.createElement("style");

style.innerHTML=`

@keyframes heartbeat{

0%{

transform:scale(1);

}

25%{

transform:scale(1.2);

}

50%{

transform:scale(.95);

}

75%{

transform:scale(1.15);

}

100%{

transform:scale(1);

}

}

@keyframes fadeIn{

from{

opacity:0;

}

to{

opacity:1;

}

}

`;

document.head.appendChild(style);

// ======================================
// AFTER YES
// ======================================

yesBtn.addEventListener("click",()=>{

    setTimeout(()=>{

        grandFinale();

    },9000);

});
