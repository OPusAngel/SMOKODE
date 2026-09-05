// Функция для выезда корзины
function toggleCart() {
  const cartElement = document.getElementById('cart');
  const isOpen = cartElement.classList.toggle('open');
  cartElement.setAttribute('aria-hidden', String(!isOpen));
}

// Пересчёт суммы
function updateTotal() {
  let total = 0;
  document.querySelectorAll('.cart-item').forEach(item => {
    const price = parseInt(item.getAttribute('data-price'));
    const qty = parseInt(item.querySelector('.quantity').textContent);
    const itemTotal = price * qty;
    item.querySelector('.item-total').textContent = itemTotal.toLocaleString() + ' ₽';
    total += itemTotal;
  });
  document.getElementById('totalPrice').textContent = total.toLocaleString() + ' ₽';
}

// Кнопки +/-
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.increase-qty').forEach(btn => {
    btn.addEventListener('click', () => {
      const qtyEl = btn.parentElement.querySelector('.quantity');
      qtyEl.textContent = (parseInt(qtyEl.textContent) + 1).toString();
      updateTotal();
    });
  });

  document.querySelectorAll('.decrease-qty').forEach(btn => {
    btn.addEventListener('click', () => {
      const qtyEl = btn.parentElement.querySelector('.quantity');
      const qty = parseInt(qtyEl.textContent);
      if (qty > 1) {
        qtyEl.textContent = (qty - 1).toString();
        updateTotal();
      }
    });
  });

  updateTotal();
});

// Обработка формы заказа
async function handleOrderSubmit(e) {
  e.preventDefault();

  const form = e.target;
  const formData = new FormData(form);

  // Добавляем данные заказа
  const quantity = document.querySelector('.quantity')?.textContent || '1';
  const total = document.getElementById('totalPrice')?.textContent || 'Не указана';

  formData.append('Количество', quantity);
  formData.append('ИТОГО', total);

  // Настройки FormSubmit
  formData.append('_subject', 'Клиент SMOKODE — новый заказ');
  formData.append('_template', 'table');
  formData.append('_captcha', 'false');
  formData.append('_url', window.location.href);

  // Сразу закрываем корзину
  toggleCart();

  try {
    const response = await fetch('https://formsubmit.co/ajax/smokode@mail.ru', {
      method: 'POST',
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    });

    if (response.ok) {
      // Показываем твоё стандартное окно
      showSuccessModal();

      // Очищаем форму
      form.reset();

    } else {
      alert('Ошибка отправки. Позвоните: +7 (999) 637-07-85');
    }

  } catch (err) {
    console.error('Ошибка отправки:', err);
    alert('Сеть недоступна. Позвоните: +7 (999) 637-07-85');
  }
}

// Функция показа модального окна (появляется мгновенно)
function showSuccessModal() {
  const existing = document.getElementById('success-modal');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.id = 'success-modal';
  modal.innerHTML = `
    <div class="modal-content">
      <div class="checkmark">✓</div>
      <h3>Мы уже приняли ваш заказ</h3>
      <p>скоро свяжемся с вами 🙂</p>
    </div>
  `;
  document.body.appendChild(modal);

  // Показываем с анимацией
  setTimeout(() => {
    modal.classList.add('show');
  }, 10);

  // 🔊 Проигрываем звук уведомления
  const audio = new Audio('message.mp3');
  audio.volume = 0.8;
  audio.play().catch(err => console.log('Звук не воспроизвелся:', err));

  // 🕒 Исчезает через 5 секунд
  setTimeout(() => {
    modal.classList.remove('show');
    setTimeout(() => modal.remove(), 800); // время анимации скрытия
  }, 5000);
}

// === АУДИО ===
const audio = document.getElementById("bgAudio");
const checkbox = document.querySelector("#audioToggle input[type='checkbox']");

// Первое нажатие включает звук
document.body.addEventListener("click", () => {
  audio.play().catch(() => {});
  if (checkbox) checkbox.checked = true;
}, { once: true });

// Синхронизация чекбокса и аудио
if (checkbox) {
  checkbox.addEventListener("change", () => {
    if (checkbox.checked) {
      audio.play().catch(() => { 
        checkbox.checked = false; 
      });
    } else {
      audio.pause();
    }
  });
}

// Lightbox для увеличения изображений
document.addEventListener('DOMContentLoaded', function () {
  // Создаём модальное окно
  const modal = document.createElement('div');
  modal.id = 'imageModal';
  modal.style.cssText = `
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0);
    z-index: 9999;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    opacity: 0;
    transition: opacity 0.4s ease, background 0.4s ease;
    pointer-events: none;
  `;
  modal.innerHTML = '<img id="modalImage" src="" alt="Электронный кальян смокод" style="max-width: 90%; max-height: 90%; object-fit: contain; border-radius: 20px; transform: scale(0.8); transition: transform 0.4s ease;">';
  document.body.appendChild(modal);

  const modalImg = document.getElementById('modalImage');

  // Открытие по клику на картинку
  const images = document.querySelectorAll('.features-extra .feature img');
  images.forEach(img => {
    img.addEventListener('click', function (e) {
      e.stopPropagation();
      modalImg.src = this.src;
      modal.style.display = 'flex';
      modal.style.pointerEvents = 'auto';
      setTimeout(() => {
        modal.style.opacity = '1';
        modal.style.background = 'rgba(0, 0, 0, 0.9)';
        modalImg.style.transform = 'scale(1)';
        document.body.style.overflow = 'hidden';
      }, 10);
    });
  });

  // Закрытие по клику НА ЛЮБУЮ ЧАСТЬ модального окна (фон ИЛИ изображение)
  modal.addEventListener('click', function (e) {
    // Закрываем, если кликнули НЕ на изображение (т.е. на фон)
    // ИЛИ можно закрывать по любому клику — как тебе удобнее
    if (e.target === modal || e.target === modalImg) {
      closeModal();
    }
  });

  // Закрытие по ESC
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.style.display === 'flex') {
      closeModal();
    }
  });

  // Функция закрытия
  function closeModal() {
    modal.style.opacity = '0';
    modal.style.background = 'rgba(0, 0, 0, 0)';
    modalImg.style.transform = 'scale(0.8)';
    modal.style.pointerEvents = 'none';
    setTimeout(() => {
      modal.style.display = 'none';
      document.body.style.overflow = '';
    }, 400);
  }
});

// Кастомный курсор только на десктопе
if (window.innerWidth > 768) {
  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  document.body.appendChild(cursor);

  const follower = document.createElement('div');
  follower.className = 'custom-cursor follower';
  document.body.appendChild(follower);

  let posX = 0, posY = 0;
  let mouseX = 0, mouseY = 0;

  const animate = () => {
    posX += (mouseX - posX) / 8;
    posY += (mouseY - posY) / 8;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
    follower.style.left = posX + 'px';
    follower.style.top = posY + 'px';
    requestAnimationFrame(animate);
  };
  animate();

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Активация при наведении
  const interactive = document.querySelectorAll('a, button, .feature, .feature img, .floating-button, #audioToggle');
  interactive.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('active'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
  });

  // Активация при клике
  document.addEventListener('mousedown', () => cursor.classList.add('active'));
  document.addEventListener('mouseup', () => cursor.classList.remove('active'));
}
