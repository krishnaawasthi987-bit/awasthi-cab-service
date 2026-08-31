
const menu=document.querySelector('.menu'), links=document.querySelector('.links');
if(menu) menu.addEventListener('click',()=>links.classList.toggle('open'));
document.querySelectorAll('.links a').forEach(a=>a.addEventListener('click',()=>links?.classList.remove('open')));
document.querySelectorAll('[data-book]').forEach(btn=>{
 btn.addEventListener('click',e=>{
   e.preventDefault();
   const msg=encodeURIComponent("Hello Awasthi Cab Service, I want to book a cab. Please share availability and fare.");
   window.open("https://wa.me/919871954688?text="+msg,"_blank");
 });
});
const form=document.querySelector('#bookingForm');
if(form) form.addEventListener('submit',e=>{
 e.preventDefault();
 const d=new FormData(form);
 const text=`Hello Awasthi Cab Service, I want to book a cab.%0AName: ${encodeURIComponent(d.get('name'))}%0APickup: ${encodeURIComponent(d.get('pickup'))}%0ADestination: ${encodeURIComponent(d.get('destination'))}%0ADate: ${encodeURIComponent(d.get('date'))}%0ATime: ${encodeURIComponent(d.get('time'))}%0AVehicle: ${encodeURIComponent(d.get('vehicle'))}`;
 window.open("https://wa.me/919871954688?text="+text,"_blank");
});
