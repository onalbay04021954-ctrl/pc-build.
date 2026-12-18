const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.onclick = () => {
  nav.classList.toggle('open');
};

const form = document.getElementById('form');
const status = document.getElementById('status');
const push = document.getElementById('push');

form.onsubmit = (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const contact = document.getElementById('contact').value.trim();

  if (!name || !contact) {
    status.textContent = 'Заполните имя и телефон или Telegram!';
    status.style.color = '#EF4444';
  } else {
    status.textContent = 'Заявка отправлена! Мы свяжемся с вами в течение 15 минут.';
    status.style.color = '#34D399';
    
    // Показываем пуш-уведомление
    push.style.display = 'block';
    setTimeout(() => {
      push.style.display = 'none';
    }, 3000);

    form.reset();
  }
};
