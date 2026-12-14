const grid=document.getElementById('proxyGrid');
const search=document.getElementById('search');
const filter=document.getElementById('typeFilter');
let proxies=[];
document.getElementById('year').textContent=new Date().getFullYear();
document.getElementById('menuBtn').addEventListener('click',()=>document.getElementById('nav').classList.toggle('open'));
document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>document.getElementById('nav').classList.remove('open')));
function render(){
  const q=search.value.trim().toLowerCase(), type=filter.value;
  const rows=proxies.filter(p=>(type==='all'||p.type===type)&&[p.name,p.type,p.host,p.note].join(' ').toLowerCase().includes(q));
  grid.innerHTML='';
  if(!rows.length){grid.innerHTML='<div class="empty">Không tìm thấy proxy phù hợp.</div>';return;}
  rows.forEach(p=>{
    const card=document.createElement('article');card.className='proxy-card';
    const title=document.createElement('h3');title.textContent=p.name;
    const meta=document.createElement('div');meta.className='proxy-meta';
    [p.type,p.region||'Chưa rõ khu vực',p.status||'Chưa xác minh'].forEach(v=>{const s=document.createElement('span');s.className='chip';s.textContent=v;meta.appendChild(s)});
    const host=document.createElement('div');host.className='proxy-host';host.textContent=p.host;
    card.append(title,meta,host);grid.appendChild(card);
  });
}
search.addEventListener('input',render);filter.addEventListener('change',render);
fetch('data/proxies.json').then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}).then(data=>{
  proxies=Array.isArray(data.proxies)?data.proxies:[];
  document.getElementById('proxyCount').textContent=proxies.length;
  document.getElementById('updated').textContent='Cập nhật: '+(data.updated||'chưa xác định');
  render();
}).catch(()=>{grid.innerHTML='<div class="empty">Không tải được data/proxies.json. Kiểm tra file trong repository.</div>'});
