document.addEventListener('DOMContentLoaded', function () {
  const mobileBtn = document.getElementById('mobileBtn');
  const menu = document.getElementById('mobileMenu');
  const overlay = document.getElementById('overlay');
  const closeBtn = document.querySelector('.mobileClose')

  mobileBtn.addEventListener('click', function () {
    menu.style.display = 'block';
    overlay.style.display = 'block'; // se quiser exibir o overlay também
  });

  closeBtn.addEventListener('click', function () {
    menu.style.display = 'none';
    overlay.style.display = 'none'; // se quiser ocultar o overlay também
  })
});