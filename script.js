// DARK MODE

const toggle = document.getElementById("modeToggle");

toggle.onclick = () => {
document.body.classList.toggle("light");
};


// TYPING ANIMATION

const text = [
"Web Developer",
"CSE Student",
"Tech Enthusiast"
];

let i = 0;
let j = 0;
let current = "";
let isDeleting = false;

function type(){

current = text[i];

if(isDeleting){
j--;
}else{
j++;
}

document.querySelector(".typing").textContent =
current.substring(0,j);

if(!isDeleting && j === current.length){
isDeleting = true;
setTimeout(type,1000);
return;
}

if(isDeleting && j === 0){
isDeleting = false;
i++;
if(i === text.length){
i = 0;
}
}

setTimeout(type,100);
}

type();


// CONTACT FORM

document
.getElementById("contactForm")
.addEventListener("submit",function(e){

e.preventDefault();

document.getElementById("msg")
.innerText = "Message sent successfully!";
});