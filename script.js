// Reliable Plan your visit navigation for all visit links (including the footer CTA).
document.addEventListener('click',function(event){
 const link=event.target.closest('a[href="#visit"]');
 if(!link)return;
 const visitSection=document.getElementById('visit');
 if(!visitSection)return;
 event.preventDefault();
 if(location.hash!=='#visit') history.replaceState(null,'','#visit');
 visitSection.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
 window.setTimeout(()=>visitSection.focus({preventScroll:true}),350);
});
(() => {
 const body=document.body, loader=document.querySelector('.loader');
 window.addEventListener('load',()=>setTimeout(()=>{loader.classList.add('hide');body.classList.remove('loading');document.querySelectorAll('.hero .reveal').forEach((el,i)=>setTimeout(()=>el.classList.add('visible'),120+i*110));},850));
 const header=document.getElementById('header');
 window.addEventListener('scroll',()=>header.classList.toggle('scrolled',window.scrollY>30),{passive:true});
 const menuBtn=document.getElementById('menuBtn'),nav=document.getElementById('nav');
 menuBtn.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',open);menuBtn.setAttribute('aria-label',open?'Close navigation':'Open navigation');menuBtn.textContent=open?'×':'☰';});
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');menuBtn.setAttribute('aria-label','Open navigation');menuBtn.textContent='☰';}));
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.13,rootMargin:'0px 0px -35px 0px'});
 document.querySelectorAll('.reveal:not(.hero .reveal)').forEach(el=>observer.observe(el));
 // Gentle image-panel parallax on desktop and mobile, disabled for reduced motion.
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!reduced){let ticking=false;window.addEventListener('scroll',()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{document.querySelectorAll('.parallax').forEach(el=>{const r=el.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){const delta=(r.top+r.height/2-innerHeight/2)*-.035;el.style.transform=`translate3d(0,${Math.max(-18,Math.min(18,delta))}px,0)`;}});ticking=false;});},{passive:true});}


 // Gift finder: update the suggestion and WhatsApp enquiry for the selected occasion.
 const giftSuggestions={
  "Birthday":{
   title:"Make their birthday feel special.",
   text:"Explore a customised gift, a keepsake or a little celebration detail. Ask us what is available in store."
  },
  "Anniversary":{
   title:"A small keepsake for a meaningful day.",
   text:"Consider a thoughtful keepsake, a personalised surprise or a little something to celebrate the two of you. Ask us about the options in store."
  },
  "For a friend":{
   title:"A little something to make them smile.",
   text:"Browse cheerful gifts, cute stationery or a small surprise chosen just for your friend. We can help you explore what is available."
  },
  "Just because":{
   title:"No occasion needed. Just a kind thought.",
   text:"Sometimes the nicest gifts are unexpected. Explore little keepsakes, fun finds or a simple personalised surprise."
  }
 };
 const giftButtons=[...document.querySelectorAll('.occasion-choice')];
 const giftTitle=document.getElementById('giftResultTitle');
 const giftText=document.getElementById('giftResultText');
 const giftEnquiry=document.getElementById('giftEnquiry');
 const updateGiftFinder=(occasion)=>{
  const suggestion=giftSuggestions[occasion]; if(!suggestion)return;
  giftButtons.forEach(button=>{
   const selected=button.dataset.occasion===occasion;
   button.classList.toggle('active',selected);
   button.setAttribute('aria-pressed',String(selected));
  });
  giftTitle.textContent=suggestion.title;
  giftText.textContent=suggestion.text;
  const message=`Hello Saanvi, I'm looking for a gift for: ${occasion}. Could you please share some available options?`;
  giftEnquiry.href=`https://wa.me/917978797676?text=${encodeURIComponent(message)}`;
  giftEnquiry.setAttribute('aria-label',`Ask Saanvi on WhatsApp about a gift for ${occasion}`);
 };
 giftButtons.forEach(button=>button.addEventListener('click',()=>updateGiftFinder(button.dataset.occasion)));
 updateGiftFinder('Birthday');

 // Service detail pop-ups
 const serviceDetails={
  print:{number:"01",title:"Print & document care",intro:"Bring your paperwork or print files to Saanvi. We can help with everyday copying, printing and document finishing.",items:["Black & white Xerox","Colour printing","Document lamination","Everyday document copies"],note:"Bring your documents or the files you want printed. Please check with us about specific sizes, quantities and availability."},
  online:{number:"02",title:"Online service assistance",intro:"If an online form or digital service feels confusing, visit us for help with the process and the information you may need.",items:["Online application forms","Form filling assistance","Help with common portal issues","Document and upload guidance"],note:"Some services depend on the relevant website or government portal being available. Keep the required documents and details with you."},
  certificates:{number:"03",title:"Certificate assistance",intro:"We can guide you through application steps for selected certificates and help you understand the documents commonly requested.",items:["Birth certificate applications","Caste certificate applications","Legal heir certificate assistance","Form and document guidance"],note:"Issuance and approval are handled by the relevant authority. Requirements, eligibility and processing times can vary."},
  "pan-aadhaar":{number:"04",title:"PAN & Aadhaar help",intro:"Need help understanding an application or an Aadhaar/PAN-related process? Ask us about the assistance currently available at the shop.",items:["PAN application assistance","Aadhaar-related application guidance","Help understanding online steps","Document preparation guidance"],note:"Aadhaar services may require authorised centres or official procedures. Availability depends on the service requested; we do not promise enrolment, updates or approval."},
  banking:{number:"05",title:"Eligible banking services",intro:"We provide assistance with eligible cash withdrawals through Aadhaar-enabled banking services, subject to service availability.",items:["Aadhaar-enabled cash withdrawal","Support for eligible customers","Basic transaction assistance","Guidance on what to bring"],note:"Transactions are subject to bank/network availability, eligibility, authentication and applicable limits. Never share your PIN or OTP with anyone."},
  essentials:{number:"06",title:"Everyday essentials",intro:"Pick up useful items for school, college, the office or your next celebration. You can also ask us about gifts and decoration options.",items:["School stationery","Office stationery","Gift items","Party and celebration decorations"],note:"Product range and stock can change. Visit the shop or contact us to check availability."}
 };
 const serviceModal=document.getElementById('serviceModal');
 const dialogTitle=document.getElementById('serviceDialogTitle');
 const dialogIntro=document.getElementById('serviceDialogIntro');
 const dialogKicker=document.getElementById('serviceDialogKicker');
 const dialogList=document.getElementById('serviceDialogList');
 const dialogNote=document.getElementById('serviceDialogNote');
 const closeServiceModal=()=>{
  serviceModal.classList.remove('open');
  serviceModal.setAttribute('aria-hidden','true');
  document.body.style.overflow='';
 };
 const openServiceModal=(key)=>{
  const item=serviceDetails[key]; if(!item)return;
  dialogKicker.textContent=`SAANVI / SERVICE ${item.number}`;
  dialogTitle.textContent=item.title;
  dialogIntro.textContent=item.intro;
  dialogList.innerHTML=item.items.map(label=>`<li>${label}</li>`).join('');
  dialogNote.textContent=item.note;
  serviceModal.classList.add('open');
  serviceModal.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
  serviceModal.querySelector('.service-dialog-close').focus();
 };
 document.querySelectorAll('.service-card[data-service]').forEach(card=>{
  card.addEventListener('click',()=>openServiceModal(card.dataset.service));
  card.addEventListener('keydown',event=>{
   if(event.key==='Enter'||event.key===' '){event.preventDefault();openServiceModal(card.dataset.service);}
  });
 });
 serviceModal.querySelector('.service-dialog-close').addEventListener('click',closeServiceModal);
 serviceModal.addEventListener('click',event=>{if(event.target===serviceModal)closeServiceModal();});
 document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&serviceModal.classList.contains('open'))closeServiceModal();
 });
 document.getElementById('serviceEnquiry').addEventListener('click',()=>{
  closeServiceModal();
  document.getElementById('visit').scrollIntoView({
   behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',
   block:'start'
  });
 });


 // Photo gallery lightbox: delegated handlers keep every gallery card interactive.
 const galleryCards=[...document.querySelectorAll('.saanvi-gallery-card[data-gallery-image]')];
 const photoLightbox=document.getElementById('saanviLightbox');
 const photoLightboxImage=document.getElementById('lightboxImage');
 const photoLightboxCaption=document.getElementById('lightboxCaption');
 let activePhotoIndex=0;
 const showGalleryPhoto=(index)=>{
  if(!galleryCards.length||!photoLightbox||!photoLightboxImage)return;
  activePhotoIndex=(index+galleryCards.length)%galleryCards.length;
  const card=galleryCards[activePhotoIndex];
  const thumbnail=card.querySelector('img');
  const source=card.getAttribute('data-gallery-image')||thumbnail?.currentSrc||thumbnail?.src;
  if(!source)return;
  photoLightboxImage.src=source;
  photoLightboxImage.alt=thumbnail?.alt||'Saanvi shop photograph';
  photoLightboxCaption.textContent=card.querySelector('.gallery-card-caption')?.textContent?.trim()||photoLightboxImage.alt;
  photoLightbox.classList.add('open');
  photoLightbox.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
  photoLightbox.querySelector('.lightbox-close')?.focus();
 };
 const closeGalleryPhoto=()=>{
  if(!photoLightbox)return;
  photoLightbox.classList.remove('open');
  photoLightbox.setAttribute('aria-hidden','true');
  document.body.style.overflow='';
  photoLightboxImage?.removeAttribute('src');
 };
 galleryCards.forEach((card,index)=>card.addEventListener('click',()=>showGalleryPhoto(index)));
 photoLightbox?.querySelector('.lightbox-close')?.addEventListener('click',closeGalleryPhoto);
 photoLightbox?.querySelector('.lightbox-prev')?.addEventListener('click',()=>showGalleryPhoto(activePhotoIndex-1));
 photoLightbox?.querySelector('.lightbox-next')?.addEventListener('click',()=>showGalleryPhoto(activePhotoIndex+1));
 photoLightbox?.addEventListener('click',event=>{if(event.target===photoLightbox)closeGalleryPhoto();});
 document.addEventListener('keydown',event=>{
  if(!photoLightbox?.classList.contains('open'))return;
  if(event.key==='Escape')closeGalleryPhoto();
  else if(event.key==='ArrowLeft')showGalleryPhoto(activePhotoIndex-1);
  else if(event.key==='ArrowRight')showGalleryPhoto(activePhotoIndex+1);
 });

 document.getElementById('year').textContent=new Date().getFullYear();
})();
