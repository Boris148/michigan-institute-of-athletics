(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const D=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],G={all:"All classes",jj:"Jiu jitsu and wrestling",strike:"Boxing and kickboxing",youth:"Kids and youth",fit:"Fitness",mma:"SFS Elite MMA"};
const S=window.SCHED||[];
const now=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Detroit",weekday:"long",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date).map(x=>[x.type,x.value]));return{d:D.indexOf(p.weekday),m:+p.hour*60+ +p.minute}};
const mins=t=>{const[a,b]=t.split(":");return+a*60+ +b},f=t=>{let[h,m]=t.split(":");h=+h;return`${h%12||12}:${m} ${h<12?"AM":"PM"}`};
const upcoming=q=>{const n=now();return S.filter(q).map(c=>({...c,w:((c.d-n.d)*1440+mins(c.t)-n.m+10080)%10080})).sort((a,b)=>a.w-b.w)};
const when=c=>{const n=now(),x=c.d===n.d&&mins(c.t)>n.m?"Today":c.d===(n.d+1)%7?"Tomorrow":D[c.d];return`${x}, ${f(c.t)}`};
/* header */
const hd=$(".hd"),on=()=>hd.classList.toggle("on",scrollY>40);on();addEventListener("scroll",on,{passive:true});
const menu=$("dialog.menu");$(".mb").onclick=()=>menu.showModal();$(".menu .x").onclick=()=>menu.close();$$(".menu a").forEach(a=>a.addEventListener("click",()=>menu.close()));
document.addEventListener("click",e=>$$(".nav details[open]").forEach(d=>d.contains(e.target)||(d.open=false)));
/* hero video */
const v=$(".hero video");if(v){const bt=$(".vt"),still=$(".hero .bg"),pic=still.closest("picture");let alt=false,off=false;v.muted=true;
const ui=()=>{const on=alt||!v.paused;bt.classList.toggle("p",!on);bt.setAttribute("aria-label",on?"Pause background video":"Play background video")};
/* iPhone Low Power Mode refuses autoplay: show an animated image instead */
const moving=()=>{if(alt||off)return;alt=true;v.style.display="none";const s=$("source",pic);if(s)s.srcset="video/hero-m.webp";still.src="video/hero-m.webp";ui()};
const go=()=>{const p=v.play();if(p)p.then(ui).catch(e=>{if(e.name==="NotAllowedError")moving()})};
const stop=()=>{off=true;v.pause();if(alt){alt=false;const s=$("source",pic);if(s)s.srcset="img/hero-m.jpg";still.src="img/hero.jpg"}ui()};
v.addEventListener("play",ui);v.addEventListener("pause",ui);
bt.onclick=()=>{if(alt||!v.paused)stop();else{off=false;v.style.display="";go()}};
if(matchMedia("(prefers-reduced-motion:reduce)").matches)stop();else go();
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&!off&&!alt)go()})}
/* next class */
const nx=$("[data-next]");if(nx){const c=upcoming(c=>!c.x||c.x.startsWith("Ages"))[0];if(c){const same=upcoming(x=>(!x.x||x.x.startsWith("Ages"))&&x.d===c.d&&x.t===c.t).map(x=>x.n);$("b",nx).textContent=same.slice(0,3).join(", ");$("span",nx).textContent=when(c)}}
/* schedule */
$$("[data-sched]").forEach(el=>{let d=now().d,g="all";const full=el.dataset.sched==="full";
el.innerHTML=(full?`<div class="chips" role="group" aria-label="Filter classes">${Object.entries(G).map(([k,n])=>`<button type="button" data-g="${k}" aria-pressed="${k==="all"}">${n}</button>`).join("")}</div><div class="wk"></div>`:"")+`<div class="${full?"onlym":""}"><div class="tabs" role="tablist" aria-label="Day">${D.map((n,i)=>`<button type="button" role="tab" data-d="${i}" aria-label="${n}">${n.slice(0,3)}</button>`).join("")}</div><ul class="sl"></ul></div>`;
const draw=()=>{const n=now(),ok=c=>g==="all"||c.p===g;$$("[data-d]",el).forEach(b=>b.setAttribute("aria-selected",+b.dataset.d===d));const r=S.filter(c=>c.d===d&&ok(c)).sort((a,b)=>mins(a.t)-mins(b.t));
$(".sl",el).innerHTML=r.map(c=>`<li class="${d===n.d&&mins(c.t)<n.m?"past":""}"><time>${f(c.t)}</time><b>${c.n}</b><span>${c.x||""}</span></li>`).join("")||`<li><time>No class</time><b>Nothing in this category on ${D[d]}. Try another day.</b></li>`;
const w=$(".wk",el);if(w)w.innerHTML=D.map((n2,i)=>`<div><h3 class="${i===n.d?"t":""}">${n2.slice(0,3)}</h3>${S.filter(c=>c.d===i).sort((a,b)=>mins(a.t)-mins(b.t)).map(c=>`<div class="${ok(c)?"":"off"}"><time>${f(c.t)}</time>${c.n}${c.x?`<small>${c.x}</small>`:""}</div>`).join("")}</div>`).join("")};
el.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.d)d=+b.dataset.d;if(b.dataset.g){g=b.dataset.g;$$("[data-g]",el).forEach(x=>x.setAttribute("aria-pressed",x===b));if(g!=="all"&&!S.some(c=>c.d===d&&c.p===g))d=upcoming(c=>c.p===g)[0].d}draw()});draw()});
/* video */
const vd=$("dialog.vid");$$(".v").forEach(b=>b.onclick=()=>{$("div",vd).innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.v}?autoplay=1&rel=0" title="${b.dataset.t}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;vd.showModal()});
if(vd){const c=()=>{$("div",vd).innerHTML=""};vd.addEventListener("close",c);$("button",vd).onclick=()=>vd.close();vd.onclick=e=>e.target===vd&&vd.close()}
/* trial form */
const O={me:[["Jiu Jitsu","jj"],["Boxing","box"],["Kickboxing","kick"],["Punches & Crunches","pnc"],["Not sure yet","any"]],kid:[["Youth Jiu Jitsu","yjj"],["Youth Boxing","yb"],["Youth MMA","ymma"],["Not sure yet","yany"]]};O.teen=O.me;
const Q={jj:["Jiu Jitsu","A rash guard or fitted T-shirt, shorts with no zippers, and water"],box:["Boxing","Boxing gloves, a mouth guard and water"],kick:["Kickboxing","Boxing gloves, shin pads and water"],pnc:["Punches & Crunches","Boxing gloves and water"],any:["","Comfortable training clothes and water"],yjj:["Youth Jiu Jitsu","A rash guard or fitted T-shirt, shorts and water"],yb:["Youth Boxing","Boxing gloves and water"],ymma:["Youth MMA","Boxing gloves, turtle shell gloves, shin pads and water"],yany:["Youth","Athletic clothing and water"]};
$$("form.fr1").forEach(fm=>{const sel=fm.elements.program,pre=fm.dataset.pre;const fill=()=>{const w=fm.elements.who.value;sel.innerHTML=O[w].map(([n,k])=>`<option value="${k}">${n}</option>`).join("")};
if(pre&&pre[0]==="y")fm.elements.who.value="kid";fill();if(pre)sel.value=pre;fm.addEventListener("change",e=>e.target.name==="who"&&fill());
fm.addEventListener("submit",e=>{e.preventDefault();const w=fm.elements.who.value,k=sel.value,[q,bring]=Q[k];
const c=upcoming(c=>k==="any"?(c.p==="jj"||c.p==="strike")&&!c.x:k==="kick"?/Kickboxing &|& Kickboxing/.test(c.n):k==="yany"?c.p==="youth"&&c.n.startsWith("Youth"):c.n===q&&!(c.x&&!c.x.startsWith("Ages"))).filter(c=>c.w>45)[0];
const m=mins(c.t)-15,arr=f(`${String(m/60|0).padStart(2,"0")}:${String(m%60).padStart(2,"0")}`),o=document.createElement("div");o.className="done";o.tabIndex=-1;
o.innerHTML=`<h3></h3><dl><dt>First class</dt><dd>${c.n}<br>${when(c)}</dd><dt>Arrive by</dt><dd>${arr}, to sign in and meet the coach</dd><dt>Bring</dt><dd>${bring}${w==="me"?"":". A parent needs to be there to fill out the waiver for anyone under 18."}</dd><dt>Where</dt><dd>2244 Euler Rd #105, Brighton</dd></dl><a class="btn" href="https://www.google.com/maps/dir/?api=1&destination=2244+Euler+Rd+Brighton+MI+48114" target="_blank" rel="noopener">Get directions</a><small>This is a design preview. The form isn't connected yet, so nothing was sent to the gym.</small>`;
$("h3",o).textContent=`See you soon, ${fm.elements.first.value.trim().split(" ")[0]}.`;fm.replaceWith(o);o.focus({preventScroll:true});o.scrollIntoView({block:"center"})})});
/* hide mobile bar over the form */
const bar=$(".bar"),els=[$("#start"),$(".hero")].filter(Boolean),vis=new Set;if(bar&&els.length){const o=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?vis.add(e.target):vis.delete(e.target));bar.hidden=vis.size>0},{threshold:.15});els.forEach(e=>o.observe(e))}
})();
