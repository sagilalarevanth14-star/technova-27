(function(){
var CATS=[
{id:"coding",n:"Coding",c:"#6c4cff",b:"Hackathons and contests for programmers of every level.",p:"Prize pool: ₹50,000",r:["Teams of up to 4","Bring your own laptop","No pre-built projects"]},
{id:"robotics",n:"Robotics",c:"#0097a7",b:"Race, fight and navigate with machines you built.",p:"Prize pool: ₹40,000",r:["Bot weight under 8 kg","Safety check before each round","Wireless bots must declare frequency"]},
{id:"literary",n:"Literary",c:"#d9480f",b:"Debates, poetry slams and quizzes for word lovers.",p:"Prize pool: ₹20,000",r:["Original work only","Time limits are strict","English and Hindi accepted"]},
{id:"cultural",n:"Cultural",c:"#e6007a",b:"Dance, music and drama on the main stage.",p:"Prize pool: ₹60,000",r:["Maximum 8 minutes per act","Tracks submitted a day before","No open flames"]},
{id:"gaming",n:"Gaming",c:"#2f9e44",b:"Esports brackets and casual tournaments.",p:"Prize pool: ₹30,000",r:["Bring your own peripherals","Squads of 4 for team games","Fair play monitored"]},
{id:"workshops",n:"Workshops",c:"#b7791f",b:"Hands-on sessions led by industry mentors.",p:"Free with registration",r:["Seats are limited","Bring a laptop where noted","Certificates for full attendance"]}];

/* Events spread over about 6 months (19 Dec 2026 to 10 Jun 2027): [name, category, date, time, venue] */
var EV=[
["Intro to Python Workshop","workshops","2026-12-19","11:00","Room 204"],
["Winter Open Mic","cultural","2026-12-22","17:00","Main Stage"],
["Git and Open Source Workshop","workshops","2027-01-03","11:00","Room 204"],
["Hack the Campus: Online Qualifier","coding","2027-01-09","10:00","Online"],
["Cultural Auditions","cultural","2027-01-12","16:00","Main Stage"],
["Bot Design Review","robotics","2027-01-16","15:00","Workshop Hall"],
["Quiz Qualifier","literary","2027-01-23","14:00","Seminar Hall"],
["Valorant Online Qualifiers","gaming","2027-01-24","12:00","Online"],
["Bug Bounty Sprint","coding","2027-01-30","10:00","Lab Block A"],
["Arduino Bootcamp","workshops","2027-02-01","10:00","Room 204"],
["Bot Safety Inspection","robotics","2027-02-06","11:00","Workshop Hall"],
["Hack the Campus","coding","2027-02-19","10:00","Lab Block A"],
["Intro to Machine Learning","workshops","2027-02-19","11:30","Room 204"],
["Line Follower Sprint","robotics","2027-02-19","13:00","Workshop Hall"],
["Parliament Debate","literary","2027-02-19","15:00","Seminar Hall"],
["Code Relay","coding","2027-02-20","11:00","Lab Block A"],
["Valorant Cup","gaming","2027-02-20","12:00","Esports Zone"],
["Slam Poetry Night","literary","2027-02-20","18:00","Open Amphitheatre"],
["Battle of Bands","cultural","2027-02-20","19:00","Main Stage"],
["Web3 Basics","workshops","2027-02-21","10:00","Room 204"],
["FIFA Knockout","gaming","2027-02-21","11:00","Esports Zone"],
["Bot Arena","robotics","2027-02-21","14:00","Arena Court"],
["Classical Dance Showcase","cultural","2027-02-21","17:00","Main Stage"],
["Resume and Interview Workshop","workshops","2027-03-06","10:00","Room 204"],
["Winners’ Gala","cultural","2027-03-13","18:00","Main Stage"],
["Inter-College Quiz League","literary","2027-03-27","14:00","Seminar Hall"],
["Spring Code Sprint","coding","2027-04-10","10:00","Lab Block A"],
["Robo Soccer Cup","robotics","2027-04-17","14:00","Arena Court"],
["Esports Spring League","gaming","2027-04-24","12:00","Esports Zone"],
["Cloud Basics Workshop","workshops","2027-05-08","10:00","Room 204"],
["Summer Poetry Evening","literary","2027-05-15","18:00","Open Amphitheatre"],
["Dance Fusion Night","cultural","2027-05-29","19:00","Main Stage"],
["Capstone Hackathon","coding","2027-06-05","10:00","Lab Block A"],
["Technova Gaming Finale","gaming","2027-06-10","12:00","Esports Zone"]];

/* About each event: [description, team size, duration] */
var INFO={
"Intro to Python Workshop":["Start from zero with variables, loops and functions, then finish a small project before you leave. No experience needed.","Individual","2 hours"],
"Winter Open Mic":["A relaxed stage for songs, poems, stand-up and short acts. Sign up at the door and get five minutes in the spotlight.","Solo or duo","3 hours"],
"Git and Open Source Workshop":["Learn Git and GitHub step by step, then send your first pull request to a real open-source project.","Individual","2 hours"],
"Hack the Campus: Online Qualifier":["A timed online round where teams solve coding problems. The top teams move on to the on-campus hackathon.","Teams of 2 to 4","3 hours"],
"Cultural Auditions":["Auditions for dance, music and drama acts. Selected acts get a slot on the main stage during the fest.","Solo or group","4 hours"],
"Bot Design Review":["Present your bot design to the judges and get feedback on weight, wiring and strategy before build day.","Teams of 2 to 4","2 hours"],
"Quiz Qualifier":["A written quiz on general knowledge, literature and current affairs. The top scorers qualify for the final rounds.","Teams of 2","1 hour"],
"Valorant Online Qualifiers":["Online bracket matches to pick the squads for the Valorant Cup. Match times are shared after registration.","Squads of 5","Match days"],
"Bug Bounty Sprint":["Find and fix bugs in a deliberately broken app. Points are awarded for each bug found and each fix that works.","Teams of up to 4","4 hours"],
"Arduino Bootcamp":["Wire up sensors and motors, write your first Arduino sketches and build a small working circuit to take home.","Pairs","3 hours"],
"Bot Safety Inspection":["Every bot is weighed and checked for safety before the arena rounds. Bring your bot, remote and tools.","Your robotics team","2 hours"],
"Hack the Campus":["The main hackathon. Build a working project around a theme revealed on the day and demo it to the judges.","Teams of up to 4","24 hours"],
"Intro to Machine Learning":["A hands-on session on training a simple model with real data and understanding how it makes predictions.","Individual","2 hours"],
"Line Follower Sprint":["Your autonomous bot follows a track as fast as it can. The fastest clean run wins.","Teams of 2 to 4","3 hours"],
"Parliament Debate":["A mock parliament with government and opposition benches. Speakers argue motions and answer points of information.","Teams of 3","3 hours"],
"Code Relay":["Teammates take turns solving linked problems, passing the code on to the next person each round.","Teams of 3","2 hours"],
"Valorant Cup":["The on-campus final of the Valorant tournament, played in front of a live audience.","Squads of 5","6 hours"],
"Slam Poetry Night":["Perform an original poem in three minutes or less. The audience and judges score each performance.","Solo","3 hours"],
"Battle of Bands":["Bands play a live set of up to 8 minutes each. Judges score stage presence, sound and originality.","Bands of 3 to 6","4 hours"],
"Web3 Basics":["A beginner session on blockchains, wallets and smart contracts, with a short practical exercise.","Individual","2 hours"],
"FIFA Knockout":["A one-on-one knockout bracket on consoles. Controllers are provided, or bring your own.","Solo","5 hours"],
"Bot Arena":["Combat and obstacle rounds for bots in the arena court. Bots must pass safety inspection first.","Teams of 2 to 4","4 hours"],
"Classical Dance Showcase":["Solo and group classical dance performances of up to 8 minutes, judged on technique and expression.","Solo or group","3 hours"],
"Resume and Interview Workshop":["Improve your resume and practise mock interviews with feedback from industry mentors.","Individual","3 hours"],
"Winners’ Gala":["An evening on the main stage to celebrate the fest winners, with performances and the prize presentation.","Open to all","3 hours"],
"Inter-College Quiz League":["Teams from different colleges compete across several quiz rounds on science, culture and current affairs.","Teams of 3","3 hours"],
"Spring Code Sprint":["A shorter coding contest with problems for beginners and experienced programmers, solved against the clock.","Individual or pairs","4 hours"],
"Robo Soccer Cup":["Remote-controlled bots play soccer in the arena court. Matches are short knockouts.","Teams of 2 to 4","5 hours"],
"Esports Spring League":["A multi-game league for campus squads, with matches and a points table, played in the Esports Zone.","Squads of 4","6 hours"],
"Cloud Basics Workshop":["Learn what the cloud is and deploy a small web app online during the session.","Individual","3 hours"],
"Summer Poetry Evening":["An open-air evening of poetry readings and original verse under the stars.","Solo","2 hours"],
"Dance Fusion Night":["Dancers mix styles on the main stage, from folk to hip hop, in acts of up to 8 minutes.","Solo or group","3 hours"],
"Capstone Hackathon":["A longer hackathon to build a bigger project. Past finalists and mentors will be on the judging panel.","Teams of up to 4","24 hours"],
"Technova Gaming Finale":["The final tournament of the year. Winners from the league and earlier events face off on the big screen.","Squads of 4","6 hours"]};

/* Speakers: [name, role, talk, about, session] */
var SPK=[
["Dr. D. Vasudevan","Keynote speaker · Computing and AI","“AI in everyday life”","Researcher and teacher who explains how machine learning shows up in phones, hospitals and classrooms. Expect live demos and plenty of questions.","Fri 19 Feb, 09:30 · Main Stage"],
["Mrs Revathi","Guest of honour · Literature and the arts","“The stage and the page”","Writer, debate coach and long-time mentor of student poets and performers. She will judge the Literary events and open Slam Poetry Night.","Sat 20 Feb, 17:30 · Open Amphitheatre"],
["Mr Ashwa Vardhan","Industry mentor · Robotics and gaming","“From garage bots to game engines”","Engineer who builds robots and game tools. He leads the Bot Arena briefing and a talk on turning a hobby project into a career.","Sun 21 Feb, 13:00 · Arena Court"]];

/* Pictures for each event type (inline SVG, coloured by the category colour) */
var ART={
coding:'<rect class="fg" x="60" y="20" width="200" height="112" rx="12"/><circle class="wh" cx="78" cy="34" r="5"/><circle class="wh" cx="94" cy="34" r="5"/><circle class="wh" cx="110" cy="34" r="5"/><rect class="wh" x="70" y="48" width="180" height="76" rx="6"/><rect class="fg" x="82" y="58" width="70" height="8" rx="4"/><rect class="fg" x="96" y="74" width="100" height="8" rx="4" opacity=".8"/><rect class="fg" x="96" y="90" width="56" height="8" rx="4" opacity=".8"/><rect class="fg" x="82" y="106" width="84" height="8" rx="4"/><text x="196" y="116">&lt;/&gt;</text>',
robotics:'<rect class="fg" x="105" y="42" width="110" height="82" rx="16"/><rect class="fg" x="92" y="68" width="13" height="30" rx="5"/><rect class="fg" x="215" y="68" width="13" height="30" rx="5"/><path class="ln" d="M160 42V24"/><circle class="fg" cx="160" cy="18" r="8"/><circle class="wh" cx="138" cy="78" r="13"/><circle class="wh" cx="182" cy="78" r="13"/><circle class="fg" cx="138" cy="78" r="5"/><circle class="fg" cx="182" cy="78" r="5"/><rect class="wh" x="135" y="102" width="50" height="9" rx="4"/><circle class="ln" cx="262" cy="108" r="14" stroke-dasharray="7 5"/><circle class="ln" cx="58" cy="40" r="10" stroke-dasharray="5 4"/>',
literary:'<path class="fg" d="M160 40C130 28 92 28 56 40V122C92 110 130 110 160 122Z"/><path class="fg" opacity=".85" d="M160 40C190 28 228 28 264 40V122C228 110 190 110 160 122Z"/><path class="wl" d="M76 58C100 52 126 53 144 60M76 74C100 68 126 69 144 76M76 90C100 84 126 85 144 92"/><path class="wl" d="M176 60C194 53 220 52 244 58M176 76C194 69 220 68 244 74M176 92C194 85 220 84 244 90"/><path class="ln" d="M160 40V122"/><path class="ln" d="M270 28l6 12 12 4-12 4-6 12-6-12-12-4 12-4z" stroke-width="3"/>',
cultural:'<path class="fg" d="M0 0H112C104 44 84 100 64 150H0Z"/><path class="fg" d="M320 0H208C216 44 236 100 256 150H320Z"/><path class="wh" opacity=".7" d="M160 0L116 150H204Z"/><rect class="fg" x="149" y="58" width="22" height="38" rx="11"/><path class="ln" d="M160 96V128M140 128H180" stroke-width="5"/><text x="228" y="62">♪</text><text x="76" y="132" style="fill:var(--surface)">♫</text>',
gaming:'<rect class="fg" x="70" y="50" width="180" height="78" rx="39"/><rect class="wh" x="107" y="86" width="26" height="9" rx="2"/><rect class="wh" x="115.5" y="77.5" width="9" height="26" rx="2"/><circle class="wh" cx="204" cy="74" r="7"/><circle class="wh" cx="224" cy="90" r="7"/><circle class="wh" cx="204" cy="106" r="7"/><circle class="wh" cx="184" cy="90" r="7"/><circle class="wh" cx="150" cy="106" r="8" opacity=".6"/><circle class="wh" cx="172" cy="106" r="8" opacity=".6"/><path class="ln" d="M110 50C110 34 130 30 160 30S210 34 210 50" stroke-width="4"/>',
workshops:'<rect class="fg" x="82" y="28" width="156" height="94" rx="9"/><rect class="wh" x="91" y="37" width="138" height="76" rx="4"/><rect class="fg" x="60" y="122" width="200" height="11" rx="5"/><circle class="fg" cx="160" cy="68" r="17"/><rect class="fg" x="152" y="87" width="16" height="9" rx="3"/><path class="ln" d="M118 56l10 6M202 56l-10 6M160 40V46M116 90l9-5M204 90l-9-5" stroke-width="4"/>'};
function art(id){return '<svg class="art" viewBox="0 0 320 150" role="img" aria-label="'+id+' illustration"><rect class="bg" width="320" height="150" rx="10"/>'+ART[id]+'</svg>'}

/* Team for each category: [coordinator, [members]]. Replace these sample names with your real ones. */
var TEAM={
coding:["Aarav Mehta",["Ishita Rao","Karan Patel","Neha Sharma","Rohan Iyer"]],
robotics:["Vikram Nair",["Ananya Das","Siddharth Menon","Pooja Reddy","Arjun Verma"]],
literary:["Meera Krishnan",["Rahul Bose","Sneha Kulkarni","Aditya Joshi","Divya Pillai"]],
cultural:["Tanvi Deshmukh",["Harsh Vora","Kavya Menon","Nikhil Sinha","Riya Kapoor"]],
gaming:["Yash Malhotra",["Simran Gill","Dev Chauhan","Aisha Khan","Manav Saxena"]],
workshops:["Priya Venkatesh",["Kabir Anand","Lakshmi Rao","Omkar Patil","Sana Sheikh"]]};
function ini(n){return n.split(" ").map(function(w){return w[0]}).join("").slice(0,2)}
function teamHtml(id){var t=TEAM[id];if(!t)return"";
  return '<div class="grid g3"><div class="card tcard coord"><div class="av">'+ini(t[0])+'</div><h3>'+t[0]+'</h3><p><span class="pill">Coordinator</span></p></div>'
   +t[1].map(function(m){return '<div class="card tcard"><div class="av">'+ini(m)+'</div><h3>'+m+'</h3><p>Team member</p></div>'}).join("")+'</div>'}
function $(i){return document.getElementById(i)}
function cat(id){return CATS.filter(function(x){return x.id===id})[0]}
var MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],DOW=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
function fmt(s){var d=new Date(s+"T00:00:00");return DOW[d.getDay()]+" "+d.getDate()+" "+MON[d.getMonth()]}
function dnum(s){return Math.round(new Date(s+"T00:00:00").getTime()/864e5)}
function stamp(e){return new Date(e[2]+"T"+e[3]+":00").getTime()}

function cardHtml(c){return '<a class="card cat" href="#'+c.id+'" style="--c:'+c.c+'">'+art(c.id)+'<h3>'+c.n+'</h3><p>'+c.b+'</p></a>'}
$("catgrid2").innerHTML=CATS.map(cardHtml).join("");

$("spk").innerHTML=SPK.map(function(s,i){
  var ini=s[0].replace(/^(Dr\.|Mrs|Mr|Ms)\s+/,"").replace(/\./g,"").split(" ").map(function(w){return w[0]}).join("");
  return '<div class="card" style="--c:'+CATS[i*2].c+'"><div class="av">'+ini+'</div><h3>'+s[0]+'</h3><p class="spk-role">'+s[1]+'</p><p class="spk-talk">'+s[2]+'</p><p>'+s[3]+'</p><p class="spk-when">'+s[4]+'</p></div>'}).join("");

/* stats on the home page */
var totalDays=dnum(EV.map(function(e){return e[2]}).sort().pop())-dnum(EV.map(function(e){return e[2]}).sort()[0])+1;
$("stats").innerHTML=[[CATS.length,"categories"],[EV.length,"events"],[Math.round(totalDays/30.4),"months of events"],["₹2,00,000+","in prizes"]].map(function(x){return '<div><b>'+x[0]+'</b><span>'+x[1]+'</span></div>'}).join("");

/* rows with a live timer for every event */
function rowHtml(e){var c=cat(e[1]);
  return '<div class="row" role="button" tabindex="0" data-ev="'+EV.indexOf(e)+'" aria-label="Details and registration for '+e[0]+'" style="--c:'+c.c+'"><div><b>'+e[0]+'</b><small>'+fmt(e[2])+', '+e[3]+' · '+e[4]+'</small></div><div class="side"><span class="tm" data-t="'+stamp(e)+'">--</span><span class="pill">'+c.n+'</span><span class="rg">Details ›</span></div></div>'}
function listHtml(list){
  var l=list.slice().sort(function(a,b){return stamp(a)-stamp(b)}),out="",prev=null;
  l.forEach(function(e){
    if(prev){var free=dnum(e[2])-dnum(prev[2])-1;if(free>=2)out+='<div class="gap">'+free+' days with no events</div>'}
    out+=rowHtml(e);prev=e});
  return out}
function tickAll(){var now=Date.now();
  document.querySelectorAll(".tm").forEach(function(el){
    var d=+el.dataset.t-now;
    if(d<=0){el.textContent="Started";el.classList.add("live");return}
    el.classList.remove("live");
    var s=Math.floor(d/1000),dd=Math.floor(s/86400),hh=String(Math.floor(s%86400/3600)).padStart(2,"0"),mm=String(Math.floor(s%3600/60)).padStart(2,"0"),ss=String(s%60).padStart(2,"0");
    el.textContent=(dd?dd+"d ":"")+hh+"h "+mm+"m "+ss+"s"})}

/* routing */
var VIEWS=["home","events","schedule","sponsors"];
function route(){
  var id=location.hash.slice(1)||"home",v=id;
  document.querySelectorAll(".view").forEach(function(x){x.classList.remove("show")});
  if(cat(id)){var c=cat(id);v="cat";
    $("v-cat").style.setProperty("--c",c.c);
    $("chead").innerHTML=art(c.id)+'<h1 style="font-size:clamp(2rem,7vw,3.6rem)">'+c.n+'</h1><p>'+c.b+'</p><p><b>'+c.p+'</b></p>';
    $("crules").innerHTML=c.r.map(function(r){return "<li>"+r+"</li>"}).join("");
    $("cteam").innerHTML=teamHtml(id);
    $("clist").innerHTML=listHtml(EV.filter(function(e){return e[1]===id}));
    tickAll();
  } else if(VIEWS.indexOf(id)<0){v="home";id="home"}
  $("v-"+v).classList.add("show");
  document.querySelectorAll("#nav a").forEach(function(a){var on=a.getAttribute("href")==="#"+(cat(id)?"events":id);a.classList.toggle("on",on)});
  window.scrollTo(0,0);
}
window.addEventListener("hashchange",route);route();

/* schedule filter */
var ALLD=EV.map(function(e){return e[2]}).sort(),FIRST=ALLD[0],LAST=ALLD[ALLD.length-1];
var MFULL=["January","February","March","April","May","June","July","August","September","October","November","December"];
var DATEF=[["all","All dates"]];
ALLD.forEach(function(d){var k="m:"+d.slice(0,7);if(!DATEF.some(function(x){return x[0]===k}))DATEF.push([k,MFULL[+d.slice(5,7)-1]+" "+d.slice(0,4)])});
DATEF.push(["fest","Fest days · 19 to 21 Feb"]);
var fd="all",fc="all";
function inDate(e,f){var d=e[2];if(f==="all")return true;if(f==="fest")return d>="2027-02-19"&&d<="2027-02-21";return d.slice(0,7)===f.slice(2)}
function fmtY(s){return fmt(s)+" "+s.slice(0,4)}
$("sintro").textContent="Events run for about 6 months, from "+fmtY(FIRST)+" to "+fmtY(LAST)+". Every event has its own countdown. Tap an event to see its details and register.";
function sched(){
  $("fday").innerHTML=DATEF.map(function(d){return '<button class="chip" data-d="'+d[0]+'" aria-pressed="'+(fd===d[0])+'">'+d[1]+'</button>'}).join("");
  $("fcat").innerHTML=[{id:"all",n:"All categories"}].concat(CATS).map(function(c){return '<button class="chip" data-c="'+c.id+'" aria-pressed="'+(fc===c.id)+'">'+c.n+'</button>'}).join("");
  var l=EV.filter(function(e){return inDate(e,fd)&&(fc==="all"||e[1]===fc)});
  $("slist").innerHTML=l.length?listHtml(l):'<p>No events match. Try another date range or category.</p>';
  tickAll();
}
$("v-schedule").addEventListener("click",function(e){var t=e.target;if(t.dataset.d!==undefined){fd=t.dataset.d;sched()}else if(t.dataset.c){fc=t.dataset.c;sched()}});
sched();
tickAll();setInterval(tickAll,1000);

/* events page: pick a future date */
var pd=$("pday"),pres=$("pres");
function p2(n){return String(n).padStart(2,"0")}
var t0=new Date(),todayS=t0.getFullYear()+"-"+p2(t0.getMonth()+1)+"-"+p2(t0.getDate());
pd.min=todayS;
function showDay(){
  var v=pd.value;
  if(!v){pres.innerHTML='<p class="sintro">Choose a date to see what is on that day. Events run from '+fmt(EV.map(function(e){return e[2]}).sort()[0])+' to '+fmtY(LAST)+'.</p>';return}
  if(v<todayS){pres.innerHTML='<p>Please choose today or a future date.</p>';return}
  var l=EV.filter(function(e){return e[2]===v});
  if(l.length){pres.innerHTML='<p class="sintro">'+l.length+(l.length>1?' events':' event')+' on '+fmt(v)+':</p>'+listHtml(l)}
  else{
    var nx=EV.filter(function(e){return e[2]>v}).sort(function(a,b){return stamp(a)-stamp(b)})[0];
    pres.innerHTML='<p>No events on '+fmt(v)+'.'+(nx?' The next events are on '+fmt(nx[2])+':':' All events have finished by this date.')+'</p>'+(nx?listHtml(EV.filter(function(e){return e[2]===nx[2]})):'')}
  tickAll();
}
pd.addEventListener("change",showDay);showDay();

/* event details */
var curEv=0;
function openEvent(i){
  var e=EV[i],c=cat(e[1]),f=INFO[e[0]]||["Details coming soon.","Open to all","To be announced"];curEv=i;
  $("edlg").style.setProperty("--c",c.c);
  $("ebody").innerHTML=art(c.id)+'<h2 style="font-size:1.4rem;margin-bottom:8px">'+e[0]+'</h2>'
   +'<p style="margin:0 0 12px"><span class="pill">'+c.n+'</span> <span class="tm" data-t="'+stamp(e)+'">--</span></p>'
   +'<p class="edesc">'+f[0]+'</p>'
   +'<div class="dgrid"><div><small>Date</small><b>'+fmtY(e[2])+'</b></div><div><small>Time</small><b>'+e[3]+'</b></div><div><small>Venue</small><b>'+e[4]+'</b></div><div><small>Duration</small><b>'+f[2]+'</b></div><div><small>Team size</small><b>'+f[1]+'</b></div><div><small>Prizes</small><b>'+c.p+'</b></div></div>'
   +'<h3 style="margin:16px 0 6px;font-size:1rem">Rules</h3><ul class="rules">'+c.r.map(function(r){return "<li>"+r+"</li>"}).join("")+'</ul>';
  tickAll();$("edlg").showModal()}
$("ereg").onclick=function(){$("edlg").close();openReg(curEv)};
$("eclose").onclick=function(){$("edlg").close()};

/* modal + validation: registration for one particular event */
var dlg=$("dlg"),regEv=-1;
function openReg(evIdx){var e=EV[+evIdx];regEv=+evIdx;$("fm").textContent="";$("rtitle").textContent="Register for "+e[0];$("einfo").textContent=fmtY(e[2])+", "+e[3]+" · "+e[4];dlg.showModal()}
document.addEventListener("click",function(e){
  var r=e.target.closest(".row[data-ev]");if(r){openEvent(+r.dataset.ev)}});
document.addEventListener("keydown",function(e){if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches(".row[data-ev]")){e.preventDefault();e.target.click()}});
$("close").onclick=function(){dlg.close()};
function bad(el,m){el.setAttribute("aria-invalid",m?"true":"false");el.parentNode.querySelector(".err").textContent=m||"";return !m}
$("frm").addEventListener("submit",function(e){e.preventDefault();
  var evi=regEv;
  var ok=[
   bad($("fn"),$("fn").value.trim().length<2?"Enter your full name.":""),
   bad($("fe"),/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("fe").value)?"":"Enter a valid email address."),
   bad($("fp"),/^\d{10}$/.test($("fp").value)?"":"Enter a 10-digit phone number."),
   (stamp(EV[evi])<=Date.now()?($("fm").textContent="This event has already started.",false):($("fm").textContent="",true)),
   bad($("fr"),$("fr").checked?"":"Please confirm you have read the rules.")
  ].every(Boolean);
  if(ok){var nm=EV[+evi][0];$("fm").textContent="You’re registered for "+nm+", "+$("fn").value.trim().split(" ")[0]+"! A confirmation will be sent to "+$("fe").value+".";$("frm").reset()}
});
})();
