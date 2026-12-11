(() => {
  const panels = [...document.querySelectorAll('[data-policy-content]')];
  const buttons = [...document.querySelectorAll('[data-policy-language]')];
  const labels = [...document.querySelectorAll('[data-lang-text]')];
  const title = document.querySelector('title');
  const description = document.querySelector('meta[name="description"]');
  const control = document.querySelector('[data-policy-language-control]');
  const setLanguage = language => {
    if (!['en', 'ru'].includes(language)) return;
    panels.forEach(panel => {
      panel.hidden = panel.dataset.policyContent !== language;
    });
    buttons.forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.policyLanguage === language));
    });
    labels.forEach(label => {
      label.hidden = label.dataset.langText !== language;
    });
    document.documentElement.lang = language;
    title.textContent = language === 'ru' ? 'Voxpanse — политика конфиденциальности' : 'Voxpanse privacy policy';
    description.content = language === 'ru'
      ? 'Политика конфиденциальности приложений Voxpanse Source и Voxpanse Publisher.'
      : 'Privacy policy for Voxpanse Source and Voxpanse Publisher.';
    control.setAttribute('aria-label', language === 'ru' ? 'Выбрать язык' : 'Choose language');
  };
  buttons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.policyLanguage)));
  setLanguage('en');
})();