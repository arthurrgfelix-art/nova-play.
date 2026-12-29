const KEY="novaplay-games-v1";
const $=s=>document.querySelector(s);
let games=JSON.parse(localStorage.getItem(KEY)||"[]");
const dialog=$("#gameDialog"), form=$("#gameForm");
function save(){localStorage.setItem(KEY,JSON.stringify(games));render()}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function render(){
 const term=$("#search").value.toLowerCase(), filter=$("#filter").value;
 const shown=games.filter(g=>(g.name.toLowerCase().includes(term))&&(filter==="all"||(filter==="favorite"&&g.favorite)||(filter===g.type)));
 $("#games").innerHTML=shown.map(g=>`<article class="game-card">
 <div class="cover">${g.image?`<img src="${escapeHTML(g.image)}" alt="" onerror="this.remove()">`:`<span class="cover-placeholder">✦</span>`}<span class="tag">${g.type==="homebrew"?"HOMEBREW":"MINHA COLEÇÃO"}</span></div>
 <div class="card-body"><p class="card-title" title="${escapeHTML(g.name)}">${escapeHTML(g.name)}</p><div class="card-actions">
 <a class="play ${g.url?"":"disabled"}" ${g.url?`href="${escapeHTML(g.url)}" target="_blank" rel="noopener"`:""}>${g.url?"ABRIR JOGO":"SEM LINK"}</a>
 <button class="mini" data-fav="${g.id}" aria-label="Favoritar">${g.favorite?"★":"☆"}</button><button class="mini" data-del="${g.id}" aria-label="Excluir">×</button>
 </div></div></article>`).join("");
 $("#empty").style.display=games.length===0?"block":(shown.length===0?"block":"none");
 if(shown.length===0&&games.length>0){$("#empty h3").textContent="Nenhum jogo encontrado.";$("#empty p").textContent="Tente mudar a busca ou o filtro."}else{$("#empty h3").textContent="Sua biblioteca está pronta."}
}
function openDialog(){form.reset();dialog.showModal();$("#gameName").focus()}
$("#addHero").onclick=openDialog;$("#addEmpty").onclick=openDialog;$("#closeDialog").onclick=()=>dialog.close();
$("#search").addEventListener("input",render);$("#filter").addEventListener("change",render);
form.addEventListener("submit",e=>{e.preventDefault();const name=$("#gameName").value.trim();if(!name)return;
 games.unshift({id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),name,image:$("#gameImage").value.trim(),url:$("#gameUrl").value.trim(),type:$("#gameType").value,favorite:false});
 save();dialog.close()});
$("#games").addEventListener("click",e=>{const fav=e.target.closest("[data-fav]"),del=e.target.closest("[data-del]");
 if(fav){games=games.map(g=>g.id===fav.dataset.fav?{...g,favorite:!g.favorite}:g);save()}
 if(del){games=games.filter(g=>g.id!==del.dataset.del);save()}
});
let deferredPrompt;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("#installBtn").classList.remove("hidden")});
$("#installBtn").addEventListener("click",async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$("#installBtn").classList.add("hidden")});
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
render();
