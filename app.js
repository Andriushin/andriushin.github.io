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
let en=false,current,slide=0,filter='all';
const t=(ru,eng)=>en?eng:ru, modal=$('dialog');
const title=n=>(n===300?t('Дом','House'):t('Квартира','Apartment'))+' '+n+t(' м²',' m²');
const asset=(n,i)=>'assets/'+n+'-'+i+'.webp';
function cards(){
 $('.grid').replaceChildren();
 for(const p of projects){
  const [n,count,mb,light,dark,order]=p,btn=document.createElement('button');
  btn.className='card';btn.dataset.kind='home';
  btn.style.setProperty('--light',light);btn.style.setProperty('--dark',dark);
  btn.innerHTML='<div class="cover">'+[order[1],order[0]].map(i=>'<img alt="" loading="lazy" src="'+asset(n,i)+'">').join('')+'</div><div class="cardline"><strong>'+title(n)+'</strong><svg><use href="#open"/></svg></div><span class="details">'+t('Москва · Умный дом · ','Moscow · Smart home · ')+count+t(count===62?' листа':' листов',' sheets')+'</span>';
  btn.onclick=()=>{current=p;slide=0;$('#modalTitle').textContent=title(n);$('.intro').textContent=p[en?10:9];$('.pdf').href='docs/'+n+'.pdf';$('.pdf span').textContent=t('Открыть PDF','Open PDF')+' · '+mb+t(' МБ',' MB');showSlide(0);modal.showModal();modal.scrollTop=0};
  $('.grid').append(btn)
 }
 for(const [kind,name,when,summary,link,label] of [
  ['repair',t('Ремонт холодильников','Refrigerator repair'),t('Частная практика · Санкт-Петербург · 2022–2023','Self-employed · St Petersburg · 2022–2023'),t('Диагностировал неисправности и ремонтировал бытовые холодильники.','I diagnosed faults and repaired household refrigerators.'),'#experience',t('Опыт работы','Work experience')],
  ['hydro',t('Гидропонная установка','Hydroponic system'),t('Гидропоника · Личный проект','Hydroponics · Personal project'),t('Спроектировал установку для выращивания растений в помещении с искусственным освещением и автоматическим управлением микроклиматом.','I designed an indoor hydroponic system with artificial lighting and automated climate control.'),'#about',t('Обо мне','About me')]
 ]){
  const card=document.createElement('article');card.className='card feature';card.dataset.kind=kind;
  card.innerHTML='<div class="illustration"><img src="assets/'+(kind==='hydro'?'more':kind)+'.svg" alt="" loading="lazy"></div><h3>'+name+'</h3><span class="details">'+when+'</span><p>'+summary+'</p><a href="'+link+'">'+label+' <svg class="down"><use href="#arrow"/></svg></a>';
  $('.grid').append(card)
 }
 applyFilter()
}
function applyFilter(){
 $$('.filters button').forEach(b=>b.setAttribute('aria-pressed',String(filter===b.dataset.filter)));
 $$('.card').forEach(b=>b.hidden=filter!=='all'&&filter!==b.dataset.kind)
 $('.empty-projects').hidden=!!$('.grid .card:not([hidden])')
}
function showSlide(offset){
 slide=(slide+offset+3)%3;
 const i=current[5][slide],label=t('Лист ','Sheet ')+current[6][i]+' · '+current[en?8:7][i];
 $('.sheet').classList.remove('zoom');$('.sheet img').src=asset(current[0],i);$('.sheet img').alt=label;
 $('.pager span').textContent=label
}
$('.prev').onclick=()=>showSlide(-1);$('.next').onclick=()=>showSlide(1);
$('.sheet img').onclick=e=>{const s=$('.sheet'),r=e.target.getBoundingClientRect();if(s.classList.toggle('zoom')){s.scrollLeft=(e.clientX-r.left)/r.width*e.target.clientWidth-s.clientWidth/2;s.scrollTop=(e.clientY-r.top)/r.height*e.target.clientHeight-s.clientHeight/2}};
$('.close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
modal.onkeydown=e=>{if(e.key==='ArrowRight')showSlide(1);if(e.key==='ArrowLeft')showSlide(-1)};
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
 $$('[data-en]').forEach(x=>{x.dataset.ru??=x.textContent;x.textContent=en?x.dataset.en:x.dataset.ru});
 for(const [sel,ru,eg] of [['.close','Закрыть','Close'],['.prev','Назад','Previous'],['.next','Далее','Next'],['#menu','Меню','Menu'],['canvas','Гидропонная установка. Поверните горшок мышью или стрелками. Клавиша Home вернёт исходный вид.','Hydroponic planter. Drag or press the arrow keys to turn. Press Home to reset.']])$(sel).setAttribute('aria-label',t(ru,eg));
 $('#experience .portrait').alt=t('Кирилл Андрюшин в каске и защитных очках','Kirill Andriushin wearing a hard hat and safety glasses');
 $('#about .portrait').alt=t('Кирилл Андрюшин','Kirill Andriushin');cards()
}
$('#lang').onclick=()=>{en=!en;language();try{localStorage.setItem('ak-language',en?'en':'ru')}catch{}};
try{en=localStorage.getItem('ak-language')==='en'}catch{}
language();
