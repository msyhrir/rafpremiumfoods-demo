'use strict';
const form = document.getElementById('filters');
const search = document.getElementById('search');
const category = document.getElementById('category');
const cards = [...document.querySelectorAll('[data-product]')];
const params = new URLSearchParams(location.search);
search.value = (params.get('q') || '').slice(0,100);
category.value = params.get('category') || '';
function filterProducts() {
  const term = search.value.trim().toLocaleLowerCase('ms');
  let count = 0;
  for (const card of cards) {
    const visible = card.dataset.search.includes(term) && (!category.value || card.dataset.category === category.value);
    card.hidden = !visible;
    if (visible) count++;
  }
  document.getElementById('product-count').textContent = count + ' produk ditemui';
  document.getElementById('empty-state').hidden = count > 0;
}
form.addEventListener('submit', event => {
  event.preventDefault();
  filterProducts();
  const url = new URL(location.href);
  search.value.trim() ? url.searchParams.set('q', search.value.trim()) : url.searchParams.delete('q');
  category.value ? url.searchParams.set('category', category.value) : url.searchParams.delete('category');
  history.replaceState(null, '', url);
});
search.addEventListener('input', filterProducts);
category.addEventListener('change', filterProducts);
document.querySelectorAll('[data-reset]').forEach(button => button.addEventListener('click', () => {
  search.value = ''; category.value = ''; filterProducts();
  const url = new URL(location.href); url.search = ''; history.replaceState(null, '', url); search.focus();
}));
document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', () => document.getElementById(button.dataset.open).showModal()));
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });
});
filterProducts();
