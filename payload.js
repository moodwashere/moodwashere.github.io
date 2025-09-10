(() => {
  console.log('[XSS] payload loaded from', location.href);
  alert('XSS 😎');
})();
