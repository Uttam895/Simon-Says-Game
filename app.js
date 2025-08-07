let gameSeq=[];
let userSeq=[];
let h2=document.querySelector("h2");
let hS=0;

let started=false;
let level=0;
let colorBtn=["red","yellow","green","blue"];

document.addEventListener("keypress",function(){
if(started==false){
console.log("game Started");
started=true;
}
levelUp();

});

function gameFlash(btn){
btn.classList.add("flash");
setTimeout(function(){
btn.classList.remove("flash");
},300);
}
function userFlash(btn){
btn.classList.add("userFlash");
setTimeout(function(){
btn.classList.remove("userFlash");
},300);
}

function levelUp(){
userSeq=[];
level++;


h2.innerText=`level ${level}`;
let randInd=Math.floor(Math.random()*4);
let randColor=colorBtn[randInd];
let colorFlash=document.querySelector(`.${randColor}`);

// console.log(randInd);
// console.log(randColor);
// console.log(colorFlash);
gameFlash(colorFlash);
gameSeq.push(randColor);
console.log(gameSeq);

}
function checkAns(ind){
    if(userSeq[ind]==gameSeq[ind]){
        if(userSeq.length-1==gameSeq.length-1){
            setTimeout(levelUp,300);
        }
    }
    else{
        if(level>hS){
        hS=level;
        }
        h2.innerHTML=`Game Over! Your score was <b>${level} and HighScore:${hS}<br> Press any key to restart the game`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },300);
        reset();
    }

}

function btnPress(){
let btn=this;
console.log(this);
userFlash(btn);
userColor=btn.getAttribute("id");
console.log(userColor);
userSeq.push(userColor);
// console.log(userSeq);
checkAns(userSeq.length-1);

}
let allBtns=document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}
function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
  
}




