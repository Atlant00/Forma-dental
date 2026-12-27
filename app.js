const $ = s => document.querySelector(s)
const $$ = s => [...document.querySelectorAll(s)]
const icon = id => `<svg class="icon" aria-hidden="true"><use href="#${id}"/></svg>`
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const services = [
  ['Лечение зубов','от 6 500 ₽','На приёме врач осматривает зубы, при необходимости делает снимок и обсуждает с вами план лечения.',[['Лечение кариеса','от 6 500 ₽'],['Реставрация зуба','от 9 000 ₽'],['Лечение каналов под микроскопом','от 12 500 ₽']]],
  ['Имплантация','от 39 000 ₽','На консультации хирург оценивает состояние костной ткани и объясняет, как пройдёт восстановление зуба. Коронка оплачивается отдельно.',[['Установка импланта','от 39 000 ₽'],['Коронка на имплант','от 32 000 ₽'],['Костная пластика','от 22 000 ₽']]],
  ['Ортодонтия','от 65 000 ₽','Сравните брекеты и прозрачные элайнеры вместе с ортодонтом. На консультации вы узнаете, какие варианты подходят для вашего прикуса.',[['Брекеты на одну челюсть','от 65 000 ₽'],['Курс лечения на элайнерах','от 165 000 ₽'],['Фиксация ретейнера','от 8 000 ₽']]],
  ['Виниры','от 29 000 ₽','Вместе с врачом вы подберёте форму и оттенок зубов. До установки можно примерить будущую улыбку на временной модели.',[['Керамический винир','от 29 000 ₽'],['Моделирование улыбки','от 7 500 ₽']]],
  ['Гигиена','от 7 500 ₽','Врач уберёт мягкий налёт и зубной камень, а затем поможет подобрать средства для ежедневного ухода.',[['Комплексная чистка','от 7 500 ₽'],['Чистка с брекетами','от 9 500 ₽']]],
  ['Отбеливание','от 18 000 ₽','Перед процедурой стоматолог проверяет состояние зубов и дёсен, подбирает метод и обсуждает ожидаемый оттенок.',[['Домашняя система с капами','от 18 000 ₽'],['Кабинетное отбеливание','от 28 000 ₽']]],
  ['Детский приём','от 2 000 ₽','Первую встречу можно посвятить знакомству с кабинетом и врачом. Родители могут оставаться рядом с ребёнком.',[['Адаптационный визит','2 000 ₽'],['Лечение кариеса молочного зуба','от 4 500 ₽']]]
]

const menu = $('#menu'), burger = $('#burger'), drop = $('#dropdown'), servicesBtn = $('#servicesBtn')
function dropdown(open) {
  servicesBtn.setAttribute('aria-expanded',open)
  drop.hidden = !open
}
function mobileMenu(open) {
  menu.classList.toggle('open',open)
  burger.setAttribute('aria-expanded',open)
  dropdown(false)
}
burger.onclick = () => mobileMenu(!menu.classList.contains('open'))
servicesBtn.onclick = () => dropdown(drop.hidden)
document.addEventListener('click',e=>{
  if(!e.target.closest('.servicesMenu')) dropdown(false)
  if(!e.target.closest('header') || e.target.closest('a, [data-book], [data-service]')) mobileMenu(false)
})
document.addEventListener('keydown',e=>{ if(e.key==='Escape')mobileMenu(false) })
drop.innerHTML = '<a href="#services">Все направления</a>' + services.map(([name],i)=>`<button data-service="${i}">${name}</button>`).join('')
$('.cards').innerHTML = services.slice(0,4).map(([name,price],i)=>`
  <button class="service" data-service="${i}"><h3>${name}</h3><p>${price}</p>
  <span class="illustration"></span><span class="circle">${icon('diag')}</span></button>`).join('')

const modal = $('#modal'), content = $('#content')
function show(html, mode=''){
  mobileMenu(false)
  modal.className = mode
  content.innerHTML = html
  if(!modal.open) modal.showModal()
  modal.scrollTop = 0
  $('.dismiss').focus({preventScroll:true})
}
modal.onclick = e=>{if(e.target===modal || e.target.closest('.dismiss'))modal.close()}
const bookingButton = label => `<button class="btn" data-book="${label}">Записаться на приём ${icon('diag')}</button>`
function allServices(){
  show(`<h2 id="modalHeading">Услуги и цены</h2><div class="prices">${services.map(([name,price],i)=>`<button data-service="${i}">${name} <span>${price} ${icon('diag')}</span></button>`).join('')}</div>${bookingButton('')}`)
}
$('#all').onclick = allServices
function service(i){
  const [name,price,description,items] = services[i]
  show(`<button class="more" id="back">← Все услуги</button><h2 id="modalHeading">${name}</h2><p>${description}</p>
  <div class="prices">${items.map(([item,cost])=>`<div>${item}<span>${cost}</span></div>`).join('')}</div>${bookingButton(name)}`)
  $('#back').onclick=allServices
}
document.addEventListener('click',e=>{
  const btn = e.target.closest('[data-book],[data-service]')
  if (!btn) return
  if (btn.hasAttribute('data-book')) window.book(btn.dataset.book)
  else service(btn.dataset.service)
})
window.book = (chosen='')=>{
  const options = ['Первичная консультация',...services.map(s=>s[0]),'Анна Белова','Михаил Орлов','Софья Лебедева']
  show(`<h2 id="modalHeading">Запись на приём</h2>
  <p>Выберите специалиста или услугу и удобное время для визита.</p>
  <form id="booking">
    <label>Услуга или врач<select name="choice">${options.map(x=>`<option ${x===chosen?'selected':''}>${x}</option>`).join('')}</select></label>
    <div class="fields"><label>Дата<select name="day">${Array.from({length:14},(_,i)=>{
      const day=new Date()
      day.setDate(day.getDate()+1+i)
      return `<option>${day.toLocaleDateString('ru-RU',{day:'numeric',month:'short',weekday:'short'})}</option>`
    }).join('')}</select></label>
    <label>Время<select name="hour">${['09:30','11:00','13:30','16:00','18:30','20:00'].map(h=>`<option>${h}</option>`).join('')}</select></label></div>
    <small>Демо-режим. Время условное, заявка не отправляется.</small>
    <button class="btn">Подтвердить выбор ${icon('arr')}</button>
  </form>`)
  $('#booking').onsubmit=e=>{
    e.preventDefault()
    const {choice,day,hour}=Object.fromEntries(new FormData(e.target))
    show(`<h2 id="modalHeading">Время выбрано</h2><p>${choice}<br><b>${day} в ${hour}</b></p><p>Это пример записи. Мы не бронировали время в реальной клинике.</p><button class="btn" id="done">Готово</button>`)
    $('#done').onclick=()=>modal.close()
  }
}
function tour(index=0){
  const [img,title,desc] = [
    ['lobby','Зона ожидания','Здесь можно познакомиться с администратором и отдохнуть перед приёмом.'],
    ['room','Кабинет врача','Светлый кабинет с панорамными окнами. Во время приёма можно сделать паузу в любой момент.']
  ][index]
  show(`<img class="tourPic" src="${img}.webp" alt="${title}"><div class="tourDesc"><div class="sectionHead"><h2 id="modalHeading">${title}</h2><button class="circle" aria-label="Сменить фото">${icon('arr')}</button></div><p>${desc}</p></div>`,'tour')
  $('.tourDesc button').onclick=()=>tour(1-index)
}
$$('[data-tour]').forEach(btn=>btn.onclick=()=>tour())

const slides = [
  ['Искусство','улыбаться','Бережное лечение, эстетика и имплантация','зубов для всей семьи в клинике Forma.','','#d4ebfe'],
  ['Вернуть','улыбку','Восстанавливаем зубы на имплантах.','Планируем каждый этап по 3D-снимку.','Имплантация','#dbeffc'],
  ['Ровные','зубы','Исправляем прикус прозрачными элайнерами.','Покажем будущую улыбку на 3D-модели.','Ортодонтия','#daedff']
]
let slide = 0
function switchSlide(step){
  slide = (slide+step+slides.length)%slides.length
  const [top,bottom,first,last,,bg] = slides[slide]
  $('.hero').style.setProperty('--sky',bg)
  $$('.art img').forEach((img,i)=>img.classList.toggle('shown',i===slide))
  $('#intro').innerHTML = `<h1>${top}<br><span>${bottom}</span></h1><p>${first}<br class="wide"> ${last}</p>`
  if(!motion.matches) $('#intro').animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:480,easing:'ease-out'})
  $('#number').textContent = '0'+(slide+1)
  $('.line i').style.transform='translateX('+slide*100+'%)'
}
$('#next').onclick=()=>switchSlide(1)
$('#prev').onclick=()=>switchSlide(-1)
$('#mainBooking').onclick=()=>window.book(slides[slide][4])
let start
$('.hero').addEventListener('touchstart',e=>start=e.touches[0],{passive:true})
$('.hero').addEventListener('touchend',e=>{
  const end=e.changedTouches[0], dx=start.clientX-end.clientX
  if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(start.clientY-end.clientY)*1.5) switchSlide(Math.sign(dx))
})

const reviews=[
 ['Мария К.','Пришла лечить один зуб. Анна показала на большом экране снимок и объяснила, какие зубы достаточно просто наблюдать. Понравилось, что заранее знала стоимость.'],
 ['Алексей П.','Долго откладывал установку импланта. На консультации Михаил нарисовал мне весь план по месяцам. Очень помогло, что я знал, что и когда будет происходить.'],
 ['Елена С.','Ношу элайнеры уже полгода. В начале лечения мы с Софьей сравнили два варианта и выбрали тот, который подойдёт для моих командировок.'],
 ['Дарья В.','Дочка волновалась перед первым визитом. Ей показали инструменты, дали поднять кресло кнопкой и только потом стали смотреть зубы. Теперь сама спрашивает, когда пойдём ещё.']
]
const row = $('.reviews')
row.innerHTML = reviews.map(([name,review])=>`<article class="review"><h3>${name}</h3><span class="stars" aria-label="Пять звёзд">★★★★★</span><p>${review}</p></article>`).join('')
$$('.revControls button').forEach((btn,i)=>btn.onclick=()=>{
  const delta=row.children[1].offsetLeft-row.children[0].offsetLeft
  const max=row.scrollWidth-row.clientWidth
  row.scrollTo({left:i?(row.scrollLeft>=max-2?0:row.scrollLeft+delta):(row.scrollLeft<2?max:row.scrollLeft-delta),behavior:motion.matches?'instant':'smooth'})
})
const scene=$('.scene'), interior=$('.interior img'), header=$('header')
function onScroll(){
  header.classList.toggle('down',scrollY>30)
  if(motion.matches)return
  if(scrollY<1200)scene.style.transform=`translateY(calc(-50% + ${scrollY*(innerWidth<=760?.045:.2)}px)) rotate(${scrollY*(innerWidth<=760?.009:.022)}deg)`
  const frame=interior.parentNode.getBoundingClientRect()
  const distance=frame.top / innerHeight
  const progress=Math.max(0, Math.min(1, (frame.top + frame.height*.5) / innerHeight - .5))
  interior.closest('#about').style.setProperty('--inset', progress)
  
  interior.style.transform=`translateY(${Math.min(6,Math.max(-6,(.3-distance)*10))}%) scale(${1+progress*.18})`
}
window.addEventListener('scroll',onScroll,{passive:true})
onScroll()
if(!motion.matches){
  const reveal = new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting) continue
      const el=entry.target
      if(el.getBoundingClientRect().top>innerHeight*.55){
        el.animate([{opacity:0,transform:'translateY(38px)'},{opacity:1,transform:'none'}],{duration:750,delay:el.classList.contains('service')?[...el.parentElement.children].indexOf(el)*70:0,easing:'cubic-bezier(.2,.7,.25,1)',fill:'backwards'})
      }
      reveal.unobserve(el)
    }
  })
  $$('.sectionHead,.service,.tm-head,.details,.reviews,.contactGrid,#doctors').forEach(el=>reveal.observe(el))
}
