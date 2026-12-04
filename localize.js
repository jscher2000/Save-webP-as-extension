// Apply the browser-selected locale to the static Korean markup.
// English remains the default locale in manifest.json.
(function () {
    'use strict';
    if (typeof browser === 'undefined' || !browser.i18n) return;
    const i18n = browser.i18n;
    document.documentElement.lang = i18n.getUILanguage();
    for (const element of document.querySelectorAll('[data-i18n]')) {
        const message = i18n.getMessage(element.getAttribute('data-i18n'));
        if (message) element.textContent = message;
    }
    for (const element of document.querySelectorAll('[data-i18n-title]')) {
        const message = i18n.getMessage(element.getAttribute('data-i18n-title'));
        if (message) element.title = message;
    }
})();
