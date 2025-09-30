// Funciones para cambiar entre formularios
function switchToRegister() {
  document.getElementById('loginContainer').classList.add('hidden');
  setTimeout(() => {
    document.getElementById('registerContainer').classList.remove('hidden');
  }, 300);
}

function switchToLogin() {
  document.getElementById('registerContainer').classList.add('hidden');
  setTimeout(() => {
    document.getElementById('loginContainer').classList.remove('hidden');
  }, 300);
}

// Eventos de los enlaces
document.getElementById('showRegister').addEventListener('click', (e) => {
  e.preventDefault();
  switchToRegister();
});

document.getElementById('showLogin').addEventListener('click', (e) => {
  e.preventDefault();
  switchToLogin();
});

// === REGISTRO ===
document.getElementById('registerForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = document.getElementById('registerEmail').value.trim();
  const password = document.getElementById('registerPassword').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  const messageEl = document.getElementById('registerMessage');
  const btn = document.getElementById('registerBtn');

  // Limpiar mensaje anterior
  messageEl.textContent = '';
  messageEl.className = 'message';

  // Validaciones básicas
  if (password !== confirmPassword) {
    messageEl.textContent = '❌ Las contraseñas no coinciden.';
    messageEl.className = 'message error';
    return;
  }

  if (password.length < 6) {
    messageEl.textContent = '❌ La contraseña debe tener al menos 6 caracteres.';
    messageEl.className = 'message error';
    return;
  }

  // Enviar al backend
  btn.disabled = true;
  btn.textContent = 'Creando cuenta...';

  try {
    const response = await fetch('http://localhost:5000/api/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (data.success) {
      messageEl.textContent = `✅ ¡Cuenta creada! Hemos enviado un correo de confirmación a ${email}.`;
      messageEl.className = 'message success';

      // Volver al login después de 2 segundos
      setTimeout(() => {
        switchToLogin();
        document.getElementById('loginEmail').value = email;
        messageEl.textContent = '';
        messageEl.className = 'message';
        btn.disabled = false;
        btn.textContent = 'Crear Cuenta';
      }, 2000);
    } else {
      messageEl.textContent = `❌ ${data.message}`;
      messageEl.className = 'message error';
      btn.disabled = false;
      btn.textContent = 'Crear Cuenta';
    }
  } catch (error) {
    console.error('Error:', error);
    messageEl.textContent = '❌ Error de conexión con el servidor.';
    messageEl.className = 'message error';
    btn.disabled = false;
    btn.textContent = 'Crear Cuenta';
  }
});

// === LOGIN ===
document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const messageEl = document.getElementById('loginMessage');

  messageEl.textContent = '';
  messageEl.className = 'message';

  const btn = document.querySelector('#loginForm button');
  btn.disabled = true;
  btn.textContent = 'Iniciando...';

  try {
    const response = await fetch('http://localhost:5000/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (data.success) {
      messageEl.textContent = `✅ Bienvenido, ${email.split('@')[0]}!`;
      messageEl.className = 'message success';

      // Aquí podrías redirigir a un dashboard
      // window.location.href = '/dashboard.html';

      // O limpiar y mantener en la página
      setTimeout(() => {
        messageEl.textContent = '';
        btn.disabled = false;
        btn.textContent = 'Continuar';
      }, 1500);
    } else {
      messageEl.textContent = `❌ ${data.message}`;
      messageEl.className = 'message error';
      btn.disabled = false;
      btn.textContent = 'Continuar';
    }
  } catch (error) {
    console.error('Error:', error);
    messageEl.textContent = '❌ No se pudo conectar con el servidor.';
    messageEl.className = 'message error';
    btn.disabled = false;
    btn.textContent = 'Continuar';
  }
});