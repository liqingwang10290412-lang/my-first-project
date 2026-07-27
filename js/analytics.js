// Google Analytics 4
window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };

if (!window.runnerAnalyticsConfigured) {
  const googleTagScript = document.createElement('script');
  googleTagScript.async = true;
  googleTagScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-G7B5ZSS71V';
  document.head.appendChild(googleTagScript);

  window.gtag('js', new Date());
  window.gtag('config', 'G-G7B5ZSS71V');
  window.gtag('config', 'AW-18338746169');
  window.runnerAnalyticsConfigured = true;
}
