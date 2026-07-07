// Floating mouse effect

const card = document.querySelector(".error-card");

document.addEventListener("mousemove",(e)=>{

    let x = (window.innerWidth/2 - e.pageX)/40;
    let y = (window.innerHeight/2 - e.pageY)/40;

    card.style.transform =
    `rotateY(${x}deg) rotateX(${-y}deg)`;
});

document.addEventListener("mouseleave",()=>{

    card.style.transform =
    "rotateY(0deg) rotateX(0deg)";
});

// Go Back Button

document.querySelector(".btn")
.addEventListener("click",(e)=>{

    e.preventDefault();

    history.back();
});