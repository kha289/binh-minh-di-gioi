(() => {
"use strict";
const data=window.GAME_DATA, release=window.RELEASE;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=n=>Number(n).toLocaleString("vi-VN");
for (const key of ["version","size","label","os"]) $$("[data-"+key+"]").forEach(e=>e.textContent=release[key]);
$$(".download-link").forEach(a=>{a.href=release.download;a.target="_blank";a.rel="noopener";a.title="Tải "+release.file+" qua Google Drive"});
$(".folder-link").href=release.folder; $(".folder-link").target="_blank"; $(".folder-link").rel="noopener";
$("#release-notes").innerHTML=release.notes.map(n=>"<li>"+esc(n)+"</li>").join("");
$("#weapon-count").textContent=data.weapons.length;$("#beast-count").textContent=data.beasts.length;
$("#heroes").innerHTML=data.heroes.map(h=>`<article class="hero-card" style="--accent:#${esc(h.color)}"><img class="sprite" src="${esc(h.image)}" alt="${esc(h.name)}" loading="lazy"><p class="role">${esc(h.role)}</p><h3>${esc(h.name)}</h3><p>${esc(h.power)}</p><div class="skill"><span>Q · ${esc(h.skill)}</span><strong>${h.hp} HP</strong></div></article>`).join("");
const dialog=$("#detail");
let kind="beasts",filter="all",limit=8,query="";
const filterDefs={beasts:[["all","Tất cả"],["boss","Boss"],["mob","Quái thường"]],weapons:[["all","Tất cả"],["R","R"],["SR","SR"],["SSR","SSR"]]};
const featured={beasts:[9,12,22,23,24,30,32,33],weapons:[24,25,26,27,28,15,16,19]};
const norm=s=>String(s??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").toLowerCase();
const ordered=()=>[...data[kind]].sort((a,b)=>{const v=featured[kind],x=v.indexOf(a.id),y=v.indexOf(b.id);return (x<0?100+a.id:x)-(y<0?100+b.id:y)});
const visible=()=>ordered().filter(e=>(filter==="all"||(kind==="beasts"?(filter==="boss"?e.boss:!e.boss):e.rank===filter))&&norm(e.name+" "+(e.location||"")+" "+(e.skill||"")).includes(norm(query)));
function renderFilters(){ $("#filters").innerHTML=filterDefs[kind].map(([k,l])=>`<button type="button" data-filter="${k}" class="${filter===k?"active":""}" aria-pressed="${filter===k}">${l}</button>`).join("");}
function render(){
 const rows=visible();const shown=rows.slice(0,limit);
 $("#collection").innerHTML=shown.length?shown.map(e=>{
  const beast=kind==="beasts", rank=beast?(e.boss?"BOSS":"QUÁI") : e.rank;
  return `<button class="entry" type="button" data-entry="${e.id}" aria-label="Xem hồ sơ ${esc(e.name)}"><div class="label-row"><span class="rank ${beast?(e.boss?"boss":""):e.rank}">${rank}</span><span class="arrow">↗</span></div><img alt="" src="${esc(e.image)}" loading="lazy"><h3>${esc(e.name)}</h3><p>${esc(beast?e.location:e.skill)}</p><div class="mini-stats"><span>${beast?(e.hp==null?"Đặc biệt":fmt(e.hp)+" HP"):"+"+e.atk+" ATK"}</span><span>${beast?(e.atk==null?"":e.atk+" ATK"):"+"+e.hp+" HP"}</span></div></button>`;
 }).join(""):'<p class="empty">Không tìm thấy hồ sơ phù hợp.</p>';
 $("#results").textContent=`Đang xem ${shown.length}/${rows.length} hồ sơ`;
 $("#more").hidden=rows.length<=limit;
}
function openDetail(e){
 const b=kind==="beasts";const label=b?(e.boss?"BOSS":"QUÁI"):e.rank;
 const stats=b?[e.hp==null?"Chỉ số đặc biệt":fmt(e.hp)+" HP gốc",e.atk==null?"":e.atk+" sát thương gốc"]:[ "+"+e.atk+" sát thương","+"+e.hp+" HP",e.cooldown?e.cooldown+"s hồi R gốc":"Tăng chỉ số"];
 $("#detail-content").innerHTML=`<div class="detail-layout"><img src="${esc(e.image)}" alt="${esc(e.name)}"><div><span class="rank ${b?(e.boss?"boss":""):e.rank}">${label}</span><h3>${esc(e.name)}</h3><p>${esc(b?e.location:e.users+" · "+e.type)}</p><div class="detail-stats">${stats.filter(Boolean).map(s=>"<span>"+esc(s)+"</span>").join("")}</div><p>${esc(b?e.desc:(e.detail||e.skill))}</p>${b?`<p class="tip"><strong>Mẹo:</strong> ${esc(e.tip)}</p>`:""}</div></div>`;
 dialog.showModal();
}
$$(".tabs button").forEach(tab=>tab.addEventListener("click",()=>{kind=tab.dataset.kind;filter="all";limit=8;query="";$("#search").value="";$$(".tabs button").forEach(t=>t.setAttribute("aria-selected",t===tab));$("#collection").setAttribute("aria-labelledby",tab.id);renderFilters();render()}));
$("#filters").addEventListener("click",e=>{const t=e.target.closest("[data-filter]");if(!t)return;filter=t.dataset.filter;limit=8;renderFilters();render()});
$("#search").addEventListener("input",e=>{query=e.target.value;limit=8;render()});
$("#more").addEventListener("click",()=>{limit+=8;render()});
$("#collection").addEventListener("click",e=>{const t=e.target.closest("[data-entry]");if(!t)return;const entry=data[kind].find(r=>r.id===Number(t.dataset.entry));if(entry)openDetail(entry)});
$("#close-detail").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
const menu=$(".menu-toggle"),nav=$("#nav");menu.addEventListener("click",()=>{let open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});nav.addEventListener("click",e=>{if(e.target.closest("a")){nav.classList.remove("open");menu.setAttribute("aria-expanded","false")}});
renderFilters();render();
})();
