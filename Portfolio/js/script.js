var PHOTO="assets/photo.jpg"; // path to your profile photo; replace assets/photo.jpg to change it
if(PHOTO){var a=document.getElementById("avatar");a.textContent="";var i=new Image();i.src=PHOTO;i.alt="Shivom Singha Roy";a.appendChild(i);}
var els=document.querySelectorAll(".rv");
if("IntersectionObserver" in window){var o=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add("on");o.unobserve(x.target)}})},{threshold:.1});els.forEach(function(e){o.observe(e)})}else{els.forEach(function(e){e.classList.add("on")})}
var road=document.getElementById("road"),rf=document.getElementById("rf");
function prog(){if(!road)return;var r=road.getBoundingClientRect(),p=(innerHeight*.65-r.top)/r.height;p=Math.max(0,Math.min(1,p));rf.style.height=(p*100)+"%";}
addEventListener("scroll",prog,{passive:true});addEventListener("resize",prog);prog();
var nl=document.querySelectorAll(".nav ul a"),ns=["about","skills","work","vision"].map(function(i){return document.getElementById(i)});
function spy(){var y=scrollY+150,c=-1;ns.forEach(function(e,i){if(e&&e.offsetTop<=y)c=i});nl.forEach(function(a,i){a.classList.toggle("on",i===c)})}
addEventListener("scroll",spy,{passive:true});spy();
var nv=document.querySelector(".nav"),mb=document.querySelector(".mb");
mb.addEventListener("click",function(){var o=nv.classList.toggle("open");mb.setAttribute("aria-expanded",o)});
document.querySelectorAll(".nav ul a").forEach(function(a){a.addEventListener("click",function(){nv.classList.remove("open");mb.setAttribute("aria-expanded","false")})});
document.addEventListener("click",function(e){if(!nv.contains(e.target)){nv.classList.remove("open");mb.setAttribute("aria-expanded","false")}});
