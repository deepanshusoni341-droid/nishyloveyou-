function moveRandomEl(elm){
  const maxX=window.innerWidth-elm.offsetWidth;
  const maxY=window.innerHeight-elm.offsetHeight;
  elm.style.position="absolute";
  elm.style.left=Math.random()*maxX+"px";
  elm.style.top=Math.random()*maxY+"px";
}
let count=0;
const btn=document.querySelector("#move-random");
const yes=document.querySelector(".yes");
if(btn){
  btn.addEventListener("mouseenter",e=>{
    count++;
    moveRandomEl(e.target);
    if(yes){yes.style.transform=`scale(${1+count*0.2})`}
    if(count>5){e.target.style.display="none"}
  });
}
