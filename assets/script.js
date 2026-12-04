// Altere este endereço antes de publicar a versão final.
const DESTINATION_EMAIL = 'catalogo@empresa.pt';
const searchInput = document.getElementById('search');
const cards = [...document.querySelectorAll('.product-card')];
const filterButtons = [...document.querySelectorAll('.filter')];
let activeFilter = 'all';
function filterProducts(){
  const term = searchInput.value.trim().toLocaleLowerCase('pt-PT'); let visible = 0;
  cards.forEach(card => {const matchesCategory = activeFilter === 'all' || card.dataset.category === activeFilter; const matchesText = card.dataset.name.toLocaleLowerCase('pt-PT').includes(term) || card.textContent.toLocaleLowerCase('pt-PT').includes(term); const show = matchesCategory && matchesText; card.hidden = !show; if(show) visible++;});
  document.getElementById('no-results').hidden = visible !== 0;
}
searchInput.addEventListener('input', filterProducts);
filterButtons.forEach(btn => btn.addEventListener('click', () => {activeFilter=btn.dataset.filter;filterButtons.forEach(b=>b.classList.toggle('active',b===btn));filterProducts();}));
const dialog = document.getElementById('request-dialog');
const selected = document.getElementById('selected-product');
document.querySelectorAll('.request').forEach(btn => btn.addEventListener('click',()=>{selected.textContent=btn.dataset.product;dialog.showModal();}));
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
document.getElementById('request-form').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget);const subject=`Pedido de ficha técnica — ${selected.textContent}`;const body=[`Produto: ${selected.textContent}`,`Nome: ${f.get('name')}`,`Email: ${f.get('email')}`,`Empresa: ${f.get('company')||''}`,`Mensagem: ${f.get('message')||''}`].join('\n');window.location.href=`mailto:${DESTINATION_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;dialog.close();});
document.getElementById('contact-form').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget);const subject=f.get('subject')||'Pedido de contacto';const body=[`Nome: ${f.get('name')}`,`Email: ${f.get('email')}`,`Mensagem: ${f.get('message')}`].join('\n');window.location.href=`mailto:${DESTINATION_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;});
const toggle=document.querySelector('.menu-toggle');const menu=document.querySelector('.menu');toggle.addEventListener('click',()=>{const open=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.remove('open')));
