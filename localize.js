// Localize extension pages without replacing form controls or event handlers.
document.documentElement.lang = browser.i18n.getUILanguage();
for (const element of document.querySelectorAll('[data-i18n]')) {
    const message = browser.i18n.getMessage(element.dataset.i18n);
    if (message) element.textContent = message;
}
for (const element of document.querySelectorAll('[data-i18n-title]')) {
    const message = browser.i18n.getMessage(element.dataset.i18nTitle);
    if (message) element.title = message;
}
