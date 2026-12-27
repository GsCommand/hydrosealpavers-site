document.addEventListener('click', function (event) {
  const link = event.target.closest('a.hs-work-banner');
  if (link && typeof window.gtag === 'function') {
    window.gtag('event','portfolio_click',{send_to:'G-SXWZ2Z96S9',link_url:link.href,link_text:link.dataset.project,page_path:location.pathname});
  }
});