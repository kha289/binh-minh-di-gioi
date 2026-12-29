(() => {
"use strict";
const data=window.NPC_DATA||[], $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=s=>String(s??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/đ/g,"d");
const areas=[...new Set(data.map(n=>n.area))];
const area=$("#npc-area"),search=$("#npc-search"),collection=$("#npc-collection"),dialog=$("#detail");
$("#npc-count").textContent=data.length+" hồ sơ";
area.insertAdjacentHTML("beforeend",areas.map(a=>`<option value="${esc(a)}">${esc(a)}</option>`).join(""));
let limit=12;
function getRows(){
 const q=norm(search.value).trim();return data.filter(n=>(area.value==="all"||n.area===area.value)&&norm([n.name,n.area,n.role,n.location,n.desc].join(" ")).includes(q));
}
function render(){
 const rows=getRows(),shown=rows.slice(0,limit);
 collection.innerHTML=shown.length?shown.map(n=>`<button type="button" class="entry npc-entry" data-npc="${esc(n.id)}" aria-label="Xem hồ sơ NPC ${esc(n.name)}"><div class="label-row"><span class="rank">${esc(n.role)}</span><span class="arrow">↗</span></div>${n.image?`<img loading="lazy" src="${esc(n.image)}" alt="">`:'<div class="npc-silhouette" aria-hidden="true">?</div>'}<h3>${esc(n.name)}</h3><p>${esc(n.location)}</p><div class="npc-area">${esc(n.area)}</div></button>`).join(""):'<p class="empty">Không tìm thấy NPC phù hợp. Thử tìm tên khác hoặc chọn khu vực khác.</p>';
 $("#npc-results").textContent=`Hiển thị ${shown.length}/${rows.length} hồ sơ`;
 $("#npc-more").hidden=rows.length<=limit;$("#npc-all").hidden=rows.length<=limit;
}
function detail(n){
 $("#detail-content").innerHTML=`<div class="detail-layout npc-detail">${n.image?`<img src="${esc(n.image)}" alt="${esc(n.name)}">`:'<div class="npc-detail-fallback" aria-hidden="true">?</div>'}<div><span class="rank">${esc(n.role)}</span><h3>${esc(n.name)}</h3><p><strong>Khu vực:</strong> ${esc(n.area)}</p><div class="detail-stats"><span>${esc(n.location)}</span></div><p>${esc(n.desc)}</p>${n.image?"":'<p class="small-note">Không có sprite riêng trong tương tác này.</p>'}</div></div>`;
 dialog.showModal();
}
for(const el of [area,search])el.addEventListener(el===area?"change":"input",()=>{limit=12;render()});
$("#npc-more").addEventListener("click",()=>{limit+=12;render()});
$("#npc-all").addEventListener("click",()=>{limit=data.length;render()});
collection.addEventListener("click",e=>{const b=e.target.closest("[data-npc]");if(b){const n=data.find(x=>x.id===b.dataset.npc);if(n)detail(n)}});
render();
})();
