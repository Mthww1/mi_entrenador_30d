const weekly=[
 {name:"Lunes",title:"Pecho, hombros y tríceps",duration:35,items:[
 ["Press de pecho con banda","3 × 12","🫸","Pisa o fija la banda detrás de ti; empuja al frente sin arquear la espalda.","resistance band chest press proper form"],
 ["Flexiones adaptadas","2 × 8–10","💪","Apoya rodillas si lo necesitas y mantén el cuerpo alineado.","beginner knee push up proper form"],
 ["Press de hombros con banda","2 × 12","🏋️","Pisa la banda y empuja hacia arriba sin encoger los hombros.","resistance band shoulder press"],
 ["Extensión de tríceps con banda","2 × 12","💪","Mantén los codos cerca de la cabeza y extiende controladamente.","resistance band triceps extension"],
 ["Apertura de pecho con banda","2 × 12","🪽","Abre los brazos a la altura del pecho sin forzar el hombro.","resistance band chest fly"]]},
 {name:"Martes",title:"Movilidad y caminata suave",duration:20,items:[
 ["Movilidad de hombros","2 × 10","🔄","Haz círculos lentos y controlados.","shoulder mobility circles exercise"],
 ["Movilidad de cadera","2 × 10","🧘","Realiza círculos suaves con la cadera.","hip mobility routine beginner"],
 ["Estiramiento de piernas","2 × 20 s","🦵","Estira sin rebotes y sin llegar al dolor.","beginner leg stretches"],
 ["Caminata suave","10 min","🚶","Ritmo cómodo, que permita conversar.","easy walking warm up"]]},
 {name:"Miércoles",title:"Piernas y glúteos",duration:35,items:[
 ["Sentadilla","3 × 12","🦵","Lleva la cadera atrás y mantén los pies apoyados.","bodyweight squat proper form"],
 ["Peso muerto rumano con 10 kg","3 × 10","🏋️","Flexiona ligeramente rodillas y lleva la cadera atrás; espalda neutra.","dumbbell romanian deadlift proper form"],
 ["Puente de glúteos","3 × 15","🌉","Eleva la cadera apretando glúteos, sin hiperextender la espalda.","glute bridge proper form"],
 ["Caminata lateral con banda","2 × 12/lado","↔️","Mantén tensión en la banda y pasos cortos.","resistance band lateral walk"],
 ["Elevación de talones","2 × 15","🦶","Sube y baja lentamente apoyándote si hace falta.","standing calf raises proper form"]]},
 {name:"Jueves",title:"Abdomen y estabilidad",duration:25,items:[
 ["Plancha","3 × 20 s","🧱","Mantén abdomen activo y espalda neutra; apoya rodillas si hace falta.","beginner plank proper form"],
 ["Dead bug","2 × 10/lado","🐞","Extiende brazo y pierna contrarios sin despegar la zona lumbar.","dead bug exercise tutorial"],
 ["Bird dog","2 × 10/lado","🐕","Extiende brazo y pierna contrarios manteniendo la pelvis estable.","bird dog exercise tutorial"],
 ["Puente de glúteos","2 × 12","🌉","Sube la cadera de forma controlada.","glute bridge exercise"],
 ["Movilidad de columna","3 × 10","🧘","Haz gato-vaca suavemente y acompaña con la respiración.","cat cow stretch tutorial"]]},
 {name:"Viernes",title:"Espalda, bíceps y cuerpo completo",duration:35,items:[
 ["Remo con banda","3 × 12","🚣","Lleva los codos hacia atrás y junta suavemente los omóplatos.","resistance band row proper form"],
 ["Remo con pesa de 10 kg","2 × 10/lado","🏋️","Apoya una mano y mantén la espalda estable.","single arm dumbbell row"],
 ["Curl de bíceps con banda","3 × 12","💪","Mantén codos pegados al torso.","resistance band biceps curl"],
 ["Curl de bíceps con pesa","2 × 10/lado","💪","Evita balancear el tronco.","single dumbbell biceps curl"],
 ["Sentadilla sin peso","2 × 12","🦵","Movimiento cómodo y controlado.","bodyweight squat"],
 ["Plancha","2 × 20 s","🧱","Mantén abdomen firme y respira.","beginner plank"]]},
 {name:"Sábado",title:"Bicicleta MTB · resistencia moderada",duration:60,items:[
 ["Calentamiento","10 min","🚵","Pedaleo suave en terreno fácil.","mountain bike warm up"],
 ["Pedaleo continuo","35 min","🚵","Ritmo moderado: debes poder conversar.","beginner mountain bike endurance ride"],
 ["Cambios de ritmo controlados","5 min","⛰️","Pequeñas variaciones sin esprintar ni forzar subidas.","mountain biking cadence training"],
 ["Vuelta a la calma","10 min","🚴","Reduce progresivamente el ritmo.","cycling cool down"]]},
 {name:"Domingo",title:"Bicicleta MTB · recuperación",duration:60,items:[
 ["Calentamiento","10 min","🚵","Comienza muy suave.","mountain bike easy warm up"],
 ["Pedaleo cómodo","40 min","🚴","Terreno sencillo y esfuerzo bajo; conversa con facilidad.","easy mountain bike ride beginner"],
 ["Vuelta a la calma","10 min","🌿","Pedalea despacio y termina con movilidad suave.","cycling cool down stretches"]]}
];
const $=id=>document.getElementById(id);
const today=new Date(); const dayIndex=(today.getDay()+6)%7;
let selectedDay=dayIndex+1, seconds=60, timerInterval=null, running=false;
const key="entrenador30d_v1";
let data=JSON.parse(localStorage.getItem(key)||'{"done":[],"measures":{},"rides":[]}');
function save(){localStorage.setItem(key,JSON.stringify(data));renderStats();}
function dayFor(n){return weekly[n%7]}
function weekNum(n){return Math.floor(n/7)+1}
function renderDay(){
 const d=dayFor(selectedDay-1), n=selectedDay, w=weekNum(selectedDay-1);
 $("todayTitle").textContent=d.title;$("todayDuration").textContent=d.duration+" MIN";
 $("todayDay").textContent=`DÍA ${n} · ${d.name.toUpperCase()}`;
 $("todayDesc").textContent=`Semana ${w} · ${w===1?"Adaptación":w===2?"Desarrollo":w===3?"Progresión":"Consolidación"}`;
 $("exerciseList").innerHTML="";
 d.items.forEach((it,i)=>{
  const [name,dose,emoji,desc,query]=it;
  const card=document.createElement("article");card.className="exercise";
  const adjusted=(w===1?dose.replace(/^3 ×/,"2 ×"):dose);
  const search=encodeURIComponent(query+" exercise demonstration");
  card.innerHTML=`<div class="exercise-main"><div class="exercise-art" role="img" aria-label="Ilustración simbólica de ${name}">${emoji}</div><div class="exercise-info"><h3>${name}</h3><p>${desc}</p><div class="dose">${adjusted}</div></div></div><div class="exercise-actions"><a target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${search}">▶ Ver videos</a><button type="button" data-timer="${name}">⏱ Temporizador</button></div><div class="sets"><span>Series completadas</span>${Array.from({length:parseInt(adjusted.match(/^\d+/)?.[0]||1)},(_,s)=>`<input class="setcheck" type="checkbox" aria-label="Serie ${s+1} de ${name}">`).join("")}</div>`;
  card.querySelector("[data-timer]").addEventListener("click",()=>openTimer(name,60));
  $("exerciseList").appendChild(card);
 });
 $("completeDay").textContent=data.done.includes(selectedDay+1)?"✓ Sesión completada":"Marcar sesión como completada";
}
function renderCalendar(){
 $("calendar").innerHTML="";
 for(let n=1;n<=30;n++){
  const d=dayFor(n-1),b=document.createElement("button");b.className="calday"+(data.done.includes(n)?" done":"");
  b.innerHTML=`<b>Día ${n} · ${d.name}</b><small>${d.title}</small><small>${data.done.includes(n)?"✓ Completado":"Semana "+weekNum(n-1)}</small>`;
  b.addEventListener("click",()=>{selectedDay=n;showTab("today");renderDay();});$("calendar").appendChild(b);
 }
}
function renderStats(){
 const count=data.done.length;$("doneCount").textContent=count;$("progressPct").textContent=Math.round(count/30*100)+"%";
 $("progressBar").style.width=(count/30*100)+"%";$("progressText").textContent=count+" de 30 días registrados";
 $("metricSessions").textContent=count;$("metricRides").textContent=data.rides.length;
 $("metricKm").textContent=data.rides.reduce((s,r)=>s+(Number(r.distance)||0),0).toFixed(1);
 $("rideLog").innerHTML=data.rides.slice().reverse().map(r=>`<div class="ride"><b>${r.date}</b> · ${r.duration} min · ${r.distance||"—"} km · ${r.effort}</div>`).join("")||'<p class="muted">Aún no hay salidas registradas.</p>';
}
function showTab(id){document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t.dataset.tab===id));document.querySelectorAll(".panel").forEach(p=>p.classList.toggle("active",p.id===id));}
document.querySelectorAll(".tab").forEach(t=>t.addEventListener("click",()=>showTab(t.dataset.tab)));
$("prevDay").onclick=()=>{selectedDay=selectedDay<=1?30:selectedDay-1;renderDay()};$("nextDay").onclick=()=>{selectedDay=selectedDay>=30?1:selectedDay+1;renderDay()};
$("completeDay").onclick=()=>{const n=selectedDay;data.done=data.done.includes(n)?data.done.filter(x=>x!==n):[...data.done,n];save();renderDay();renderCalendar()};
function openTimer(name,secs){$("timerName").textContent=name;seconds=secs;updateClock();$("timer").classList.remove("hidden");}
function updateClock(){$("clock").textContent=String(Math.floor(seconds/60)).padStart(2,"0")+":"+String(seconds%60).padStart(2,"0")}
$("closeTimer").onclick=()=>{$("timer").classList.add("hidden");clearInterval(timerInterval);running=false;$("startTimer").textContent="Iniciar"};
$("resetTimer").onclick=()=>{clearInterval(timerInterval);running=false;seconds=60;updateClock();$("startTimer").textContent="Iniciar"};
$("startTimer").onclick=()=>{if(running){clearInterval(timerInterval);running=false;$("startTimer").textContent="Continuar";return}running=true;$("startTimer").textContent="Pausar";timerInterval=setInterval(()=>{seconds--;updateClock();if(seconds<=0){clearInterval(timerInterval);running=false;$("startTimer").textContent="Repetir";if(navigator.vibrate)navigator.vibrate([250,100,250]);}},1000)};
$("saveMeasures").onclick=()=>{data.measures={weightStart:$("weightStart").value,weightNow:$("weightNow").value,waistStart:$("waistStart").value,waistNow:$("waistNow").value};save();alert("Medidas guardadas en este iPhone.")};
$("saveRide").onclick=()=>{const r={date:$("rideDate").value||new Date().toISOString().slice(0,10),duration:$("rideDuration").value,distance:$("rideDistance").value,effort:$("rideEffort").value};if(!r.duration||Number(r.duration)<=0){alert("Ingresa una duración válida.");return}data.rides.push(r);save();$("rideDistance").value="";renderStats();alert("Salida MTB guardada.")};
$("exportData").onclick=()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="mi-entrenador-30d-seguimiento.json";a.click();URL.revokeObjectURL(a.href)};
if(data.measures){for(const k of ["weightStart","weightNow","waistStart","waistNow"])$(k).value=data.measures[k]||""}
$("rideDate").value=new Date().toISOString().slice(0,10);
renderDay();renderCalendar();renderStats();
let deferredPrompt=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("installBtn").hidden=false});
$("installBtn").onclick=async()=>{if(deferredPrompt){deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null}else alert("En Safari: toca Compartir y luego 'Agregar a pantalla de inicio'.")};
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
