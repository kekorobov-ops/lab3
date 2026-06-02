/* ============================================
   1. Бургер-меню (мобильная навигация)
   ============================================ */
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

burger.addEventListener('click', () => {
  burger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

// Закрываем меню при клике на ссылку
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

/* ============================================
   2. Навбар: тень при прокрутке
   ============================================ */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

/* ============================================
   3. Кнопка «Скачать резюме» (заглушка)
   ============================================ */
document.getElementById('downloadBtn').addEventListener('click', (e) => {
  e.preventDefault();
  alert('📄 Здесь будет ссылка на PDF-файл резюме.\nДля GitHub Pages положите файл resume.pdf в корень репозитория.');
});

/* ============================================
   4. Аккордеон: раскрывающиеся описания
      в секции «Опыт работы»
   ============================================ */
document.querySelectorAll('.timeline__toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.target;
    const details = document.getElementById(targetId);
    const arrow = btn.querySelector('.arrow');

    // Переключаем класс open
    details.classList.toggle('open');
    arrow.classList.toggle('rotated');

    // Меняем текст кнопки
    btn.childNodes[0].textContent = details.classList.contains('open')
      ? 'Свернуть '
      : 'Подробнее ';
  });
});

/* ============================================
   5. Анимация появления секций при скролле
      (Intersection Observer API)
   ============================================ */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Перестаем наблюдать после появления (одноразовая анимация)
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15,   // Секция видна на 15%
  rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

/* ============================================
   6. Анимация прогресс-баров при появлении
   ============================================ */
const skillBars = document.querySelectorAll('.skill-bar__fill');

const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const width = entry.target.dataset.width;
      entry.target.style.width = width + '%';
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

skillBars.forEach(bar => barObserver.observe(bar));

/* ============================================
   7. Кнопка «Наверх»
   ============================================ */
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('visible', window.scrollY > 500);
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ============================================
   8. Форма обратной связи с валидацией
   ============================================ */
const contactForm = document.getElementById('contactForm');
const toast = document.getElementById('toast');

// Регулярное выражение для проверки email
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Валидация одного поля
function validateField(input, condition) {
  const group = input.closest('.form-group');
  if (condition) {
    group.classList.remove('error');
    group.classList.add('success');
    return true;
  } else {
    group.classList.remove('success');
    group.classList.add('error');
    return false;
  }
}

// Проверка при вводе (реактивная валидация)
document.getElementById('name').addEventListener('input', function () {
  validateField(this, this.value.trim().length >= 2);
});

document.getElementById('email').addEventListener('input', function () {
  validateField(this, emailRegex.test(this.value.trim()));
});

document.getElementById('message').addEventListener('input', function () {
  validateField(this, this.value.trim().length >= 10);
});

// Обработка отправки формы
contactForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const message = document.getElementById('message');

  // Валидируем все поля
  const isNameValid = validateField(name, name.value.trim().length >= 2);
  const isEmailValid = validateField(email, emailRegex.test(email.value.trim()));
  const isMessageValid = validateField(message, message.value.trim().length >= 10);

  if (isNameValid && isEmailValid && isMessageValid) {
    // Показываем уведомление
    toast.classList.add('show');

    // Очищаем форму
    contactForm.reset();
    document.querySelectorAll('.form-group').forEach(g => {
      g.classList.remove('success', 'error');
    });

    // Скрываем уведомление через 3 секунды
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  } else {
    // Подсвечиваем первое невалидное поле
    const firstError = contactForm.querySelector('.form-group.error input, .form-group.error textarea');
    if (firstError) firstError.focus();
  }
});

/* ============================================
   9. Подсветка активного пункта навигации
   ============================================ */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.navbar__links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navItems.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});
