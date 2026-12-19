(() => {
 const body=document.querySelector('.article .body'); if(!body) return;
 const blocks=[...body.children].filter(e=>e.tagName==='P'||e.tagName==='UL'||e.tagName==='OL'); if(blocks.length<3)return;
 const box=document.createElement('section'); box.className='cta article-inline-invite'; box.setAttribute('aria-label','Первая встреча');
 box.innerHTML='<div><h2>Можно разобраться вместе</h2><p>Первая встреча бесплатно · 60 минут · онлайн.</p></div><div><button type="button" class="btn">Записаться на знакомство</button></div>';
 box.querySelector('button').addEventListener('click',()=>document.querySelector('.cta [data-book="intro"]').click());
 blocks[Math.floor(blocks.length/2)].after(box);
})();
