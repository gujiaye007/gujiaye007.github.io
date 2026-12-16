const $ = s => document.querySelector(s);
const cards = [...document.querySelectorAll('.card')];
const bg = $('#bg'), player = $('#player'), video = $('video');
bg.volume = .35;
function updateSound(){
  const on = !bg.paused;
  for(const el of [$('#sound'),$('#listen')]) el.setAttribute('aria-pressed', String(on));
  $('#soundtext').textContent = on ? '声音开' : '声音关';
  $('#listen').firstChild.textContent = on ? '暂停背景音乐 ' : '听听江边的声音 ';
}
function startSound(){
  bg.play().catch(()=>{ $('#soundtext').textContent='重试'; });
}
bg.onplay = bg.onpause = updateSound;
$('#sound').onclick = $('#listen').onclick = ()=> bg.paused ? startSound() : bg.pause();
updateSound();
const tabs = document.querySelectorAll('.tabs button');
tabs.forEach((tab,i)=>tab.onclick=()=>{
  tabs.forEach(t=>t.setAttribute('aria-pressed',String(t===tab)));
  cards.forEach(c=>c.hidden = i!==0 && c.dataset.type!==tab.textContent);
});
let current, resume;
function showFilm(i){
  current = i;
  if(!player.open){
    resume = !bg.paused;
    bg.pause();
    player.showModal();
  }
  $('#filmname').textContent = cards[i].querySelector('strong').textContent;
  $('#desc').textContent = cards[i].querySelector('.note').textContent;
  video.poster = './'+i+'.jpg';
  video.src = './'+i+'.mp4';
  video.play().catch(()=>{});
}
document.querySelectorAll('[data-film]').forEach(b=>b.onclick=()=>showFilm(Number(b.dataset.film)));
$('#next').onclick=()=>showFilm((current+1)%cards.length);
player.onclose=()=>{
  video.pause();
  video.removeAttribute('src');
  video.load();
  if(resume) startSound();
};
$('#credits').onclick=()=>$('#details').showModal();
document.querySelectorAll('dialog').forEach(d=>{
  d.querySelector('.close').onclick=()=>d.close();
  d.onclick=e=>{
    const r=d.getBoundingClientRect();
    if(e.target===d && (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)) d.close();
  };
});
