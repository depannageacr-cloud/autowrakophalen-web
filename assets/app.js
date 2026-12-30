const $=s=>document.querySelector(s);
const menu=$('.menu'),nav=$('#navigation');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));menu.setAttribute('aria-label',open?'Menu openen':'Menu sluiten');nav.classList.toggle('open',!open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Menu openen');nav.classList.remove('open')}));
function scrollForm(field){$('#aanvraag').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});field.focus({preventScroll:true})}
document.querySelectorAll('[data-town]').forEach(b=>b.addEventListener('click',()=>{$('#town').value=b.dataset.town;scrollForm($('#town'))}));
const vehicle=$('#vehicle'),fleet=$('#fleet-fields');
function updateFleet(){const multiple=vehicle.value==='Meerdere voertuigen / wagenpark';fleet.hidden=!multiple;$('#count').required=multiple;$('#make-label').textContent=multiple?'Merken / modellen':'Merk en model';$('#make').placeholder=multiple?'Bijv. 3 personenwagens, 1 bestelwagen':'Bijv. VW Golf'}
vehicle.addEventListener('change',updateFleet);updateFleet();
document.querySelectorAll('[data-vehicle]').forEach(b=>b.addEventListener('click',()=>{vehicle.value=b.dataset.vehicle;updateFleet();scrollForm(vehicle)}));
$('#photo').addEventListener('change',e=>{const files=Array.from(e.target.files);$('#file-name').textContent=files.length?files.length+' foto'+(files.length===1?'':'’s')+' geselecteerd':'Optioneel · foto’s worden niet verzonden in dit voorbeeld'});
const dialog=$('#contact-dialog');function contact(kind){const cfg=window.siteContact||{};if(cfg.ready&&kind==='Bellen'&&cfg.phone){location.href='tel:'+cfg.phone;return}if(cfg.ready&&kind==='WhatsApp'&&cfg.whatsapp){location.href='https://wa.me/'+cfg.whatsapp.replace(/\D/g,'');return}$('#dialog-title').textContent=kind;$('#dialog-text').textContent=kind==='Bellen'?'Het definitieve telefoonnummer is nog niet gekoppeld. In de live versie start deze knop rechtstreeks een telefoongesprek.':'Het WhatsApp-nummer is nog niet gekoppeld. In de live versie kan je rechtstreeks een bericht met foto’s versturen.';dialog.showModal()}
document.querySelectorAll('.demo-call').forEach(b=>b.addEventListener('click',()=>contact('Bellen')));
document.querySelectorAll('.demo-whatsapp').forEach(b=>b.addEventListener('click',()=>contact('WhatsApp')));
$('.close').addEventListener('click',()=>dialog.close());$('#dialog-link').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
$('#request-form').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.target);const result=$('#form-result');result.hidden=false;const cfg=window.siteContact||{};if(cfg.ready){const fields=Array.from(d.entries()).filter(([k,v])=>typeof v==='string'&&v.trim());const body='Aanvraag '+location.hostname+'\n'+fields.map(([k,v])=>k+': '+v).join('\n');result.textContent='Je aanvraag staat klaar. Kies hoe je ze wilt versturen. Voeg geselecteerde foto’s opnieuw toe in je e-mail of WhatsApp.';const actions=document.createElement('div');actions.className='contact-delivery';function link(label,href){const a=document.createElement('a');a.textContent=label;a.href=href;a.className='btn solid';actions.append(a)}if(cfg.email)link('Open e-mail','mailto:'+cfg.email+'?subject='+encodeURIComponent('Ophaling aanvragen')+'&body='+encodeURIComponent(body));if(cfg.whatsapp)link('Open WhatsApp','https://wa.me/'+cfg.whatsapp.replace(/\D/g,'')+'?text='+encodeURIComponent(body));result.append(actions);return}result.textContent='Voorbeeldaanvraag voorbereid:\n'+d.get('vehicle')+'\n'+d.get('make')+(d.get('year')?' · '+d.get('year'):'')+(!fleet.hidden?' · '+d.get('count')+' voertuigen':'')+'\nRijdt nog: '+d.get('condition')+'\nLocatie: '+d.get('town')+'\nTelefoon: '+d.get('phone')+'\n\nEr is niets verzonden of opgeslagen.'});
// Contact targets are configured separately for each site.
const siteContact=window.siteContact||{};
const params=new URLSearchParams(location.search);
if(params.has('town')&&$('#town'))$('#town').value=params.get('town');
if(params.has('selection')){
 const wanted=params.get('selection');
 const selects=[$('#material'),$('#service'),$('#vehicle')].filter(Boolean);
 for(const select of selects){if(Array.from(select.options).some(o=>o.value===wanted)){select.value=wanted;select.dispatchEvent(new Event('change'));break}}
}
