
const validCodes=['GH100','GH101','GH102','GH103','GH104'];

const missions=[
'با دو نفر جدید آشنا شو و نامشان را یاد بگیر',
'۱۰ دقیقه به پذیرایی کمک کن',
'یک دانش‌آموز تنها را وارد جمع دوستانت کن',
'۵ بطری آب توزیع کن',
'در نظم صف کمک کن',
'یک مشکل کوچک مراسم را حل کن',
'سه نفر جدید را به هم معرفی کن',
'یک نفر را برای برنامه بعدی هیئت دعوت کن',
'در جمع‌آوری صندلی‌ها کمک کن',
'به یک خادم بدون درخواست کمک کن'
];

let selectedTask=null;

function shuffle(a){return [...a].sort(()=>Math.random()-0.5)}

function register(){
const fullname=document.getElementById('fullname').value.trim();
const grade=document.getElementById('grade').value.trim();
const code=document.getElementById('code').value.trim();

if(!fullname||!grade||!code){
alert('همه فیلدها را تکمیل کنید');
return;
}

if(!validCodes.includes(code)){
alert('کد شرکت‌کننده معتبر نیست');
return;
}

if(localStorage.getItem('op_ghadir')){
load();
return;
}

const data={
fullname,grade,code,
start:Date.now(),
tasks:shuffle(missions).slice(0,3).map((m,i)=>({
title:m,
status:'pending',
deadline:Date.now()+((i+1)*30*60*1000)
}))
};

localStorage.setItem('op_ghadir',JSON.stringify(data));
load();
}

function load(){
const data=JSON.parse(localStorage.getItem('op_ghadir'));
if(!data)return;

document.getElementById('registerCard').style.display='none';
document.getElementById('dashboard').style.display='block';

document.getElementById('userName').innerText=data.fullname;
document.getElementById('userInfo').innerText='پایه '+data.grade+' | '+data.code;

render();
setInterval(updateTimer,1000);
updateTimer();
}

function updateTimer(){
const data=JSON.parse(localStorage.getItem('op_ghadir'));
if(!data)return;

const end=data.start+(90*60*1000);
const diff=end-Date.now();

if(diff<=0){
document.getElementById('timer').innerText='پایان عملیات';
return;
}

const h=Math.floor(diff/3600000);
const m=Math.floor((diff%3600000)/60000);
const s=Math.floor((diff%60000)/1000);

document.getElementById('timer').innerText=`⏳ ${h}:${m}:${s}`;
}

function render(){
const data=JSON.parse(localStorage.getItem('op_ghadir'));
const box=document.getElementById('tasks');
box.innerHTML='';

let done=0;

data.tasks.forEach((t,i)=>{

if(Date.now()>t.deadline && t.status==='pending')
t.status='expired';

if(t.status==='done') done++;

const card=document.createElement('div');
card.className='glass task '+t.status;

let status='🟨 در حال انجام';
if(t.status==='done') status='🟩 تأیید شده';
if(t.status==='expired') status='⬛ منقضی شده';

card.innerHTML=`
<div class='badge'>${status}</div>
<h3>${t.title}</h3>
<p>مهلت: ${new Date(t.deadline).toLocaleTimeString('fa-IR')}</p>
${t.status==='pending'
? `<button onclick='openModal(${i})'>ثبت انجام مأموریت</button>`
: ''}
`;

box.appendChild(card);
});

document.getElementById('doneCount').innerText=done;
localStorage.setItem('op_ghadir',JSON.stringify(data));
}

function openModal(i){
selectedTask=i;
document.getElementById('modal').style.display='block';
}

function closeModal(){
document.getElementById('modal').style.display='none';
}

document.getElementById('confirmBtn').onclick=function(){
const data=JSON.parse(localStorage.getItem('op_ghadir'));
data.tasks[selectedTask].status='done';
localStorage.setItem('op_ghadir',JSON.stringify(data));
closeModal();
render();
}

load();
