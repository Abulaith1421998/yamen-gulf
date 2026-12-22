const fs=require('fs'), path=require('path');
const C=require(process.env.NEXORA_CONFIG||'./site.config.js'), T=require('./src/i18n.js'), legal=require('./src/legal.js');
const OUT=process.env.NEXORA_OUT||'dist';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LANGS=['de','en','ar'], PROV=[
 ['westernunion','Western Union','western-union','#ffffff','https://www.westernunion.com/de/'],
 ['ria','Ria Money Transfer','ria','#ff6e01','https://www.riamoneytransfer.com/'],
 ['moneygram','MoneyGram','moneygram','#ffffff','https://www.moneygram.com/']].filter(p=>C.providers[p[0]]);
const PAGES=['index','about','contact','impressum','datenschutz','cookies','notices',...PROV.map(p=>p[2])];
const file=(l,pg)=>(l==='de'?'':l+'/')+pg+'.html';

const logo=`<svg class="mark" viewBox="0 0 48 48" aria-hidden="true" fill="none"><circle cx="24" cy="24" r="22" stroke="currentColor" stroke-width="1.4"/><ellipse cx="24" cy="24" rx="10" ry="22" stroke="currentColor" stroke-width=".7" opacity=".5"/><path d="M15 34V14l18 20V14" stroke="currentColor" stroke-width="3.2" stroke-linejoin="bevel"/><circle cx="33" cy="14" r="3.2" fill="#F4F1E9"/></svg>`;
const ICON={send:'<path d="M5 19 19 5M8 5h11v11"/><path d="M4 9v11h11" opacity=".4"/>',cash:'<rect x="2" y="6" width="20" height="12" rx="1"/><circle cx="12" cy="12" r="3"/><path d="M5 9v6M19 9v6"/>',receive:'<path d="M12 3v12M7 10l5 5 5-5M4 16v5h16v-5"/>',multi:'<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M10.8 7.2 6.2 15.8M13.2 7.2l4.6 8.6M7.5 18h9"/>',fx:'<path d="M4 8h15l-4-4M20 16H5l4 4"/>',plus:'<path d="M12 4v16M4 12h16"/>'};
const icon=n=>`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">${ICON[n]||ICON.plus}</svg>`;

function render(lang,pg){
 const t=T[lang], root=lang==='de'?'':'../', A=root+'assets/';
 const href=(p,h)=>p+'.html'+(h?'#'+h:'');
 const P=(v,label)=>v?esc(v):`<span class="ph">[${label||t.loc.missing}]</span>`;
 const img=(n,w1,w2,alt,sizes,cls='')=>`<img class="${cls}" src="${A}img/${n}-${w1}.webp" srcset="${A}img/${n}-${w1}.webp ${w1}w, ${A}img/${n}-${w2}.webp ${w2}w" sizes="${sizes}" alt="${alt}" loading="lazy" decoding="async">`;
 const digits=s=>s.replace(/[^\d+]/g,'');
 const mapsQ=encodeURIComponent(C.googleMapsQuery||'');
 const btn=(to,label,kind='gold',extra='')=>`<a class="btn btn-${kind}" data-magnetic href="${to}" ${extra}><span>${label}</span></a>`;
 const off=(label,kind='line')=>`<button type="button" class="btn btn-${kind} is-off" data-toast="${esc(label+': '+t.loc.missing)}"><span>${label}</span></button>`;
 const call=C.phone?btn('tel:'+digits(C.phone),t.loc.call):off(t.loc.call);
 const wa=C.whatsapp?btn('https://wa.me/'+C.whatsapp.replace(/\D/g,''),t.loc.waBtn,'line','target="_blank" rel="noopener"'):off(t.loc.waBtn);
 const route=C.googleMapsQuery?btn('https://www.google.com/maps/dir/?api=1&destination='+mapsQ,t.loc.route,'line','target="_blank" rel="noopener"'):off(t.loc.route);

 const header=`<a class="skip" href="#main">${t.nav.skip}</a>
<header class="top" data-top>
 <a class="brand" href="${href('index')}" aria-label="NEXORA">${logo}<span dir="ltr"><b>NEXORA</b><small>GLOBAL MONEY SERVICES</small></span></a>
 <button class="burger" aria-expanded="false" aria-controls="menu" data-burger data-open="${t.nav.menu}" data-close="${t.nav.close}">${t.nav.menu}</button>
 <div class="menu" id="menu">
  <nav aria-label="${t.foot.nav}">${[['services',href('index','services')],['providers',href('index','providers')],['about',href('about')],['location',href('contact','location')],['contact',href('contact','form')]].map(([k,u])=>`<a href="${u}">${t.nav[k]}</a>`).join('')}</nav>
  <div class="langs" role="group" aria-label="${t.nav.lang}">${LANGS.map(l=>`<a href="${root}${file(l,pg)}" lang="${l}" hreflang="${l}" data-lang title="${T[l].name}" ${l===lang?'aria-current="true"':''}>${T[l].short}</a>`).join('')}</div>
  ${btn(href('contact','location'),t.nav.cta,'gold')}
 </div>
</header>`;

 const contactRows=`<dl class="facts">
 <div><dt>${t.loc.name}</dt><dd>${P(C.businessName)}</dd></div>
 <div><dt>${t.loc.addr}</dt><dd><bdi>${P(C.street)}<br>${P(C.postalCode)} ${P(C.city)}</bdi></dd></div>
 <div><dt>${t.loc.phone}</dt><dd>${C.phone?`<a dir="ltr" href="tel:${digits(C.phone)}">${esc(C.phone)}</a>`:P('')}</dd></div>
 <div><dt>${t.loc.wa}</dt><dd>${C.whatsapp?`<a dir="ltr" href="https://wa.me/${C.whatsapp.replace(/\D/g,'')}">+${esc(C.whatsapp.replace(/\D/g,''))}</a>`:P('')}</dd></div>
 <div><dt>${t.loc.mail}</dt><dd>${C.email?`<a href="mailto:${esc(C.email)}">${esc(C.email)}</a>`:P('')}</dd></div>
 <div><dt>${t.loc.hours}</dt><dd>${C.hours.length?C.hours.map(([d,h])=>`${t.loc.days[d]||esc(d)}: <bdi>${h==='closed'?t.loc.closed:esc(h)}</bdi>`).join('<br>'):P('')}</dd></div></dl>`;

 const location=(H='h2')=>`<section class="sec loc" id="location"><div class="wrap">
 <div class="head"><${H}>${t.loc.h}</${H}><p>${t.loc.p}</p></div>
 <div class="loc-grid"><div>${contactRows}<div class="actions">${call}${wa}${route}</div></div>
  <div class="map" data-map="${mapsQ}" data-hl="${lang}"><div><svg viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke="currentColor"><circle cx="100" cy="100" r="30" opacity=".5"/><circle cx="100" cy="100" r="60" opacity=".25"/><circle cx="100" cy="100" r="95" opacity=".12"/><path d="M0 130 200 62M40 0l60 200M0 40l200 110" opacity=".18"/></g><circle cx="100" cy="100" r="5" fill="currentColor"/></svg>
   ${C.googleMapsQuery?`<button type="button" class="btn btn-gold" data-loadmap><span>${t.loc.map}</span></button><p>${t.loc.mapNote}</p>`:`<p>${t.loc.mapMissing}</p>`}</div></div></div></div></section>`;

 const social=Object.entries(C.social).map(([k,v])=>{const n={facebook:'Facebook',instagram:'Instagram',tiktok:'TikTok'}[k];return v?`<a href="${esc(v)}" target="_blank" rel="noopener">${n}</a>`:`<span class="ph">${n} [${t.loc.missing}]</span>`}).join('');
 const footer=`<footer><div class="wrap">
 <p class="foot-slogan">${t.hero.title.join(' ')}</p>
 <div class="foot-grid">
  <div><a class="brand" href="${href('index')}" aria-label="NEXORA">${logo}<span dir="ltr"><b>NEXORA</b><small>GLOBAL MONEY SERVICES</small></span></a><p>${t.foot.info}</p></div>
  <div><h3>${t.foot.nav}</h3><a href="${href('index','services')}">${t.nav.services}</a><a href="${href('about')}">${t.nav.about}</a><a href="${href('contact')}">${t.nav.contact}</a></div>
  <div><h3>${t.foot.prov}</h3>${PROV.map(p=>`<a href="${href(p[2])}"><bdi>${p[1]}</bdi></a>`).join('')}</div>
  <div><h3>${t.foot.contact}</h3><p><bdi>${P(C.street)}, ${P(C.city)}</bdi><br><bdi>${P(C.phone,t.loc.phone)}</bdi><br>${P(C.email,t.loc.mail)}</p><h3>${t.foot.social}</h3>${social}</div>
  <div><h3>${t.foot.legal}</h3>${['impressum','datenschutz','cookies','notices'].map(k=>`<a href="${href(k)}">${t.legal[k]}</a>`).join('')}</div>
 </div>
 <p class="tm">${t.foot.tm}</p><p class="tm">© ${new Date().getFullYear()} NEXORA. ${t.foot.rights}</p></div></footer>
<div class="toast" role="status" aria-live="polite" data-toastbox></div>`;

 const card=p=>{const c=t.prov.items[p[0]];return `<article class="prov" data-tilt>
  <a class="plate" style="--plate:${p[3]}" href="${href(p[2])}" tabindex="-1" aria-hidden="true"><img src="${A}img/logo-${p[0]}.webp" alt="" loading="lazy"></a>
  <div class="prov-body"><h3><bdi>${p[1]}</bdi></h3><p>${c.d}</p>
   <details><summary>${t.prov.send}</summary><p>${c.s}</p></details>
   <details><summary>${t.prov.receive}</summary><p>${c.r}</p></details>
   <a class="more" href="${href(p[2])}">${t.prov.more}<span class="sr">: ${p[1]}</span></a></div></article>`};

 let main='', title=t.meta.home, desc=t.meta.homeD, cls='page';
 const pageHero=(h1,p,extra='')=>`<section class="phero"><div class="wrap">${extra}<h1>${h1}</h1>${p?`<p>${p}</p>`:''}</div></section>`;
 const aboutVisual=`<div class="collage"><figure class="c1" data-par="-6">${img('office',800,1600,t.about.symbol,'(max-width:800px) 100vw, 60vw')}<figcaption>${t.about.symbol}</figcaption></figure><figure class="c2" data-par="10">${img('cash-detail',600,1100,t.about.symbol,'(max-width:800px) 60vw, 28vw')}<figcaption>${t.about.symbol}</figcaption></figure></div>`;

 if(pg==='index'){
  cls='home';
  const services=[...t.serv.items,...(C.currencyExchange?[t.serv.fx]:[]),...C.additionalServices.map(s=>['plus',...s[lang]])];
  main=`<section class="hero" data-hero>
  <div class="hero-media">
   <video data-earth muted loop playsinline preload="none" poster="${A}img/earth-poster.webp" aria-hidden="true"><source data-src="${A}video/earth.webm" type="video/webm"><source data-src="${A}video/earth.mp4" type="video/mp4"></video>
   <canvas data-globe role="img" aria-label="${t.hero.globe}"></canvas>
  </div>
  <div class="hero-copy wrap"><h1>${t.hero.title.map(l=>`<span class="line"><span>${l}</span></span>`).join(' ')}</h1>
   <p data-in>${t.hero.text}</p><div class="actions" data-in>${btn('#services',t.hero.a)}${btn('#location',t.hero.b,'line')}</div></div>
  <p class="hint">${t.hero.hint}</p>
 </section>
 <section class="sec ivory" id="providers"><div class="wrap"><div class="head"><h2>${t.prov.h}</h2><p>${t.prov.p}</p></div>
  <div class="provs">${PROV.map(card).join('')}</div><p class="note">${t.prov.note}</p></div></section>
 <section class="sec" id="services"><div class="wrap"><div class="head"><h2>${t.serv.h}</h2><p>${t.serv.p}</p></div>
  <ul class="servs">${services.map(([i,h,p])=>`<li data-spot>${icon(i)}<h3>${h}</h3><p>${p}</p></li>`).join('')}</ul></div></section>
 <section class="sec deep how" data-how><div class="wrap"><div class="head"><h2>${t.how.h}</h2></div>
  <ol class="steps"><span class="track" aria-hidden="true"><i></i></span>${t.how.steps.map(([h,p],i)=>`<li><span class="num">0${i+1}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol></div></section>
 <section class="band"><video data-lazy muted loop playsinline preload="none" poster="${A}img/earth-poster.webp" aria-hidden="true"><source data-src="${A}video/earth.webm" type="video/webm"><source data-src="${A}video/earth.mp4" type="video/mp4"></video>
  <canvas data-dust aria-hidden="true"></canvas><div class="wrap"><div><h2>${t.band.h}</h2><p>${t.band.p}</p></div></div></section>
 <section class="sec ivory"><div class="wrap why"><h2>${t.why.h}</h2><ul>${t.why.items.map(([h,p])=>`<li><h3>${h}</h3><p>${p}</p></li>`).join('')}</ul></div></section>
 <section class="sec"><div class="wrap split">${aboutVisual}<div class="split-copy"><h2>${t.about.h}</h2><p>${t.about.lead}</p>${btn(href('about'),t.about.more,'line')}</div></div></section>
 ${location()}`;
 } else if(pg==='about'){
  title=t.meta.about; desc=t.about.lead;
  main=pageHero(t.about.h,t.about.lead)+`<section class="sec"><div class="wrap">${aboutVisual}</div></section>
 <section class="sec ivory"><div class="wrap mission"><h2>${t.about.mh}</h2><p class="big">${t.about.m}</p></div></section>
 <section class="sec deep"><div class="wrap why"><h2>${t.about.ph}</h2><ul>${t.about.ps.map(([h,p])=>`<li><h3>${h}</h3><p>${p}</p></li>`).join('')}</ul></div></section>`
 +(C.team.length?`<section class="sec"><div class="wrap"><h2>${t.about.teamh}</h2><div class="team">${C.team.map(m=>`<figure><img src="${A}img/${esc(m.image)}" alt="${esc(m.name)}" loading="lazy"><figcaption><b>${esc(m.name)}</b><br>${esc(m.role[lang]||'')}</figcaption></figure>`).join('')}</div></div></section>`:'');
 } else if(pg==='contact'){
  title=t.meta.contact; desc=t.loc.p; cls='page';
  main=`<div class="pad">${location('h1')}</div><section class="sec ivory" id="form"><div class="wrap form-grid"><div><h2>${t.form.h}</h2><p>${t.form.warn}</p>${img('cash',800,1600,t.about.symbol,'(max-width:800px) 100vw, 40vw')}<small>${t.about.symbol}</small></div>
  <form novalidate data-form data-endpoint="${esc(C.formEndpoint)}" data-mail="${esc(C.email)}" data-subject="${esc(t.form.subject)}" data-ok="${t.form.ok}" data-opened="${t.form.opened}" data-nomail="${t.form.nomail}" data-fail="${t.form.fail}" data-invalid="${t.form.invalid}">
   <label>${t.form.name}<input name="name" required autocomplete="name"></label><label>${t.form.mail}<input name="email" type="email" required autocomplete="email" dir="ltr"></label>
   <label>${t.form.phone}<input name="phone" type="tel" autocomplete="tel" dir="ltr"></label><label>${t.form.msg}<textarea name="message" rows="5" required></textarea></label>
   <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
   <label class="check"><input type="checkbox" name="consent" required><span>${t.form.consent} <a href="${href('datenschutz')}">${t.legal.datenschutz}</a></span></label>
   <button class="btn btn-navy" type="submit"><span>${t.form.send}</span></button><p class="status" role="status" data-status></p></form></div></section>`;
 } else if(PROV.some(p=>p[2]===pg)){
  const p=PROV.find(x=>x[2]===pg), c=t.prov.items[p[0]]; title=p[1]; desc=c.d;
  main=pageHero(`<bdi>${p[1]}</bdi>`,c.d,`<div class="plate big-plate" style="--plate:${p[3]}"><img src="${A}img/logo-${p[0]}.webp" alt="${p[1]}"></div>`)
  +`<section class="sec ivory"><div class="wrap two"><div><h2>${t.prov.send}</h2><p>${c.s}</p><h3>${t.prov.need}</h3><ul class="ticks">${t.prov.needSend.map(x=>`<li>${x}</li>`).join('')}</ul></div>
  <div><h2>${t.prov.receive}</h2><p>${c.r}</p><h3>${t.prov.need}</h3><ul class="ticks">${t.prov.needRecv.map(x=>`<li>${x}</li>`).join('')}</ul><p><b>${t.prov.ref}:</b> ${c.ref}</p></div></div>
  <div class="wrap"><p class="note">${t.prov.extra} ${t.prov.note}</p><div class="actions">${btn(href('contact','location'),t.hero.b,'navy')}${btn(p[4],t.prov.official,'outline-navy','target="_blank" rel="noopener"')}</div></div></section>
  <section class="sec"><div class="wrap"><h2>${t.prov.others}</h2><div class="others">${PROV.filter(x=>x!==p).map(x=>`<a href="${href(x[2])}" class="plate" style="--plate:${x[3]}"><img src="${A}img/logo-${x[0]}.webp" alt="${x[1]}" loading="lazy"></a>`).join('')}</div></div></section>`;
 } else {
  title=t.legal[pg]; desc=title;
  const body=pg==='cookies'?`<p>${t.legal.ck.intro}</p><form data-consent data-saved="${t.legal.ck.saved}"><label class="check"><input type="checkbox" checked disabled><span><b>${t.legal.ck.need}</b><br>${t.legal.ck.needD}</span></label><label class="check"><input type="checkbox" name="maps"><span><b>${t.legal.ck.map}</b><br>${t.legal.ck.mapD}</span></label><button class="btn btn-navy"><span>${t.legal.ck.save}</span></button><p class="status" role="status" data-status></p></form>`
   :`<p class="draft">${t.legal.draft}</p>`+legal(lang,P,C)[pg];
  main=pageHero(title)+`<section class="sec ivory"><div class="wrap prose">${body}</div></section>`;
 }

 const full=`${title} | NEXORA${C.city&&pg==='index'?' '+esc(C.city):''}`;
 const url=(l,p)=>C.siteUrl.replace(/\/$/,'')+'/'+file(l,p).replace(/index\.html$/,'');
 const seo=C.siteUrl?`<link rel="canonical" href="${url(lang,pg)}">${LANGS.map(l=>`<link rel="alternate" hreflang="${l}" href="${url(l,pg)}">`).join('')}<link rel="alternate" hreflang="x-default" href="${url('de',pg)}"><meta property="og:url" content="${url(lang,pg)}"><meta property="og:image" content="${C.siteUrl.replace(/\/$/,'')}/assets/img/earth-poster.webp">`:'';
 const ld=pg==='index'&&C.businessName&&C.street&&C.city?`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'LocalBusiness',name:C.businessName,telephone:C.phone||undefined,email:C.email||undefined,url:C.siteUrl||undefined,address:{'@type':'PostalAddress',streetAddress:C.street,postalCode:C.postalCode,addressLocality:C.city,addressCountry:'DE'}}).replace(/</g,'\\u003c')}</script>`:'';
 return `<!doctype html>
<html lang="${lang}" dir="${t.dir}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${full}</title><meta name="description" content="${esc(desc)}"><meta name="theme-color" content="#081321">
<meta property="og:title" content="${full}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="website">${seo}
<link rel="icon" href="${A}img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${A}fonts/${lang==='ar'?'cairo-arabic':'inter-latin'}-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${A}styles.css">${ld}
<script>document.documentElement.classList.add('js')</script></head>
<body class="${cls}">${header}<main id="main">${main}</main>${footer}
<script src="${A}app.js" defer></script></body></html>`;
}

fs.rmSync(OUT,{recursive:true,force:true}); fs.cpSync('public',OUT,{recursive:true});
for(const l of LANGS){fs.mkdirSync(path.join(OUT,l==='de'?'':l),{recursive:true});for(const p of PAGES)fs.writeFileSync(path.join(OUT,file(l,p)),render(l,p));}
fs.copyFileSync('src/styles.css',OUT+'/assets/styles.css');
require('esbuild').buildSync({entryPoints:['src/main.js'],bundle:true,minify:true,format:'iife',outfile:OUT+'/assets/app.js',target:'es2020'});
fs.writeFileSync(OUT+'/assets/img/favicon.svg',logo.replace('class="mark"','xmlns="http://www.w3.org/2000/svg" style="color:#C6A15B;background:#081321"'));
const base=C.siteUrl.replace(/\/$/,'');
fs.writeFileSync(OUT+'/robots.txt',`User-agent: *\nAllow: /\n${base?`Sitemap: ${base}/sitemap.xml\n`:''}`);
const B=base||'https://REPLACE-WITH-YOUR-DOMAIN';
fs.writeFileSync(OUT+'/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${LANGS.flatMap(l=>PAGES.map(p=>`<url><loc>${B}/${file(l,p).replace(/index\.html$/,'')}</loc></url>`)).join('\n')}\n</urlset>\n`);
console.log('built',LANGS.length*PAGES.length,'pages ->',OUT);
