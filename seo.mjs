/** Generate crawlable pages after the normal Vite build. Run via npm run build. */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createServer } from 'vite';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';

const origin = 'https://grednow.online';
const app = 'https://play.google.com/store/apps/details?id=com.gredapp.mobile';
const areas = ['Kaloor', 'Kakkanad', 'Edappally', 'Marine Drive', 'Thoppumpady', 'Ernakulam'];
const organization = {
  '@type': 'Organization', '@id': `${origin}/#organization`, name: 'GRED', url: `${origin}/`,
  logo: `${origin}/gred-logo.png`, email: 'storegred@gmail.com',
  sameAs: ['https://www.instagram.com/gred.now/', 'https://x.com/Gred_now', 'https://www.linkedin.com/company/gredstore/', 'https://www.facebook.com/share/1BVx62pvSJ/']
};
const website = {'@type':'WebSite','@id':`${origin}/#website`,name:'GRED',url:`${origin}/`,publisher:{'@id':organization['@id']},inLanguage:'en-IN'};
const services = [
  {
    slug:'cleaning-services-kochi', name:'Deep cleaning', heading:'Home & deep cleaning services in Kochi',
    title:'Home Cleaning Services in Kochi | GRED',
    description:'Book deep cleaning for your home in Kochi and Ernakulam with GRED. Check local availability, choose your service and book in the GRED app.',
    intro:'Looking for a cleaner home in Kochi? GRED is a service marketplace that connects households with local deep cleaning service providers. Open the app to explore available cleaning options and select a booking that suits your home.',
    guidance:[['Choose the cleaning you need','Check the deep cleaning options in the app and select the one that matches your home and the areas you want cleaned.'],['Check what is included','Before booking, review the service description, included tasks, estimated pricing and availability. For specific surfaces, stains or delicate items, check the scope with your provider.'],['Prepare for your booking','Clear personal and fragile items from the areas to be cleaned, and share any access or surface-care requirements with the provider.']],
    faqs:[['Can I book home cleaning in Ernakulam?','GRED lists deep cleaning in Ernakulam and the Kochi areas below. Check your address in the app for current availability.'],['Where can I see cleaning charges?','Review the service options and applicable estimate in the GRED app before confirming your booking.'],['Can I choose a time?','Check the available booking options and time slots in the app. Availability may vary by location and provider.']]
  },
  {
    slug:'pest-control-kochi', name:'Pest control', heading:'Pest control services in Kochi',
    title:'Pest Control Services in Kochi | GRED',
    description:'Explore pest control services in Kochi and Ernakulam with GRED. Check availability and book through the GRED app.',
    intro:'If you need help with a pest problem at home, GRED connects households in Kochi with local pest control providers. Check the available service options for your address in the app.',
    guidance:[['Describe the problem','Identify where you have noticed pests and share those details when choosing a service.'],['Review the treatment scope','Ask the provider what treatment is included, whether preparation is required and when the treated area can be used again.'],['Confirm before booking','Check availability, pricing and any provider instructions in the app before confirming. Follow provider safety instructions for children, pets and food.']],
    faqs:[['Does GRED offer pest control in Kakkanad?','Kakkanad is among the listed service areas. Enter your address in the GRED app to confirm current availability.'],['Can I see pest control prices before booking?','Check the applicable service estimate and details in the app before confirming.'],['What should I tell my pest control provider?','Describe the affected areas, any previous treatments, and whether children or pets are present so the provider can advise on preparation.']]
  },
  {
    slug:'ac-maintenance-kochi', name:'AC maintenance', heading:'AC maintenance & servicing in Kochi',
    title:'AC Service & Maintenance in Kochi | GRED',
    description:'Find AC maintenance services in Kochi and Ernakulam through GRED. Explore service options, check availability and book in the app.',
    intro:'Keep your AC maintenance on track with GRED. The platform connects households in Kochi with local service providers for available AC maintenance appointments.',
    guidance:[['Check your AC details','Know the type, brand and model of your AC where possible. Note any symptoms such as reduced cooling, unusual noise or water leakage.'],['Review the maintenance option','Read the scope of the service before booking. Additional repair or replacement work may have different requirements; clarify the scope with the provider.'],['Plan your appointment','Check service availability at your address and choose an available booking option in the app.']],
    faqs:[['Is AC maintenance available in Edappally?','Edappally is among GRED’s listed service areas. Check the app for availability at your address.'],['Does maintenance include repairs?','Review the specific service listed in the app and clarify additional work with the provider before confirming.'],['How do I check AC service pricing?','Select the relevant service option in the GRED app to review the available price information.']]
  },
  {
    slug:'ac-installation-kochi', name:'AC installation', heading:'AC installation services in Kochi',
    title:'AC Installation in Kochi & Ernakulam | GRED',
    description:'Book available AC installation services in Kochi and Ernakulam through GRED. Check requirements, local availability and booking options in the app.',
    intro:'Installing a new AC in your home? GRED helps you find local providers for available AC installation services in Kochi and Ernakulam. Explore options in the app and confirm what your installation requires.',
    guidance:[['Know your AC type','Have the model and installation instructions available, and let the provider know whether it is a new installation or an existing unit being moved.'],['Discuss installation requirements','Check whether the proposed location, electrical supply, access and any additional material are suitable with the provider.'],['Confirm service details','Review the included installation work and estimate in the app, and clarify any additional materials or work before confirming.']],
    faqs:[['How can I book AC installation near me?','Open GRED, enter your service address, choose AC installation and review available booking options.'],['Are extra materials included?','Check the specific service description and confirm any extra materials or requirements with the provider before booking.'],['Is AC installation available in Kaloor?','Kaloor is listed in GRED’s service area. Check availability for your exact address in the app.']]
  }
];
const escape = str => String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const schema = value => `<script type="application/ld+json">${JSON.stringify(value).replaceAll('<','\\u003c')}</script>`;
const url = service => `${origin}/${service.slug}/`;
const serviceSchema = service => ({'@type':'Service','@id':`${url(service)}#service`,name:service.name,serviceType:service.name,description:service.description,url:url(service),broker:{'@id':organization['@id']},areaServed:[{'@type':'City',name:'Kochi'},{'@type':'AdministrativeArea',name:'Ernakulam'},...areas.slice(0,-1).map(name=>({'@type':'Place',name}))]});
const css = `
:root{color-scheme:light;--ink:#111827;--muted:#465160;--amber:#ffb200;--border:#e6e8eb;--panel:#f8fafc}*{box-sizing:border-box}body{margin:0;font-family:Outfit,system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:var(--ink);line-height:1.65;background:white}a{color:inherit}a:focus-visible{outline:3px solid #995d00;outline-offset:4px}header{border-bottom:1px solid var(--border)}.wrap{width:min(100% - 36px,1040px);margin:auto}.header-row{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:74px}.brand{font-weight:900;font-size:1.7rem;text-decoration:none;letter-spacing:-1.5px}.brand span{color:#ba8000}.header-row nav{display:flex;gap:18px;flex-wrap:wrap}.header-row nav a{text-decoration:none;font-weight:600;font-size:.95rem}.crumb{font-size:.9rem;color:var(--muted);margin:24px 0}.hero{background:#fff8e6;padding:clamp(25px,5vw,54px);border:1px solid #ffe3a2;border-radius:24px}.hero h1{font-size:clamp(2rem,5vw,3.5rem);line-height:1.12;letter-spacing:-.04em;margin:0 0 20px}.hero p{max-width:720px;color:var(--muted);font-size:1.1rem}.btn{display:inline-flex;align-items:center;justify-content:center;background:var(--amber);color:#151515;padding:13px 21px;border-radius:12px;text-decoration:none;font-weight:750;min-height:48px}.note{font-size:.9rem;margin:14px 0 0}.section{padding:36px 0;border-bottom:1px solid var(--border)}h2{font-size:clamp(1.5rem,3vw,2rem);line-height:1.25;margin:0 0 18px}h3{font-size:1.13rem;margin:0 0 6px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,235px),1fr));gap:14px}.card{background:var(--panel);border:1px solid var(--border);border-radius:14px;padding:20px}.card p{margin:0;color:var(--muted)}.areas,.other{display:flex;flex-wrap:wrap;gap:9px;list-style:none;padding:0}.areas li,.other a{border:1px solid var(--border);border-radius:999px;padding:8px 13px;color:var(--ink);background:white}.other a{text-decoration:none;font-weight:600}.other a:hover{border-color:var(--amber)}details{border-bottom:1px solid var(--border);padding:14px 0}summary{cursor:pointer;font-weight:650}details p{color:var(--muted);margin:8px 0 4px}footer{padding:24px 0 36px;color:var(--muted);display:flex;gap:16px;flex-wrap:wrap;font-size:.95rem}footer a{text-decoration:underline}@media(max-width:480px){.header-row nav{gap:10px}.wrap{width:calc(100% - 28px)}.hero{padding:24px}.btn{width:100%}}
`;
function servicePage(service){
 const pageUrl=url(service);
 const graph={'@context':'https://schema.org','@graph':[organization,website,serviceSchema(service),{'@type':'WebPage','@id':`${pageUrl}#webpage`,url:pageUrl,name:service.heading,description:service.description,isPartOf:{'@id':website['@id']},mainEntity:{'@id':`${pageUrl}#service`},inLanguage:'en-IN'},{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'GRED',item:`${origin}/`},{'@type':'ListItem',position:2,name:service.name,item:pageUrl}]}]};
 return `<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(service.title)}</title><meta name="description" content="${escape(service.description)}"><link rel="canonical" href="${pageUrl}"><meta name="robots" content="index, follow, max-image-preview:large"><meta property="og:site_name" content="GRED"><meta property="og:type" content="website"><meta property="og:title" content="${escape(service.title)}"><meta property="og:description" content="${escape(service.description)}"><meta property="og:url" content="${pageUrl}"><meta property="og:image" content="${origin}/gred-logo.png"><meta property="og:locale" content="en_IN"><meta name="twitter:card" content="summary"><meta name="twitter:image" content="${origin}/gred-logo.png"><link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png">${schema(graph)}<style>${css}</style></head><body><header><div class="wrap header-row"><a href="/" class="brand" aria-label="GRED home">GRE<span>D</span></a><nav aria-label="Primary navigation"><a href="/#services">All services</a><a href="${app}">Get the app</a></nav></div></header><main class="wrap"><nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> / ${escape(service.name)}</nav><section class="hero"><h1>${escape(service.heading)}</h1><p>${escape(service.intro)}</p><a class="btn" href="${app}">Book ${escape(service.name.toLowerCase())} in the GRED app</a><p class="note">Available on Google Play. Check your address and service details before confirming.</p></section><section class="section"><h2>Before you book</h2><div class="grid">${service.guidance.map(([h,p])=>`<article class="card"><h3>${escape(h)}</h3><p>${escape(p)}</p></article>`).join('')}</div></section><section class="section"><h2>Areas served</h2><p>GRED lists these service areas in Kochi and Ernakulam. Availability may vary by address and provider.</p><ul class="areas">${areas.map(a=>`<li>${escape(a)}</li>`).join('')}</ul></section><section class="section"><h2>Frequently asked questions</h2>${service.faqs.map(([q,a])=>`<details><summary>${escape(q)}</summary><p>${escape(a)}</p></details>`).join('')}</section><section class="section"><h2>Other home services by GRED</h2><div class="other">${services.filter(s=>s!==service).map(s=>`<a href="/${s.slug}/">${escape(s.name)} in Kochi</a>`).join('')}</div></section></main><footer class="wrap"><a href="/">GRED home</a><a href="mailto:storegred@gmail.com">Contact GRED</a><a href="/privacy-policy/">Privacy policy</a><a href="/terms-of-service/">Terms of service</a></footer></body></html>`;
}

// Render the same actual homepage React tree into its built HTML. The existing
// createRoot client mount still runs normally, preserving interactions/animations.
const server = await createServer({server:{middlewareMode:true,hmr:false},appType:'custom'});
let markup;
try {
 const { default: HomeApp } = await server.ssrLoadModule('/src/pages/index/HomeApp.jsx');
 markup = renderToString(createElement(HomeApp));
} finally { await server.close(); }
let home = await readFile('dist/index.html','utf8');
if(!home.includes('<div id="root"></div>')) throw new Error('Homepage root was not found; refusing to publish incomplete SEO output');
home = home.replace('<div id="root"></div>',()=>`<div id="root">${markup}</div>`);
home = home.replace('</head>',()=>`${schema({'@context':'https://schema.org','@graph':[organization,website,{'@type':'WebPage','@id':`${origin}/#webpage`,url:`${origin}/`,name:'GRED | Cleaning & Home Services in Kochi, Ernakulam',isPartOf:{'@id':website['@id']},about:{'@id':organization['@id']},inLanguage:'en-IN'},...services.map(serviceSchema)]})}<noscript><style>.scroll-reveal,.hero-left,.hero-right{opacity:1!important;transform:none!important}.scroll-reveal *{opacity:1!important}</style></noscript></head>`);
await writeFile('dist/index.html',home);
for(const service of services){const dir=join('dist',service.slug);await mkdir(dir,{recursive:true});await writeFile(join(dir,'index.html'),servicePage(service));}

// Add unique metadata to informational routes; never index confirmation pages.
const info = {
 'provider':'Join GRED as a local home service provider in Kochi and Ernakulam. Learn about becoming a GRED partner.',
 'invest':'Learn about GRED and its hyperlocal home services marketplace in Kerala.',
 'privacy-policy':'Read the GRED user privacy policy.', 'terms-of-service':'Read the GRED user terms of service.',
 'provider-privacy-policy':'Read the GRED provider privacy policy.', 'provider-terms-of-service':'Read the GRED provider terms and conditions.'
};
const excluded = ['delete-data','delete-data-success','invest-success','provider-thankyou','thankyou'];
for(const [slug,description] of [...Object.entries(info),...excluded.map(s=>[s,null])]){
 const pathname=join('dist',slug,'index.html');let page=await readFile(pathname,'utf8');
 const tags=`<link rel="canonical" href="${origin}/${slug}/">${description?`<meta name="description" content="${escape(description)}">`:'<meta name="robots" content="noindex, follow">'}`;
 page=page.replace('</head>',()=>`${tags}</head>`);await writeFile(pathname,page);
}
const indexed=['/',...Object.keys(info).map(s=>`/${s}/`),...services.map(s=>`/${s.slug}/`)];
await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexed.map(p=>`  <url><loc>${origin}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`SEO: prerendered homepage, generated ${services.length} service pages and ${indexed.length} sitemap URLs.`);
