[...document.querySelectorAll('*')].forEach(el => {
  try {
    if (el.innerText && el.innerText.includes('2 + 2 = 22')) {
      el.innerText = el.innerText.replace('2 + 2 = 22', '2 + 2 = 4');
    }
  } catch (e) { /* ignore elements that throw */ }
});
