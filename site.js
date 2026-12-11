document.querySelectorAll('[data-year]').forEach(el => {
  el.textContent = String(Math.max(2026, new Date().getFullYear()));
});

const routes = {
  archive: {
    title: 'Ваш архив уже ждёт зрителя.',
    summary: 'Возьмём согласованные видео из архива и подготовим их к регулярному выходу.',
    selection: 'канал с видео',
    steps: [
      ['Вы выбираете ролики', 'Определяем видео, язык и порядок публикаций.'],
      ['Адаптируем выпуск', 'Переводим и озвучиваем речь, адаптируем значимую графику и проверяем результат.'],
      ['Готовим запас', 'Ставим согласованные выпуски в расписание, чтобы канал стартовал регулярно.'],
    ],
  },
  fresh: {
    title: 'Новые выпуски.\nНовая аудитория.',
    summary: 'Согласуем процесс для свежих видео, чтобы подготовить языковые версии, пока тема актуальна.',
    selection: 'новые видео',
    steps: [
      ['Согласуем график', 'Определяем язык, сроки и порядок работы с новыми выпусками.'],
      ['Адаптируем выпуск', 'Переводим и озвучиваем речь, адаптируем значимую графику и проверяем результат.'],
      ['Готовим к выходу', 'Подготавливаем публикацию в согласованные сроки для языкового канала.'],
    ],
  },
};
function chooseRoute(key) {
  const route = routes[key];
  if (!route) return;
  document.querySelectorAll('[data-choice]').forEach(button => {
    const selected = button.dataset.choice === key;
    button.classList.toggle('is-selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  const title = document.querySelector('[data-route-title]');
  const summary = document.querySelector('[data-route-summary]');
  const selection = document.querySelector('[data-selection-label]');
  if (title) title.textContent = route.title;
  if (summary) summary.textContent = route.summary;
  if (selection) selection.textContent = route.selection;
  route.steps.forEach((step, index) => {
    const heading = document.querySelector('[data-step-title="' + index + '"]');
    const text = document.querySelector('[data-step-text="' + index + '"]');
    if (heading) heading.textContent = step[0];
    if (text) text.textContent = step[1];
  });
  document.querySelectorAll('input[name="scenario"]').forEach(input => { input.value = key; });
}
document.querySelectorAll('[data-choice]').forEach(button => {
  button.addEventListener('click', () => chooseRoute(button.dataset.choice));
});
if (['interactive', 'fusion', 'stage', 'edition', 'signal', 'wild-motion', 'wild-static', 'wildway-motion', 'wildway-static'].includes(document.body.dataset.variant)) chooseRoute('archive');

document.querySelectorAll('[data-lead-form]').forEach(form => {
  form.addEventListener('submit', event => event.preventDefault());
});
