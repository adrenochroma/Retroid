import {games} from "./catalog.js";
import {mountGame,gameOverState} from "./engine.js";
const $=s=>document.querySelector(s);
const grid=$("#game-grid"),modal=$("#game-modal"),canvas=$("#game-canvas"),overlay=$("#game-overlay");
let category="all",view="grid",active=null,sound=true,engine;
const records=JSON.parse(localStorage.getItem("retro-arcade-records")||"{}");
function save(){localStorage.setItem("retro-arcade-records",JSON.stringify(records))}
function render(){let q=$("#search").value.trim().toLowerCase();let list=games.filter(g=>(category==="all"||g.category===category||category==="arcade"&&g.category==="adventure")&&(`${g.name} ${g.subtitle} ${g.description}`.toLowerCase().includes(q)));$("#game-count").textContent=list.length;grid.className="game-grid"+(view==="list"?" list":"");grid.innerHTML=list.map((g,i)=>`<button class="game-card" data-id="${g.id}"><div class="card-top"><span class="game-icon">${g.icon}</span><span class="card-number">NO. ${String(games.indexOf(g)+1).padStart(2,"0")}</span></div><div><h3>${g.name}</h3><p>${g.subtitle}</p></div><div class="card-bottom"><span class="tag">${g.category==="puzzle"?"PUZZLE":g.category==="strategy"?"STRATEGY":"ARCADE"}</span><span class="card-play">JOGAR ↗</span></div></button>`).join("");$("#empty-state").hidden=list.length>0;grid.querySelectorAll(".game-card").forEach(b=>b.addEventListener("click",()=>openGame(b.dataset.id)))}
function openGame(id){active=games.find(g=>g.id===id);if(!active)return;$("#active-title").textContent=active.name.toUpperCase();$("#active-category").textContent=active.category.toUpperCase();$("#instructions").textContent=active.controls;$("#score").textContent="0";$("#highscore").textContent="RECORDE: "+(records[id]||0);$("#overlay-title").textContent=active.name;$("#overlay-text").textContent=active.description+" "+active.controls;overlay.classList.remove("hidden");modal.classList.add("open");modal.setAttribute("aria-hidden","false")}
function start(){if(!active)return;overlay.classList.add("hidden");engine.start(active.type)}
function close(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");engine.stop();active=null}
engine=mountGame(canvas,{onScore:n=>{if(!active)return;$("#score").textContent=n;if(n>(records[active.id]||0)){records[active.id]=n;save();$("#highscore").textContent="RECORDE: "+n}},onEnd:s=>{setTimeout(()=>{if(!active)return;overlay.classList.remove("hidden");$("#overlay-title").textContent=s.won?"VOCÊ VENCEU!":"FIM DE JOGO";$("#overlay-text").textContent=`Pontuação: ${s.score}. ${s.won?"Parabéns!":"Tente novamente e supere seu recorde."}`;$("#start-game").textContent="JOGAR NOVAMENTE →"},350)}});
$("#start-game").addEventListener("click",start);$("#close-game").addEventListener("click",close);$("#restart").addEventListener("click",()=>{if(active)start()});
$("#search").addEventListener("input",render);
$("#filters").querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{category=b.dataset.category;$("#filters").querySelectorAll("button").forEach(x=>x.classList.toggle("active",x===b));render()}));
document.querySelectorAll(".view-btn").forEach(b=>b.addEventListener("click",()=>{view=b.dataset.view;document.querySelectorAll(".view-btn").forEach(x=>x.classList.toggle("active",x===b));render()}));
$("#sound-toggle").addEventListener("click",()=>{sound=!sound;$("#sound-toggle").textContent=sound?"♫":"♪";$("#sound-toggle").style.color=sound?"var(--mint)":"var(--muted)"});
document.querySelectorAll(".touch-controls button").forEach(b=>{b.addEventListener("pointerdown",e=>{e.preventDefault();if(active)engine.press(b.dataset.key)})});
window.addEventListener("keydown",e=>{if(e.key==="Escape"&&modal.classList.contains("open"))close()});
modal.addEventListener("click",e=>{if(e.target===modal)close()});
render();
