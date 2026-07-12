/*=============================================
            LOADER
=============================================*/

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    if(loader){
        loader.classList.add("hide");
    }

});

/*=============================================
            AOS
=============================================*/

AOS.init({

    duration:1000,
    once:true,
    offset:120

});

/*=============================================
            MOBILE MENU
=============================================*/

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

if(menuBtn){

    menuBtn.onclick = () =>{

        nav.classList.toggle("active");

        menuBtn.innerHTML = nav.classList.contains("active")
            ? '<i class="fas fa-times"></i>'
            : '<i class="fas fa-bars"></i>';

    }

}

document.querySelectorAll("nav a").forEach(link=>{

    link.onclick=()=>{

        nav.classList.remove("active");

        if(menuBtn){

            menuBtn.innerHTML='<i class="fas fa-bars"></i>';

        }

    }

});

/*=============================================
            STICKY NAVBAR
=============================================*/

window.addEventListener("scroll",()=>{

    const header=document.querySelector("header");

    if(window.scrollY>80){

        header.style.background="#0F172A";

        header.style.boxShadow="0 10px 25px rgba(0,0,0,.3)";

    }

    else{

        header.style.background="rgba(15,23,42,.85)";

        header.style.boxShadow="none";

    }

});

/*=============================================
        ACTIVE NAVIGATION
=============================================*/

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const top=section.offsetTop-150;

        const height=section.clientHeight;

        if(pageYOffset>=top){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});

/*=============================================
            TYPING EFFECT
=============================================*/

const typing=document.getElementById("typing");

if(typing){

new Typed("#typing",{

strings:[

"Full Stack Developer",

"AI / ML Enthusiast",

"MERN Stack Developer",

"Java Programmer",

"Software Engineer"

],

typeSpeed:70,

backSpeed:40,

backDelay:1500,

loop:true

});

}

/*=============================================
        SCROLL TO TOP
=============================================*/

const scrollBtn=document.createElement("div");

scrollBtn.className="scroll-top";

scrollBtn.innerHTML='<i class="fas fa-arrow-up"></i>';

document.body.appendChild(scrollBtn);

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){

        scrollBtn.classList.add("show");

    }

    else{

        scrollBtn.classList.remove("show");

    }

});

scrollBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

/*=============================================
            FADE ANIMATION
=============================================*/

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll(".fade").forEach(el=>{

observer.observe(el);

});

/*=============================================
        COUNTER ANIMATION
=============================================*/

const counters=document.querySelectorAll(".counter h2");

const speed=100;

counters.forEach(counter=>{

const update=()=>{

const target=+counter.getAttribute("data-target");

const count=+counter.innerText;

const inc=target/speed;

if(count<target){

counter.innerText=Math.ceil(count+inc);

setTimeout(update,20);

}

else{

counter.innerText=target;

}

}

update();

});

/*=============================================
        CONTACT FORM
=============================================*/

const form=document.querySelector("form");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

const inputs=form.querySelectorAll("input, textarea");

let valid=true;

inputs.forEach(input=>{

if(input.value.trim()===""){

input.style.border="1px solid red";

valid=false;

}

else{

input.style.border="1px solid #00E5FF";

}

});

if(valid){

alert("Message Sent Successfully!");

form.reset();

}

});

}

/*=============================================
        DARK MODE
=============================================*/

const theme=document.createElement("div");

theme.className="theme-btn";

theme.innerHTML='<i class="fas fa-moon"></i>';

document.body.appendChild(theme);

let dark=true;

theme.onclick=()=>{

dark=!dark;

if(!dark){

document.documentElement.style.setProperty("--dark","#ffffff");

document.documentElement.style.setProperty("--dark2","#f5f5f5");

document.documentElement.style.setProperty("--white","#111");

document.documentElement.style.setProperty("--text","#555");

theme.innerHTML='<i class="fas fa-sun"></i>';

}

else{

document.documentElement.style.setProperty("--dark","#0F172A");

document.documentElement.style.setProperty("--dark2","#1E293B");

document.documentElement.style.setProperty("--white","#ffffff");

document.documentElement.style.setProperty("--text","#CBD5E1");

theme.innerHTML='<i class="fas fa-moon"></i>';

}

};

/*=============================================
        PARALLAX HERO
=============================================*/

window.addEventListener("scroll",()=>{

const hero=document.querySelector(".hero-right");

if(hero){

hero.style.transform=`translateY(${window.scrollY*0.08}px)`;

}

});

/*=============================================
        SMOOTH REVEAL
=============================================*/

const reveal=document.querySelectorAll(".project-card,.card,.certificate-card,.intern-card");

const revealObserver=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

});

reveal.forEach(card=>{

card.style.opacity="0";

card.style.transform="translateY(50px)";

card.style.transition="1s";

revealObserver.observe(card);

});

/*=============================================
        COPYRIGHT YEAR
=============================================*/

const year=document.querySelector(".year");

if(year){

year.innerHTML=new Date().getFullYear();

}

console.log("Portfolio Loaded Successfully 🚀");