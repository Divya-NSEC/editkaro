const buttons=document.querySelectorAll('.filters button');
const cards=document.querySelectorAll('.card');
const modal=document.getElementById('modal');
const modalVideo=document.getElementById('modalVideo');
const close=document.getElementById('close');


buttons.forEach(btn=>{
btn.onclick=()=>{
document.querySelector('.active').classList.remove('active');
btn.classList.add('active');
const f=btn.dataset.filter;
cards.forEach(c=>{
c.style.display=(f==='all'||c.dataset.category===f)?'block':'none';
});
}
});


cards.forEach(card=>{
card.onclick=()=>{
modal.style.display='flex';
modalVideo.src=card.dataset.video;
modalVideo.play();
}
});


close.onclick=()=>{
modal.style.display='none';
modalVideo.pause();
};