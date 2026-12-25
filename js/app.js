/* Lakshitha Portfolio — site logic. Content lives in content/ files. */
var DATA = window.SITE_CONTENT;

var CATS=[
 {view:"apps",title:"Apps & Software",desc:"Apps and games I built myself — Iron Hero and Aliya Hui.",count:"1 app · 1 game · more coming",bg:"#ffe8d9",fg:"#f2620f",icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>'},
 {view:"prompts",title:"AI Prompts",desc:"Copy-ready photo and video prompts for AI tools.",count:"1 photo prompt · more coming",bg:"#e2f3f4",fg:"#0e7c86",icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l1.9 4.6L18.5 9l-4.6 1.4L12 15l-1.9-4.6L5.5 9l4.6-1.4z"/><path d="M19 15l.8 2 2 .8-2 .8L19 20.5l-.8-1.9-2-.8 2-.8z"/></svg>'},
 {view:"posts",title:"Posts",desc:"Stories from my building journey and what I learn.",count:"1 post · more coming",bg:"#dcfce7",fg:"#15803d",icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 4h14v16H5z"/><path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4"/></svg>'},
 {view:"about",title:"About",desc:"Who I am, what I build, and my skills.",count:"Meet Lakshitha",bg:"#fef3c7",fg:"#b45309",icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1.4-3.4 4.2-5 7.5-5s6.1 1.6 7.5 5"/></svg>'}
];
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function toast(m){var t=document.getElementById("toast");t.textContent=m;t.classList.add("on");clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove("on")},2600)}
function copyText(text,msg){
  function done(){toast(msg||"Copied ✓")}
  function fb(){var ta=document.createElement("textarea");ta.value=text;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");done()}catch(e){toast("Copy failed — long-press to copy")}ta.remove()}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done,fb)}else fb();
}
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Latest carousel */
var latest=[
 {kicker:"🐘 New game",title:"Aliya Hui — scold the elephant out of the village",desc:"My funny village night-guard game is here. Play free online, or download the Android APK and play offline.",date:"December 2026",img:"images/apps/aliya-hui/scold.webp",view:"aliya-hui",cta:"See the game"},
 {kicker:"📱 New app",title:"Iron Hero — count by voice, beat the boss",desc:"My hands-free counting game app is here. See how voice counting and boss fights work.",date:"December 2026",img:"images/apps/iron-hero/screen.jpg",view:"iron-hero",cta:"See the app"},
 {kicker:"✍️ New post",title:"Why I built Iron Hero",desc:"Counting by hand breaks focus. One idea fixed it: let my voice do the counting.",date:"December 2026",img:"images/hero-illustration.jpg",view:"post-why",cta:"Read the story"},
 {kicker:"🤖 New prompt",title:"Dreamy Sunset Collage — photo prompt",desc:"My first real prompt: your silhouette at sunset with a floating frame of eyes. Copy it and see how to make it.",date:"December 2026",img:"images/prompts/dreamy-sunset-collage.jpg",view:"prompt-dreamy-sunset-collage",cta:"See the prompt"}
];
var track=document.getElementById("track"),dots=document.getElementById("dots"),slideI=0,carTimer=null;
track.innerHTML=latest.map(function(s){
 return '<div class="slide"><img class="bg" src="'+s.img+'" alt=""><div class="shade"></div><div class="inner">'
 +'<span class="rank">'+s.kicker+'</span><h3>'+esc(s.title)+'</h3><p>'+esc(s.desc)+'</p>'
 +'<div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><a class="btn btn-primary" href="#'+s.view+'">'+s.cta+' →</a><span class="date">'+s.date+'</span></div></div></div>'}).join("");
dots.innerHTML=latest.map(function(_,i){return '<button aria-label="Go to slide '+(i+1)+'"></button>'}).join("");
function goSlide(i){slideI=(i+latest.length)%latest.length;track.style.transform="translateX(-"+(slideI*100)+"%)";
 Array.prototype.forEach.call(dots.children,function(d,j){d.classList.toggle("on",j===slideI)});Array.prototype.forEach.call(track.children,function(sl,j){sl.classList.toggle("active",j===slideI);sl.setAttribute("aria-hidden",j===slideI?"false":"true")})}
function restartCar(){clearInterval(carTimer);if(!reduced)carTimer=setInterval(function(){goSlide(slideI+1)},5200)}
Array.prototype.forEach.call(dots.children,function(d,i){d.addEventListener("click",function(){goSlide(i);restartCar()})});
document.getElementById("carPrev").addEventListener("click",function(){goSlide(slideI-1);restartCar()});
document.getElementById("carNext").addEventListener("click",function(){goSlide(slideI+1);restartCar()});
var car=document.getElementById("carousel"),touchX=null;
car.addEventListener("mouseenter",function(){clearInterval(carTimer)});
car.addEventListener("mouseleave",restartCar);
car.addEventListener("touchstart",function(e){touchX=e.touches[0].clientX;clearInterval(carTimer)},{passive:true});
car.addEventListener("touchend",function(e){if(touchX===null)return;var dx=e.changedTouches[0].clientX-touchX;if(Math.abs(dx)>42)goSlide(slideI+(dx<0?1:-1));touchX=null;restartCar()},{passive:true});
goSlide(0);restartCar();

/* Cards */
function appCard(a){return '<article class="card tilt reveal"><div class="thumb-icon"><img src="'+a.icon+'" alt="'+esc(a.title)+' app icon"></div><div class="body">'
 +'<div class="meta"><span class="chip '+a.badgeClass+'">'+a.badge+'</span><span class="date">'+a.date+'</span></div>'
 +'<h3>'+esc(a.title)+'</h3><p>'+esc(a.summary)+'</p>'
 +'<div class="meta">'+a.tags.map(function(t){return '<span class="chip">'+esc(t)+'</span>'}).join("")+'</div>'
 +'<div style="display:flex;gap:16px;flex-wrap:wrap;align-items:center"><a class="go" href="#'+a.view+'">See how it works →</a>'+(a.play?'<a class="go" href="'+a.play+'" target="_blank" rel="noopener">▶ Play online</a>':'')+(a.download?'<a class="go" href="'+a.download+'" download>⬇ Download APK</a>':'')+'</div></div></article>'}
function postCard(p){return '<article class="card tilt reveal"><img class="thumb" src="'+p.img+'" alt=""><div class="body">'
 +'<div class="meta"><span class="chip teal">Post</span><span class="date">'+p.date+'</span></div>'
 +'<h3>'+esc(p.title)+'</h3><p>'+esc(p.summary)+'</p>'
 +'<div class="meta">'+p.tags.map(function(t){return '<span class="chip">'+esc(t)+'</span>'}).join("")+'</div>'
 +'<a class="go" href="#'+p.view+'">Read post →</a></div></article>'}
function emptyCard(t,d){return '<div class="empty-card reveal"><div><div class="plus">+</div><b>'+esc(t)+'</b><p style="margin:6px 0 0">'+esc(d)+'</p></div></div>'}
function renderApps(f){
 var html=DATA.apps.filter(function(a){return f==="all"||a.type===f}).map(appCard).join("");
 if(f==="all"||f==="app")html+=emptyCard("Next app coming soon","Lakshitha will add his new personal apps here.");
 if(f==="game"&&!DATA.apps.some(function(a){return a.type==="game"}))html+=emptyCard("Games coming soon","Fun small games will appear in this category.");
 if(f==="tool")html+=emptyCard("Tools coming soon","Useful small software tools will appear here.");
 document.getElementById("appGrid").innerHTML=html;bindDynamic();
}
function renderPrompts(f){
 var html=DATA.prompts.filter(function(p){return f==="all"||p.type===f}).map(function(p){
  return '<article class="card tilt reveal">'
  +(p.img?'<a href="#prompt-'+p.id+'"><img class="thumb" src="'+p.img+'" alt="'+esc(p.imgAlt||p.title)+'"></a>':"")
  +'<div class="body">'
  +'<div class="meta"><span class="chip '+(p.type==="photo"?"teal":"orange")+'">'+(p.type==="photo"?"📷 Photo prompt":"🎬 Video prompt")+'</span>'
  +'<span class="date">'+esc(p.date||"")+'</span></div>'
  +'<h3>'+esc(p.title)+'</h3><p>'+esc(p.summary||p.text.slice(0,120))+'</p>'
  +'<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><a class="btn btn-primary" href="#prompt-'+p.id+'">See how it\'s made →</a>'
  +'<button class="btn btn-ghost copybtn" data-copytext="'+esc(p.text).replace(/"/g,"&quot;")+'">📋 Copy prompt</button></div></div></article>'}).join("");
 html+=emptyCard("More prompts coming soon","Lakshitha will add his next photo and video prompts here.");
 document.getElementById("promptGrid").innerHTML=html;bindDynamic();
}

/* Prompt post: result image, full prompt with copy button, and a
   step-by-step tutorial for each AI tool. */
function promptPostHTML(p){
 var tools=(p.tutorial||[]).map(function(t,i){
  return '<button class="tool-tab'+(i===0?" on":"")+'" data-tool="'+i+'">'+esc(t.tool)+'</button>'}).join("");
 var panels=(p.tutorial||[]).map(function(t,i){
  return '<div class="tool-panel'+(i===0?" on":"")+'" data-panel="'+i+'"><ol class="tool-steps">'
   +t.steps.map(function(s){return '<li>'+esc(s)+'</li>'}).join("")+'</ol></div>'}).join("");
 var tips=(p.tips&&p.tips.length)?'<h2>Tips for a better result</h2><ul class="tips-list">'
  +p.tips.map(function(t){return '<li>'+esc(t)+'</li>'}).join("")+'</ul>':"";
 return '<a class="backlink" href="#prompts">← Back to AI Prompts</a>'
  +'<div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0">'
  +'<span class="chip '+(p.type==="photo"?"teal":"orange")+'">'+(p.type==="photo"?"📷 Photo prompt":"🎬 Video prompt")+'</span>'
  +'<span class="chip">'+esc(p.date||"")+'</span></div>'
  +'<h1 style="font-size:clamp(2rem,5vw,3rem)">'+esc(p.title)+'</h1>'
  +'<p style="color:var(--muted);font-size:1.05rem">'+esc(p.summary||"")+'</p>'
  +(p.img?'<figure class="prompt-result"><img src="'+p.img+'" alt="'+esc(p.imgAlt||"Result made with this prompt")+'"><figcaption>▲ The result made with this prompt</figcaption></figure>':"")
  +'<h2>The prompt</h2>'
  +'<div class="prompt-full">'+esc(p.text)+'</div>'
  +'<p style="margin:14px 0 26px"><button class="btn btn-primary copybtn" data-copytext="'+esc(p.text).replace(/"/g,"&quot;")+'">📋 Copy this prompt</button></p>'
  +'<h2>How to make it</h2>'
  +'<p>Pick your AI tool. Every way uses the same two things: your photo and this prompt.</p>'
  +'<div class="tool-tabs" role="tablist">'+tools+'</div>'+panels+tips;
}
function renderPromptPost(id){
 var p=DATA.prompts.filter(function(x){return x.id===id})[0];
 if(!p)return false;
 var box=document.getElementById("promptPost");
 box.innerHTML=promptPostHTML(p);
 box.querySelectorAll(".tool-tab").forEach(function(b){
  b.addEventListener("click",function(){
   box.querySelectorAll(".tool-tab").forEach(function(x){x.classList.toggle("on",x===b)});
   box.querySelectorAll(".tool-panel").forEach(function(x){x.classList.toggle("on",x.dataset.panel===b.dataset.tool)});
  })});
 bindDynamic();
 return true;
}
document.getElementById("postGrid").innerHTML=DATA.posts.map(postCard).join("")
 +emptyCard("More posts coming soon","New stories from work and building will appear here.")
 +emptyCard("Next story loading…","Posts about new apps will be added as they launch.");
document.getElementById("featuredGrid").innerHTML=DATA.posts.map(postCard).join("")
 +'<article class="card tilt reveal"><div class="body"><div class="meta"><span class="chip orange">🔥 Trending category</span></div>'
 +'<h3>AI Prompts</h3><p>Copy-ready photo and video prompts with real example images and step-by-step tutorials for Gemini, ChatGPT and Meta AI.</p>'
 +'<a class="go" href="#prompts">Browse prompts →</a></div></article>'
 +emptyCard("Next featured pick","When my next app launches, it will shine here.");
document.getElementById("catTiles").innerHTML=CATS.map(function(c){
 return '<a class="cat tilt reveal" href="#'+c.view+'"><div class="ic" style="background:'+c.bg+';color:'+c.fg+'">'+c.icon+'</div>'
 +'<h3>'+c.title+'</h3><p>'+c.desc+'</p><div class="count">'+c.count+' →</div></a>'}).join("");
function wireFilters(id,fn){var box=document.getElementById(id);
 box.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
  Array.prototype.forEach.call(box.children,function(x){x.classList.toggle("on",x===b)});fn(b.dataset.f)})}
wireFilters("appFilters",renderApps);wireFilters("promptFilters",renderPrompts);

/* ===== App post screenshot galleries =====
   Data-driven: each app post carries a [data-app-gallery="app-id"]
   slot; the app's shots list renders as static phone frames with
   captions in normal page flow. Future app posts show their images
   the same simple way. */
function appGalleryHTML(a){
 return '<div class="app-gallery'+(a.shotsWide?" wide":"")+'" aria-label="'+esc(a.title)+' example screens">'
  +a.shots.map(function(s,i){
   return '<figure class="app-shot reveal"><div class="app-phone"><img src="'+s.src+'" alt="'+esc(s.alt)+'"'+(i>0?' loading="lazy"':"")+'></div>'
    +'<figcaption><b>'+(i+1)+' · '+esc(s.title)+'</b><span>'+esc(s.text)+'</span></figcaption></figure>'}).join("")
  +'</div>';
}
function renderPostGalleries(){
 Array.prototype.forEach.call(document.querySelectorAll("[data-app-gallery]"),function(slot){
  var app=DATA.apps.filter(function(a){return a.id===slot.getAttribute("data-app-gallery")})[0];
  if(app&&app.shots&&app.shots.length)slot.innerHTML=appGalleryHTML(app);
 });
}

/* Routing */
var VIEWS=["home","apps","prompts","posts","about","iron-hero","aliya-hui","post-why","prompt-post"];
var NAVMAP={"iron-hero":"apps","aliya-hui":"apps","post-why":"posts","prompt-post":"prompts"};
function show(view){
 if(view.indexOf("prompt-")===0&&renderPromptPost(view.slice(7)))view="prompt-post";
 if(VIEWS.indexOf(view)<0)view="home";
 VIEWS.forEach(function(v){document.getElementById("view-"+v).classList.toggle("on",v===view)});
 var nav=NAVMAP[view]||view;
 document.querySelectorAll(".navlinks a").forEach(function(a){a.classList.toggle("active",a.dataset.nav===nav)});
 document.getElementById("navlinks").classList.remove("open");
 window.scrollTo({top:0,left:0,behavior:'instant'});observeReveals();
}
window.addEventListener("hashchange",function(){show((location.hash||"#home").slice(1))});
document.getElementById("burger").addEventListener("click",function(){document.getElementById("navlinks").classList.toggle("open")});

/* Reveal + light CSS 3D tilt */
var io=("IntersectionObserver" in window)?new IntersectionObserver(function(es){
 es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.1}):null;
function observeReveals(){document.querySelectorAll(".reveal:not(.in)").forEach(function(el){
 if(io)io.observe(el);else el.classList.add("in")})}
function bindDynamic(){
 document.querySelectorAll("[data-copytext]").forEach(function(b){if(b._b)return;b._b=true;
  b.addEventListener("click",function(){copyText(b.dataset.copytext,"Prompt copied! Paste it into your AI app ✓")})});
 if(window.matchMedia("(hover:hover) and (pointer:fine)").matches&&!reduced){
  document.querySelectorAll(".tilt").forEach(function(card){if(card._t)return;card._t=true;
   card.addEventListener("pointermove",function(e){var r=card.getBoundingClientRect();
    var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    card.style.transform="perspective(900px) rotateY("+(x*6)+"deg) rotateX("+(-y*6)+"deg) translateY(-4px)"});
   card.addEventListener("pointerleave",function(){card.style.transform=""})});
 }
 observeReveals();
}
document.querySelectorAll("[data-copy]").forEach(function(b){
 b.addEventListener("click",function(){copyText(document.getElementById(b.dataset.copy).textContent.trim(),"Message copied ✓")})});

/* Search */
var overlay=document.getElementById("searchOverlay"),sInput=document.getElementById("searchInput"),sRes=document.getElementById("searchResults");
var INDEX=[]
 .concat(DATA.apps.map(function(a){return{label:"📱 App",title:a.title,desc:a.summary,view:a.view}}))
 .concat(DATA.posts.map(function(p){return{label:"✍️ Post",title:p.title,desc:p.summary,view:p.view}}))
 .concat(DATA.prompts.map(function(p){return{label:p.type==="photo"?"📷 Prompt":"🎬 Prompt",title:p.title,desc:p.summary||p.text,view:"prompt-"+p.id}}))
 .concat([{label:"👋 Page",title:"About Lakshitha",desc:"App builder from Sri Lanka — apps, games, prompts and posts",view:"about"}]);
function renderSearch(q){q=(q||"").trim().toLowerCase();
 var hits=q?INDEX.filter(function(i){return (i.title+" "+i.desc).toLowerCase().indexOf(q)>-1}):INDEX;
 sRes.innerHTML=hits.length?hits.map(function(i){
  return '<a href="#'+i.view+'"><span class="chip">'+i.label+'</span><span><b>'+esc(i.title)+'</b><br><small style="color:var(--muted)">'+esc(i.desc.slice(0,90))+'…</small></span></a>'}).join("")
  :'<div class="hint">Nothing found for “'+esc(q)+'”. Try “Iron Hero” or “prompt”.</div>';
 sRes.querySelectorAll("a").forEach(function(a){a.addEventListener("click",closeSearch)});
}
function openSearch(){overlay.classList.add("on");renderSearch("");setTimeout(function(){sInput.focus()},60)}
function closeSearch(){overlay.classList.remove("on");sInput.value=""}
document.getElementById("searchOpen").addEventListener("click",openSearch);
document.getElementById("searchClose").addEventListener("click",closeSearch);
overlay.addEventListener("click",function(e){if(e.target===overlay)closeSearch()});
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeSearch()});
sInput.addEventListener("input",function(){renderSearch(sInput.value)});

renderApps("all");renderPrompts("all");renderPostGalleries();bindDynamic();
show((location.hash||"#home").slice(1));
