/* Навчальний кошик лише в оперативній пам’яті сторінки. */
'use strict';
const chosen = new Set();
const list = document.getElementById('selected-books');
document.querySelectorAll('[data-book]').forEach(link => {
  link.addEventListener('click', () => {
    chosen.add(link.dataset.book);
    list.replaceChildren();
    chosen.forEach(title => {
      const li = document.createElement('li');
      li.textContent = title;
      list.append(li);
    });
    document.getElementById('form-status').textContent = '';
  });
});
document.querySelector('.order-form').addEventListener('submit', event => {
  event.preventDefault();
  document.getElementById('form-status').textContent =
    'Дані перевірено. Це навчальний приклад — запит не надсилається.';
});
