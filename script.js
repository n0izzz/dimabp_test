// Живой таймер в первом экране: тикает вниз и двигает кольцо прогресса.
(function () {
  const total = 60 * 60;
  let left = 42 * 60 + 17;
  const timeEl = document.getElementById('timer');
  const ring = document.querySelector('.timer__progress');
  const length = 2 * Math.PI * 88;

  function render() {
    const m = String(Math.floor(left / 60)).padStart(2, '0');
    const s = String(left % 60).padStart(2, '0');
    timeEl.textContent = m + ':' + s;
    ring.style.strokeDashoffset = String(length * (1 - left / total));
  }

  render();
  setInterval(function () {
    left = left > 0 ? left - 1 : total;
    render();
  }, 1000);
})();

// Форма подписки: без бэкенда, просто подтверждение.
document.getElementById('signup-form').addEventListener('submit', function (e) {
  e.preventDefault();
  const email = document.getElementById('email');
  document.getElementById('signup-note').textContent =
    'Готово! Ссылка уйдёт на ' + email.value + '.';
  email.value = '';
});
