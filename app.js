
const missions=[
{t:"به سه نفر سلام کن",p:10},
{t:"به یک خادم کمک کن",p:20},
{t:"یک کار خوب مخفیانه انجام بده",p:50},
{t:"با یک نفر جدید آشنا شو",p:10},
{t:"برای یک نفر آب بیاور",p:20},
{t:"سه نفر را بخندان",p:20},
{t:"یک زباله از زمین بردار",p:10},
{t:"یک ویژگی امام علی(ع) را تعریف کن",p:20},
{t:"به یک نفر خوراکی تعارف کن",p:10},
{t:"برای ظهور دعا کن",p:10}
];

let score=Number(localStorage.getItem("score")||0);

function startGame(){
 const n=document.getElementById("name").value;
 localStorage.setItem("player",n);
 document.getElementById("welcome").innerText="سلام "+n;
 document.getElementById("game").style.display="block";
 update();
}

function generateTasks(){
 let copy=[...missions].sort(()=>Math.random()-0.5).slice(0,3);
 let html="";
 copy.forEach(m=>{
 html+=`<div class='task'>
 <label><input type='checkbox' onchange='addScore(${m.p},this)'>
 ${m.t} (${m.p} امتیاز)</label></div>`;
 });
 document.getElementById("tasks").innerHTML=html;
}

function addScore(p,el){
 if(el.checked){score+=p}else{score-=p}
 localStorage.setItem("score",score);
 update();
}

function update(){
 document.getElementById("score").innerText=score;
 document.getElementById("progress").value=score;
 let b="";
 if(score>=50)b="🏅 خدمتگزار";
 if(score>=150)b="🥇 یار غدیر";
 if(score>=250)b="👑 سفیر غدیر";
 document.getElementById("badge").innerText=b;
}
update();
