document.addEventListener('DOMContentLoaded', function() {

  const loginForm = document.getElementById('loginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', async function(e) {
      e.preventDefault(); 
      const usuario = document.getElementById('usuario').value.trim();
      const pass = document.getElementById('pass').value.trim();

      if (!usuario || !pass) {
        alert('Por favor, completa usuario y contraseña.');
        return;
      }

      const resp = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usuario, contrasena: pass })
      });

      if (resp.ok) {
        window.location.href = "home.html";
      } else {
        alert("Usuario/correo o contraseña incorrectos.");
      }
    });
  }

  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
      const nombre = document.getElementById('nombre').value.trim();
      const apellido = document.getElementById('apellido').value.trim();
      const correo = document.getElementById('correo').value.trim();
      const usuario = document.getElementById('usuario').value.trim();
      const password = document.getElementById('password').value.trim();

      if (!nombre || !apellido || !correo || !usuario || !password) {
        alert('Todos los campos son obligatorios.');
        e.preventDefault();
      } else if (password.length < 6) {
        alert('La contraseña debe tener al menos 6 caracteres.');
        e.preventDefault();
      } else if (!validarCorreo(correo)) {
        alert('Por favor, ingresa un correo electrónico válido.');
        e.preventDefault();
      }
    });
  }

  // Validación Encuesta
  const encuestaForm = document.getElementById('encuestaForm');
  if (encuestaForm) {
    encuestaForm.addEventListener('submit', function(e) {
      const nombre = document.getElementById('nombre').value.trim();
      const modelo = document.getElementById('modelo').value;
      const opinion = document.getElementById('opinion').value.trim();

      if (!nombre || !modelo || !opinion) {
        alert('Por favor, completa todos los campos de la encuesta.');
        e.preventDefault();
      } else if (opinion.length < 6) {
        alert('Tu opinión debe tener al menos 6 caracteres.');
        e.preventDefault();
      }
    });
  }

  // Función para validar correo electrónico con expresión regular simple
  function validarCorreo(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

});
