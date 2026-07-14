const STORAGE_KEY = 'userSettings';

const DEFAULTS = {
  username: '',
  email: '',
  theme: 'light',
  fontSize: '16',
};

const form = document.getElementById('settings-form');
const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const themeSelect = document.getElementById('theme');
const fontSizeSelect = document.getElementById('fontSize');
const resetBtn = document.getElementById('reset-btn');
const formStatus = document.getElementById('form-status');

const fields = {
  username: {
    input: usernameInput,
    errorEl: document.getElementById('username-error'),
    validate: validateUsername,
  },
  email: {
    input: emailInput,
    errorEl: document.getElementById('email-error'),
    validate: validateEmail,
  },
};

function validateUsername(value) {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'Username is required.';
  }
  if (trimmed.length < 3 || trimmed.length > 15) {
    return 'Username must be 3–15 characters.';
  }
  return '';
}

function validateEmail(value) {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'Email is required.';
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmed)) {
    return 'Please enter a valid email address.';
  }
  return '';
}

function showFieldError(field, message) {
  field.input.classList.toggle('invalid', Boolean(message));
  field.errorEl.textContent = message;
}

function validateField(name) {
  const field = fields[name];
  const message = field.validate(field.input.value);
  showFieldError(field, message);
  return !message;
}

function validateAll() {
  return Object.keys(fields).every(validateField);
}

function loadSettings() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? { ...DEFAULTS, ...JSON.parse(stored) } : { ...DEFAULTS };
  } catch {
    return { ...DEFAULTS };
  }
}

function saveSettings(settings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}

function applyAppearance(theme, fontSize) {
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.style.setProperty('--font-size-base', `${fontSize}px`);
}

function populateForm(settings) {
  usernameInput.value = settings.username;
  emailInput.value = settings.email;
  themeSelect.value = settings.theme;
  fontSizeSelect.value = settings.fontSize;
  applyAppearance(settings.theme, settings.fontSize);
}

function getFormValues() {
  return {
    username: usernameInput.value.trim(),
    email: emailInput.value.trim(),
    theme: themeSelect.value,
    fontSize: fontSizeSelect.value,
  };
}

function setStatus(message, type = '') {
  formStatus.textContent = message;
  formStatus.className = 'form-status' + (type ? ` ${type}` : '');
}

function clearAllErrors() {
  Object.values(fields).forEach((field) => showFieldError(field, ''));
}

function handleLivePreview() {
  applyAppearance(themeSelect.value, fontSizeSelect.value);
}

function handleReset() {
  clearAllErrors();
  populateForm({ ...DEFAULTS });
  localStorage.removeItem(STORAGE_KEY);
  setStatus('Settings reset to defaults.', 'success');
}

function handleSubmit(event) {
  event.preventDefault();
  clearAllErrors();

  if (!validateAll()) {
    setStatus('Please fix the errors above.', 'error');
    return;
  }

  const settings = getFormValues();
  saveSettings(settings);
  populateForm(settings);
  setStatus('Settings saved successfully.', 'success');
}

Object.keys(fields).forEach((name) => {
  const field = fields[name];
  field.input.addEventListener('blur', () => validateField(name));
  field.input.addEventListener('input', () => {
    if (field.input.classList.contains('invalid')) {
      validateField(name);
    }
  });
});

themeSelect.addEventListener('change', handleLivePreview);
fontSizeSelect.addEventListener('change', handleLivePreview);

resetBtn.addEventListener('click', handleReset);
form.addEventListener('submit', handleSubmit);

populateForm(loadSettings());
