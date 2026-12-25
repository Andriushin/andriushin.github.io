const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const projects=[
 [300,118,44,'#d38350','#8d391a',[0,1,2],[24,26,11],
 ['Выключатели и освещение','Панели KNX','Освещение DALI'],['Switches and lighting','KNX panels','DALI lighting'],
 'Для двух этажей дома разбил освещение на группы, показал привязку выключателей к светильникам и расположение панелей KNX. В конце проекта — кабельный журнал.',
 'I grouped the lighting across two floors, mapped switches to fixtures and specified KNX panel locations. The drawings include a cable schedule.'],
 [130,94,39,'#536f72','#183e47',[2,1,0],[8,12,16],
 ['Группы освещения','Двухцветные ленты 24 В','Выключатели и освещение'],['Lighting groups','Dual-colour 24 V LED strips','Switches and lighting'],
 'Разделил точечные светильники и подвесы по группам DALI. Отдельно показал двухцветные ленты, панели KNX и датчики углекислого газа.',
 'I grouped recessed and pendant lights for DALI control. Separate drawings cover dual-colour LED strips, KNX panels and carbon dioxide sensors.'],
 [260,66,25,'#65748d','#283653',[1,0,2],[13,17,24],
 ['Шина DALI','Управление освещением','Управление шторами'],['DALI bus','Lighting controls','Curtain controls'],
 'Проложил на плане потолочную шину DALI, связал выключатели с группами освещения и показал линии управления электрокарнизами по RS-485.',
 'I mapped the ceiling route for the DALI bus, linked switches to lighting groups and documented RS-485 control wiring for motorised curtains.'],
 [125,62,18,'#aba597','#686556',[0,1,2],[9,20,14],
 ['Освещение DALI','Датчики движения KNX','Адресная лента 24 В'],['DALI lighting','KNX motion sensors','Addressable 24 V LED strip'],
 'Спроектировал освещение DALI и управление адресной светодиодной лентой. На отдельных планах показал расположение датчиков движения и линии подключения.',
 'I designed the DALI lighting and controls for an addressable LED strip. Separate plans show motion sensor locations and wiring.'],
 [65,55,24,'#858d66','#414932',[1,0,2],[13,21,19],
 ['Выключатели и освещение','Датчики протечки','Электрокарнизы'],['Switches and lighting','Leak sensors','Motorised curtains'],
 'Описал сценарии умного дома, показал управление освещением и шторами. Для защиты от протечек предусмотрел датчики и краны перекрытия воды.',
 'I documented smart home scenarios, lighting and curtain controls. The leak protection design includes water sensors and shut-off valves.']
];
let en=true,current,slide=0,filter='all';
const t=(ru,eng)=>en?eng:ru, modal=$('dialog');
const title=n=>(n===300?t('Дом','House'):t('Квартира','Apartment'))+' '+n+t(' м²',' m²');
const asset=(n,i)=>'assets/'+n+'-'+i+'.webp';
function openGallery(name,description,slides,pdf,notice=''){
 current=slides;slide=0;
 modal.classList.toggle('album',slides.length>8);
 modal.classList.toggle('single',slides.length===1);
 $('#thumbnails').replaceChildren();setOverview(false);
 $('#modalTitle').textContent=name;
 $('.panel .project-notice').textContent=notice;
 $('.intro').textContent=description;
 modal.classList.toggle('photos',!pdf);
 if(pdf){
  $('.pdf').href='docs/'+pdf.n+'.pdf';
  $('.pdf span').textContent=t('Открыть PDF','Open PDF')+' · '+pdf.mb+t(' МБ',' MB')
 }else $('.pdf').removeAttribute('href');
 const video=slides[0].video;
 modal.classList.toggle('video-project',!!video);
 $('.video-frame').replaceChildren();
 if(video){
  const player=document.createElement('iframe');
  player.title=name;
  player.src='https://www.youtube-nocookie.com/embed/'+video+'?playsinline=1';
  player.referrerPolicy='strict-origin-when-cross-origin';
  player.allow='encrypted-media; picture-in-picture; fullscreen';
  player.allowFullscreen=true;
  $('.video-frame').append(player);
  $('.watch-link').href='https://youtu.be/'+video
 }else showSlide(0);
 modal.showModal();modal.scrollTop=0
}
modal.addEventListener('close',()=>{if(!modal.open)$('.video-frame').replaceChildren()});
function ebbCard(){
 const name=t('Мой ebb-and-flow из сантеха','My ebb-and-flow system made from plumbing parts');
 const category=t('Гидропоника · Личный проект','Hydroponics · Personal project');
 const description=t(
  'Сделал систему из множества составных деталей, чтобы в процессе использования можно было разбирать и собирать как конструктор.',
  'I built the system from lots of individual parts so I could take it apart and put it back together like a construction set whenever I needed to.'
 );
 const tagline=t('ДА, ЭТО ЛЕГО ДЛЯ РАСТЕНИЕВОДОВ','YES, IT’S LEGO FOR PLANT GROWERS');
 const btn=document.createElement('button');
 btn.id='ebb-and-flow';btn.className='card photo-card';btn.dataset.kind='hydro';
 btn.setAttribute('aria-haspopup','dialog');
 const cover=[1,2,3].map(i=>'<span><img loading="lazy" src="assets/ebb-'+i+'.webp" alt=""></span>').join('');
 btn.innerHTML='<span class="illustration triptych">'+cover+'</span><span class="cardline"><strong>'+name+'</strong><svg><use href="#open"/></svg></span><span class="details">'+category+'</span><span class="ebb-description">'+description+'</span><span class="ebb-tagline">'+tagline+'</span>';
 const heading=btn.querySelector('strong');
 heading.innerHTML=name.replace('ebb-and-flow','<span>ebb-and-flow</span>');
 btn.onclick=()=>{
  openGallery(name,description+'\n\n'+tagline,[{video:'zula2UKHLxA'}]);
  $('#modalTitle').innerHTML=heading.innerHTML
 };
 return btn
}
function clubCard(){
 const name=t('Досветка растений в семейном клубе «Колибри»','Supplemental lighting for plants at Kolibri Family Club');
 const slides=[
  t('Светильники над растениями в классе','Grow lights above the classroom plants'),
  t('Подсветка полок стеллажа у окна','Shelf lighting by the window')
 ].map((caption,i)=>({src:asset('kolibri',i),caption}));
 const btn=document.createElement('button');
 btn.id='kolibri';btn.className='card photo-card';btn.dataset.kind='hydro';
 btn.setAttribute('aria-haspopup','dialog');
 btn.innerHTML='<div class="illustration"><img src="'+slides[0].src+'" width="1280" height="960" loading="lazy" alt=""></div><div class="cardline"><strong>'+name+'</strong><svg><use href="#open"/></svg></div><span class="details">'+t('2 фото','2 photos')+'</span>';
 const description=t('Дополнительный свет для растений включается и выключается с помощью двух розеток-таймеров.','Two plug-in timers switch the supplemental grow lights on and off.');
 btn.onclick=()=>openGallery(name,description,slides);
 return btn
}
function singlePhotoCard(id,name,description,caption,width,height,notice=''){
 const src='assets/'+id+'.webp';
 const btn=document.createElement('button');
 btn.id=id;btn.className='card photo-card wide-photo';btn.dataset.kind='hydro';
 btn.setAttribute('aria-haspopup','dialog');
 btn.innerHTML='<span class="illustration"><img src="'+src+'" width="'+width+'" height="'+height+'" loading="lazy" alt=""></span><span class="project-copy"><span class="cardline"><strong>'+name+'</strong><svg><use href="#open"/></svg></span><span class="project-notice"></span><span class="details"></span></span>';
 btn.querySelector('.project-notice').textContent=notice;
 btn.querySelector('.details').textContent=description;
 btn.onclick=()=>openGallery(name,description,[{src,caption}],null,notice);
 return btn
}
function kitchenCard(){
 const name=t('Внедрение системы периодического затопления в кухонный гарнитур.','Integrating an ebb and flow system into kitchen cabinetry.');
 const description=t('Свежая зелень, ягоды и съедобные цветы всегда под рукой.','Fresh greens, berries and edible flowers are always within reach.');
 const caption=t('Растения под подсветкой вдоль кухонной столешницы','Plants under grow lights along the kitchen counter');
 return singlePhotoCard('kitchen',name,description,caption,965,1280)
}
function festivalCard(){
 const name=t('Фестиваль Urban Jungle 2026','Urban Jungle Festival 2026');
 const notice=t('Видеоматериалы будут опубликованы позже','Videos will be published later');
 const description=t(
  '7 ноября, спустя 1 год и 10 месяцев после рождения в моей голове концепта Ebb and Flow из сантехнических труб, я впервые выступил со своей системой на такую широкую аудиторию.\n\nДва дня подряд рассказывал посетителям «Севкабеля» о том, как я прошёл путь от клубники-земляники, салатов-шпинатов, огурцов-помидоров до монстер-алоказий и прочих бесполезных комнатных красавиц.',
  'On November 7, a year and ten months after I first dreamed up an ebb and flow system made from plumbing pipes, I presented it to an audience this large for the first time.\n\nFor two days, I told visitors at Sevkabel how I went from growing strawberries and wild strawberries, lettuce and spinach, cucumbers and tomatoes to monsteras, alocasias and other gloriously useless indoor beauties.'
 );
 return singlePhotoCard('urban-jungle-2026',name,description,t('Растения на стенде фестиваля Urban Jungle 2026','Plants on display at Urban Jungle Festival 2026'),812,1079,notice)
}
function repairCard(){
 const name=t('Ремонт холодильников','Refrigerator repair');
 const description=t('Диагностировал неисправности и ремонтировал бытовые холодильники.','I diagnosed faults and repaired household refrigerators.');
 const photos=Array.from({length:184},(_,index)=>{
  const n=index+1;
  return {src:'assets/repair/'+String(n).padStart(3,'0')+'.jpg',index,caption:name}
 });
 // Keep the published gallery numbering independent of the project cover.
 photos.unshift(photos.splice(45,1)[0]);
 const cover=photos.find(photo=>photo.index===137);
 const btn=document.createElement('button');
 btn.id='repair';btn.className='card photo-card';btn.dataset.kind='more';
 btn.setAttribute('aria-haspopup','dialog');
 btn.innerHTML='<div class="illustration"><img class="backdrop" src="'+cover.src+'" loading="lazy" alt=""><img src="'+cover.src+'" width="960" height="1280" loading="lazy" alt=""></div><div class="cardline"><strong>'+name+'</strong><svg><use href="#open"/></svg></div><span class="details">'+t('Частная практика · Санкт-Петербург · 2022–2023','Self-employed · St Petersburg · 2022–2023')+' · '+photos.length+t(' фото',' photos')+'</span>';
 btn.onclick=()=>openGallery(name,description,photos);
 return btn
}
function setOverview(visible){
 const grid=$('#thumbnails'),button=$('.overview');
 grid.hidden=!visible;
 button.setAttribute('aria-expanded',String(visible));
 button.textContent=visible?t('К фотографии','Back to photo'):t('Все фото','All photos');
 if(!visible)return;
 if(!grid.children.length){
  const fragment=document.createDocumentFragment();
  current.forEach(({index},i)=>{
   const tile=document.createElement('button');
   tile.dataset.number=i+1;
   tile.setAttribute('aria-label',t('Фото ','Photo ')+(i+1));
   tile.style.setProperty('--tile',(index%8)*100/7+'% '+Math.floor(index/8)*100/22+'%');
   tile.onclick=()=>{setOverview(false);showSlide(i-slide);button.focus({preventScroll:true})};
   fragment.append(tile)
  });
  grid.append(fragment)
 }
 grid.querySelector('[aria-current]')?.removeAttribute('aria-current');
 const active=grid.children[slide];
 active.setAttribute('aria-current','true');
 active.scrollIntoView({block:'center',behavior:'instant'})
}
$('.overview').onclick=()=>setOverview($('#thumbnails').hidden);
function cards(){
 $('.grid').replaceChildren(ebbCard(),clubCard(),kitchenCard(),festivalCard());
 for(const p of projects){
  const [n,count,mb,light,dark,order]=p,btn=document.createElement('button');
  btn.className='card';btn.dataset.kind='home';
  btn.style.setProperty('--light',light);btn.style.setProperty('--dark',dark);
  btn.innerHTML='<div class="cover">'+[order[1],order[0]].map(i=>'<img alt="" loading="lazy" src="'+asset(n,i)+'">').join('')+'</div><div class="cardline"><strong>'+title(n)+'</strong><svg><use href="#open"/></svg></div><span class="details">'+t('Москва · Умный дом · ','Moscow · Smart home · ')+count+t(count===62?' листа':' листов',' sheets')+'</span>';
  btn.onclick=()=>openGallery(title(n),p[en?10:9],order.map(i=>({src:asset(n,i),caption:t('Лист ','Sheet ')+p[6][i]+' · '+p[en?8:7][i]})),{n,mb});
  $('.grid').append(btn)
 }
 $('.grid').append(repairCard());
 applyFilter()
}
function applyFilter(){
 $$('.filters button').forEach(b=>b.setAttribute('aria-pressed',String(filter===b.dataset.filter)));
 $$('.card').forEach(b=>b.hidden=filter!=='all'&&filter!==b.dataset.kind)
 $('.empty-projects').hidden=!!$('.grid .card:not([hidden])')
}
function showSlide(offset){
 slide=(slide+offset+current.length)%current.length;
 const {src,caption}=current[slide];
 $('.sheet').classList.remove('zoom');$('.sheet img').src=src;$('.sheet img').alt=caption;
 const counter=(slide+1)+' / '+current.length;
 if(modal.classList.contains('album')){
  $('.pager span').textContent=t('Фото ','Photo ')+counter;
  $('.sheet img').alt=caption+' · '+counter
 }else $('.pager span').textContent=(modal.classList.contains('photos')?counter+' · ':'')+caption
}
$('.prev').onclick=()=>showSlide(-1);$('.next').onclick=()=>showSlide(1);
$('.sheet img').onclick=e=>{const s=$('.sheet'),r=e.target.getBoundingClientRect();if(s.classList.toggle('zoom')){s.scrollLeft=(e.clientX-r.left)/r.width*e.target.clientWidth-s.clientWidth/2;s.scrollTop=(e.clientY-r.top)/r.height*e.target.clientHeight-s.clientHeight/2}};
$('.close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
document.addEventListener('keydown',e=>{
 if(!modal.open||current.length<2||!$('#thumbnails').hidden||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault();showSlide(e.key==='ArrowRight'?1:-1)
 }
});
let startTouch=null;
$('.sheet').addEventListener('touchstart',e=>{
 startTouch=e.touches.length===1&&current.length>1&&modal.classList.contains('photos')&&!$('.sheet').classList.contains('zoom')?e.touches[0]:null
},{passive:true});
$('.sheet').addEventListener('touchend',e=>{
 if(!startTouch)return;
 const dx=e.changedTouches[0].clientX-startTouch.clientX,dy=e.changedTouches[0].clientY-startTouch.clientY;
 startTouch=null;
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5){e.preventDefault();showSlide(dx<0?1:-1)}
},{passive:false});
$$('.filters button').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;applyFilter()});
function menu(open){$('header').classList.toggle('show',open);$('#menu').setAttribute('aria-expanded',String(open))}
$('#menu').onclick=()=>menu(!$('header').classList.contains('show'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
function language(){
 document.documentElement.lang=en?'en':'ru';document.title=t('Кирилл Андрюшин — инженер','Kirill Andriushin — Engineer');
 $('#lang').textContent=t('EN','RU');$('#lang').ariaLabel=t('English','Русский');
 const lamp=$('.circuits button');
 lamp.title=t('Свет и светлая тема сайта','Lamp and light theme');
 lamp.setAttribute('aria-label',lamp.title);
 $('.cv').href='docs/Kirill-Andriushin-'+t('RU','CV')+'.pdf';
 $('meta[name="description"]').content=t('Портфолио Кирилла Андрюшина. Электрика, автоматизация жилых домов, проектирование и монтаж.','Kirill Andriushin’s engineering portfolio. Electrical design, installation and home automation.');
 $$('[data-ru]').forEach(x=>{x.dataset.en??=x.textContent;x.textContent=en?x.dataset.en:x.dataset.ru});
 for(const [sel,ru,eg] of [['.close','Закрыть','Close'],['.prev','Назад','Previous'],['.next','Далее','Next'],['#menu','Меню','Menu'],['canvas','Гидропонная установка. Поверните горшок мышью или стрелками. Клавиша Home вернёт исходный вид.','Hydroponic planter. Drag or press the arrow keys to turn. Press Home to reset.']])$(sel).setAttribute('aria-label',t(ru,eg));
 $('#experience .portrait').alt=t('Кирилл Андрюшин в каске и защитных очках','Kirill Andriushin wearing a hard hat and safety glasses');
 $('#about .portrait').alt=t('Кирилл Андрюшин','Kirill Andriushin');cards()
}
$('#lang').onclick=()=>{en=!en;language();try{localStorage.setItem('ak-language',en?'en':'ru')}catch{}};
try{en=localStorage.getItem('ak-language')!=='ru'}catch{}
language();
function openProjectLink(){
 if(!['#kolibri','#repair','#kitchen','#urban-jungle-2026','#ebb-and-flow'].includes(location.hash))return;
 if(modal.open)modal.close();
 const project=$(location.hash);
 filter=project.dataset.kind;applyFilter();
 project.scrollIntoView({block:'center',behavior:'instant'});
 project.click()
}
window.addEventListener('hashchange',openProjectLink);
openProjectLink();
