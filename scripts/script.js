document.addEventListener("DOMContentLoaded", () => {
  const mainElement = document.querySelector('main');
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");

  // LOGIN
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;
      const messageBox = document.getElementById("loginMessage");
      
      if (email && password.length >= 6) {
        if (messageBox) messageBox.textContent = "✅ Вхід виконано успішно!";
        alert("Вхід успішний!");
      } else {
        alert("Будь ласка, введіть правильні дані! Пароль має бути не менше 6 символів.");
      }
    });
  }

   // REGISTER
  if (registerForm) {
    const registrationSection = document.getElementById('registrationSection');
    const welcomeSection = document.getElementById('welcomeSection');
    
    const nameInput = document.getElementById('fullname');
    const emailInput = document.getElementById('email');
    const termsInput = document.getElementById('terms');
    
    // Елементи помилок
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const termsError = document.getElementById('termsError');

    const userNameDisplay = document.getElementById('userNameDisplay');
    const userEmailDisplay = document.getElementById('userEmailDisplay');
    const logoutBtn = document.getElementById('logoutBtn');

    const STORAGE_KEY = 'userData_LR8';

    // ФУНКЦІЇ

    // Відображення або приховування помилки
    function displayError(input, errorBlock, msg) {
      if (input.type !== 'checkbox') {
          input.setCustomValidity(msg);
      }
      
      if (msg) {
        input.classList.add('invalid');
        input.classList.remove('valid');
        if (errorBlock) errorBlock.textContent = msg;
      } else {
        input.classList.remove('invalid');
        input.classList.add('valid');
        if (errorBlock) errorBlock.textContent = '';
      }
    }

    // Main func
    function validateForm() {
      let isValid = true;

      // Перевірка імені (ПІБ)
      if (nameInput.value.trim().length < 3) {
        displayError(nameInput, nameError, "Ім'я має містити мінімум 3 літери");
        isValid = false;
      } else {
        displayError(nameInput, nameError, "");
      }

      // Перевірка Email (Regex)
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailInput.value)) {
        displayError(emailInput, emailError, "Введіть коректний Email (наприклад, user@test.com)");
        isValid = false;
      } else {
        displayError(emailInput, emailError, "");
      }

      // Перевірка чекбокса умов
      if (!termsInput.checked) {
        displayError(termsInput, termsError, "Ви маєте погодитись з умовами");
        isValid = false;
      } else {
        displayError(termsInput, termsError, "");
      }

      return isValid;
    }

    // Збереження даних у LocalStorage
    function saveUser() {
      const data = {
        name: nameInput.value,
        email: emailInput.value
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }

    // Показ екрану привітання
    function showWelcome(data) {
      userNameDisplay.textContent = data.name;
      userEmailDisplay.textContent = data.email;
      registrationSection.classList.add('hidden');
      welcomeSection.classList.remove('hidden');
    }

    // Показ форми (Вихід)
    function showForm() {
      localStorage.removeItem(STORAGE_KEY);
      registrationSection.classList.remove('hidden');
      welcomeSection.classList.add('hidden');
      registerForm.reset();
      
      // Скидання стилів валідації
      [nameInput, emailInput, termsInput].forEach(el => {
        el.classList.remove('valid', 'invalid');
      });
      [nameError, emailError, termsError].forEach(el => {
         if(el) el.textContent = '';
      });
    }

    // При завантаженні: перевірка LocalStorage
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      showWelcome(JSON.parse(savedData));
    }

    // Submit форми
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (validateForm()) {
        saveUser();
        const data = { name: nameInput.value, email: emailInput.value };
        showWelcome(data);
        alert("Реєстрація успішна!");
      }
    });

    // Валідація в реальному часі (input/change)
    nameInput.addEventListener('input', () => validateForm());
    emailInput.addEventListener('input', () => validateForm());
    termsInput.addEventListener('change', () => validateForm());

    if (logoutBtn) {
        logoutBtn.addEventListener('click', showForm);
    }
  }
});