(() => {
  const section = document.getElementById('doctors');
  if (!section) return;

  const doctors = [
    {
      name: 'Анна Белова',
      job: 'Стоматолог-терапевт',
      years: '12 лет',
      focus: 'Лечение кариеса и каналов под микроскопом, восстановление формы зубов.',
      quote: 'Показываю на снимке, что происходит с зубом. Если есть несколько вариантов лечения, обсуждаем, чем они отличаются и какой подходит именно вам.'
    },
    {
      name: 'Михаил Орлов',
      job: 'Хирург-имплантолог',
      years: '17 лет',
      focus: 'Удаление зубов, костная пластика и установка имплантов по цифровому шаблону.',
      quote: 'Ещё до операции мы вместе смотрим на трёхмерный снимок. Я объясняю каждый этап и рассказываю, как пройдут первые дни после процедуры.'
    },
    {
      name: 'Софья Лебедева',
      job: 'Ортодонт',
      years: '9 лет',
      focus: 'Коррекция прикуса с помощью брекетов и прозрачных элайнеров.',
      quote: 'На первой встрече расспрашиваю о вашем ритме жизни. От него тоже зависит, какой способ коррекции прикуса будет для вас удобнее.'
    }
  ];
  const icon = path => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
  const arrow = icon('M5 19 19 5M6 5H19V18');
  const portrait = i => `<span aria-hidden="true" class="tm-portrait tm-portrait-${i}"></span>`;

  section.setAttribute('aria-labelledby', 'tm-title');
  section.innerHTML = `
    <div class="tm-head">
      <h2 id="tm-title">Наши врачи</h2>
      <div class="tm-nav">
        <button type="button" aria-label="Предыдущий врач">${icon('M20 12H4M11 5l-7 7 7 7')}</button>
        <button type="button" aria-label="Следующий врач">${icon('M4 12H20M13 5l7 7-7 7')}</button>
      </div>
    </div>
    <div class="tm-cards">
      ${doctors.map((d, i) => `
        <button type="button" class="tm-card" aria-haspopup="dialog">
          <span class="tm-photo">
            ${portrait(i)}
            <span class="tm-years">Стаж ${d.years}</span>
          </span>
          <span class="tm-name">${d.name}</span>
          <span class="tm-job">${d.job}</span>
          <span class="tm-arrow">${arrow}</span>
        </button>`).join('')}
    </div>`;

  const row = section.querySelector('.tm-cards');
  const [prev, next] = section.querySelectorAll('.tm-nav button');
  function updateButtons() {
    prev.disabled = row.scrollLeft <= 1;
    next.disabled = row.scrollLeft >= row.scrollWidth - row.clientWidth - 1;
  }
  prev.onclick = () => row.scrollBy({ left: -row.clientWidth * 0.85 });
  next.onclick = () => row.scrollBy({ left: row.clientWidth * 0.85 });
  row.addEventListener('scroll', updateButtons, { passive: true });
  window.addEventListener('resize', updateButtons);
  updateButtons();

  const dialog = document.createElement('dialog');
  dialog.className = 'tm-dialog';
  dialog.setAttribute('aria-labelledby', 'tm-doctor');
  document.body.append(dialog);
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  row.querySelectorAll('.tm-card').forEach((card, i) => {
    const d = doctors[i];
    card.onclick = () => {
      dialog.innerHTML = `
        <article class="tm-profile">
          <button type="button" class="tm-close" aria-label="Закрыть">${icon('M6 6 18 18M6 18 18 6')}</button>
          <div class="tm-photo">${portrait(i)}</div>
          <div class="tm-copy">
            <h3 id="tm-doctor">${d.name}</h3>
            <p class="tm-role">${d.job} · Стаж ${d.years}</p>
            <p>${d.focus}</p>
            <blockquote>«${d.quote}»</blockquote>
            <button type="button" class="tm-book">Записаться к врачу ${arrow}</button>
          </div>
        </article>`;
      dialog.querySelector('.tm-close').onclick = () => dialog.close();
      dialog.querySelector('.tm-book').onclick = () => {
        dialog.close();
        window.book(d.name);
      };
      dialog.showModal();
      dialog.scrollTop = 0;
    };
  });
})();
