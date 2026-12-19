/* Shared script for inner pages: menus, reveals, contact dialog. */
{
const $=id=>document.getElementById(id);
const ROOT=document.body.dataset.root||'';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const I={
 crm:'<path d="M16 19v-1a4 4 0 00-8 0v1M12 11a3 3 0 100-6 3 3 0 000 6zM20 19v-1a3 3 0 00-2-2.8M17 5.2a3 3 0 010 5.6"/>',
 auto:'<path d="M4 12a8 8 0 0114-5l2 2M20 4v5h-5M20 12a8 8 0 01-14 5l-2-2M4 20v-5h5"/>',
 erp:'<path d="M3 7l9-4 9 4-9 4zM3 7v10l9 4 9-4V7M12 11v10"/>',
 plug:'<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
 web:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18"/>',
 form:'<path d="M4 4h16l-6 8v6l-4 2v-8z"/>',
 dev:'<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13 5l-2 14"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>'
};
const ic=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[k]||I.web}</svg>`;
const SV={odoo:[['crm','CRM & sales automation','Pipelines and follow-ups in Odoo CRM'],['erp','Odoo ERP implementation','Sales, stock, POS and accounting'],['dev','Customization & development','Custom modules where standard Odoo falls short'],['auto','Process automation','Approvals, reminders and handoffs that run themselves'],['web','Odoo websites & eCommerce','Sites and stores on the same system as your stock'],['plug','Integrations & migration','Connect tools, move data cleanly']],
 ghl:[['crm','CRM & pipeline setup','Pipelines, opportunities and smart lists'],['auto','Workflows & marketing automation','Nurture, SMS and email on autopilot'],['form','Funnels & landing pages','Pages and forms that turn visits into leads'],['web','GoHighLevel websites','Business sites built to capture leads'],['cal','Calendars & booking','Appointments that book and remind themselves'],['plug','Integrations & migration','Connect tools, move data cleanly']]};
const IND=['Manufacturing','Construction & engineering','Trading & distribution','Oil & gas','Logistics & transportation','Retail & hospitality','Healthcare','Professional services','eCommerce & online retail','Wholesale & dealer networks','Home & building products','Textiles & fashion'];
const IT=['Production planning, bills of materials and inventory.','Job costing, procurement and subcontractors.','Purchasing, stock control and invoicing.','Vendor management, spare parts and asset records.','Shipment tracking and customer portals.','Point of sale, inventory and online ordering.','Scheduling, supplies and billing workflows.','CRM, projects, timesheets and invoicing.','Online stores connected to stock, payments and fulfilment.','Dealer portals, trade pricing and B2B ordering.','Quotes, product catalogues and order workflows.','Product ranges, variants and stock across channels.'];
const SLUGS={"odoo": ["odoo-crm-sales-automation", "odoo-erp-implementation", "odoo-customization-development", "odoo-process-automation", "odoo-websites-ecommerce", "odoo-integrations-migration"], "ghl": ["gohighlevel-crm-pipeline-setup", "gohighlevel-workflows-automation", "gohighlevel-funnels-landing-pages", "gohighlevel-websites", "gohighlevel-calendars-booking", "gohighlevel-integrations-migration"]};
const svA=(pl)=>SV[pl].map(([k,t,m],i)=>`<li><a href="${ROOT}services/${SLUGS[pl][i]}.html"><i>${ic(k)}</i><span><b>${t}</b><small>${m}</small></span></a></li>`).join('');
if($('mSv1')){$('mSv1').innerHTML=svA('odoo');$('mSv2').innerHTML=svA('ghl')}
const ISL=["manufacturing", "construction-engineering", "trading-distribution", "oil-gas", "logistics-transportation", "retail-hospitality", "healthcare", "professional-services", "ecommerce-online-retail", "wholesale-dealer-networks", "home-building-products", "textiles-fashion"];
if($('mInL'))$('mInL').innerHTML=IND.map((n,i)=>`<li><a href="${ROOT}industries/${ISL[i]}.html"><i>${ic('erp')}</i><span><b>${n}</b><small>${IT[i]}</small></span></a></li>`).join('');
if($('mmS'))$('mmS').innerHTML=['odoo','ghl'].map(pl=>`<p style="margin:8px 0 2px;font:italic 500 1.2rem var(--sf);color:var(--blue)">On ${pl==='odoo'?'Odoo':'GoHighLevel'}</p>`+SV[pl].map(([,t],i)=>`<a href="${ROOT}services/${SLUGS[pl][i]}.html">${t}</a>`).join('')).join('');
if($('mmI'))$('mmI').innerHTML=IND.map((n,i)=>`<a href="${ROOT}industries/${ISL[i]}.html">${n}</a>`).join('');
const art=$('mArt');if(art)art.closest('.ar').remove();
/* menus */
const mb=[...document.querySelectorAll('.nl button[data-m]')];let mt;
const openMega=id=>mb.forEach(b=>{const o=b.dataset.m===id;b.setAttribute('aria-expanded',o);$(b.dataset.m).classList.toggle('open',o)});
mb.forEach(b=>{b.addEventListener('click',()=>{const o=b.getAttribute('aria-expanded')==='true';openMega(o&&Date.now()-(b._t||0)>600?null:b.dataset.m)});b.addEventListener('mouseenter',()=>{clearTimeout(mt);if(b.getAttribute('aria-expanded')!=='true')b._t=Date.now();openMega(b.dataset.m)})});
$('nav').addEventListener('mouseleave',()=>{mt=setTimeout(()=>openMega(null),220)});
$('nav').addEventListener('mouseenter',()=>clearTimeout(mt));
const mm=$('mm'),closeMM=()=>{mm.classList.remove('open');$('burger').setAttribute('aria-expanded','false')};
$('burger').addEventListener('click',()=>{mm.classList.add('open');$('burger').setAttribute('aria-expanded','true')});
$('mmx').addEventListener('click',closeMM);
addEventListener('keydown',e=>{if(e.key==='Escape'){openMega(null);closeMM()}});
document.addEventListener('click',e=>{if(!e.target.closest('.nav'))openMega(null);if(e.target.closest('[data-close]')){openMega(null);closeMM()}});
/* split headings + reveal */
document.querySelectorAll('[data-sp]').forEach(h=>{h.setAttribute('aria-label',h.textContent.replace(/\s+/g,' ').trim());let n=0;[...h.childNodes].forEach(nd=>{if(nd.nodeType===3){const f=document.createDocumentFragment();nd.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(' ');return}const wd=document.createElement('span');wd.className='wd';wd.setAttribute('aria-hidden','true');[...w].forEach(c=>{const ch=document.createElement('span');ch.className='ch';ch.style.setProperty('--i',n++);ch.textContent=c;wd.append(ch)});f.append(wd)});nd.replaceWith(f)}else if(nd.nodeType===1)nd.setAttribute('aria-hidden','true')})});
const rvs=document.querySelectorAll('[data-sp],.eb,.rv,.pop');
if(reduce||!('IntersectionObserver' in window))rvs.forEach(e=>e.classList.add('in'));
else{const ro=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');ro.unobserve(en.target)}}),{threshold:.12,rootMargin:'0px 0px -5% 0px'});rvs.forEach(e=>ro.observe(e))}
/* contact dialog */
const dlg=$('dlg');

function ghlFail(){const w=document.getElementById('inline-DqO753s1Er2dRjMrIY2D');if(w)w.parentNode.classList.add('fail')}
function wireTalk(){document.querySelectorAll('a[href="#start"],a[href$="index.html#start"]').forEach(a=>{if(a.id==='startw'||a.dataset.open!==undefined)return;a.addEventListener('click',e=>{e.preventDefault();const m=document.getElementById('mm');if(m)m.classList.remove('open');openDlg(a.closest('.cta,.cs-cta')?undefined:'Not sure yet')})})}
document.addEventListener('click',e=>{const b=e.target.closest('#fbcopy');if(!b)return;const done=()=>{b.textContent='Copied';b.classList.add('done');setTimeout(()=>{b.textContent='Copy email';b.classList.remove('done')},2000)};try{navigator.clipboard.writeText('chasehunters798@gmail.com').then(done,()=>{getSelection().selectAllChildren(document.getElementById('fbmail'));b.textContent='Selected, press Ctrl+C'})}catch(err){getSelection().selectAllChildren(document.getElementById('fbmail'))}});
const GHF='https://api.leadconnectorhq.com/widget/form/DqO753s1Er2dRjMrIY2D';
function ghlForm(need){const f=document.getElementById('inline-DqO753s1Er2dRjMrIY2D');if(!f)return;if(window.top!==window.self){ghlFail();return}const u=GHF+'?message='+encodeURIComponent('Interested in: '+need+'\n\n')+(/odoo/i.test(need)&&!/gohighlevel/i.test(need)?'&platform=Odoo':/gohighlevel/i.test(need)&&!/odoo/i.test(need)?'&platform=GoHighLevel':'');if(f.dataset.need!==need){f.dataset.need=need;f.src=u;clearTimeout(window.__ghlT);window.__ghlT=setTimeout(()=>{if(!window.__ghlOk)ghlFail()},6000)}if(!window.__ghlMsg){window.__ghlMsg=1;addEventListener('message',e=>{if(/leadconnectorhq\.com|msgsndr\.com/.test(e.origin)){window.__ghlOk=1;const w=document.getElementById('inline-DqO753s1Er2dRjMrIY2D').parentNode;w.classList.remove('fail');w.classList.add('ready')}})}if(!window.__ghlEmbed){window.__ghlEmbed=1;const s=document.createElement('script');s.src='https://link.msgsndr.com/js/form_embed.js';s.async=true;document.body.appendChild(s)}}
window.openDlg=need=>{need=need||'Not sure yet';$('needs').textContent=/^not sure/i.test(need)?'':'Interested in: '+need;ghlForm(need);try{dlg.showModal()}catch(err){dlg.setAttribute('open','')}$('cl').focus()};
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();openDlg(b.dataset.open)}));
$('cl').addEventListener('click',()=>dlg.close());wireTalk();
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
const yr=$('yr');if(yr)yr.textContent=new Date().getFullYear();
/* screenshot lightbox */
const lb=$('lb');
if(lb){document.addEventListener('click',e=>{const a=e.target.closest('[data-zoom]');if(!a)return;e.preventDefault();lb.querySelector('img').src=a.dataset.zoom;lb.querySelector('img').alt=a.querySelector('img')?.alt||'';lb.querySelector('p').textContent=a.dataset.cap||'';try{lb.showModal()}catch(err){lb.setAttribute('open','')}});lb.addEventListener('click',()=>lb.close())}
}
