function throttle(fn,delay){
let last=0;
return function(){
const now=Date.now();
if(now-last<delay)return;
last=now;
fn();
}
}

window.addEventListener("load",function(){
const loader=document.getElementById("loading-screen");
const fill=document.querySelector(".loading-fill");
let progress=0;
const interval=setInterval(function(){
progress+=10;
fill.style.width=progress+"%";
if(progress>=100){
clearInterval(interval);
loader.style.opacity="0";
setTimeout(()=>loader.style.display="none",800);
}
},100);
updateHUD();
});

window.addEventListener("resize",throttle(updateHUD,200));
window.addEventListener("scroll",throttle(handleScroll,100));

function updateHUD(){
const w=window.innerWidth;
const h=window.innerHeight;
document.getElementById("width").textContent=w;
document.getElementById("height").textContent=h;
let device="Desktop";
if(w<768)device="Mobile";
else if(w<1200)device="Tablet";
document.getElementById("device").textContent=device;
}

function handleScroll(){
const scrollTop=window.scrollY;
const docHeight=document.body.scrollHeight-window.innerHeight;
const percent=(scrollTop/docHeight)*100;
document.getElementById("progress-bar").style.width=percent+"%";

document.querySelectorAll(".locked").forEach(section=>{
const rect=section.getBoundingClientRect();
if(rect.top<window.innerHeight-120){
section.classList.remove("locked");
section.classList.add("unlocked");
}
});

const warning=document.getElementById("boss-warning");
warning.style.display = percent>=70 ? "block":"none";
}

document.getElementById("startBtn").addEventListener("click",()=>{
window.scrollTo({top:window.innerHeight,behavior:"smooth"});
});

let bossHP=100;
const bossBar=document.getElementById("bossHP");
const attackBtn=document.getElementById("attackBtn");

attackBtn.addEventListener("click",function(){
if(bossHP<=0)return;
bossHP-=10;
if(bossHP<0)bossHP=0;
bossBar.style.width=bossHP+"%";
document.querySelector(".boss-box").style.transform="scale(1.05)";
setTimeout(()=>document.querySelector(".boss-box").style.transform="scale(1)",150);
if(bossHP===0){
attackBtn.textContent="Victory!";
}
});