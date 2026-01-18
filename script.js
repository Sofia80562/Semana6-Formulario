const nombre = document.getElementById("nombre");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const edad = document.getElementById("edad");
const btnEnviar = document.getElementById("btnEnviar");

const errorNombre = document.getElementById("errorNombre");
const errorEmail = document.getElementById("errorEmail");
const errorPassword = document.getElementById("errorPassword");
const errorConfirmPassword = document.getElementById("errorConfirmPassword");
const errorEdad = document.getElementById("errorEdad");

function validarNombre() {
    if (nombre.value.length < 3) {
        errorNombre.textContent = "Debe tener al menos 3 caracteres";
        nombre.className = "invalido";
        return false;
    }
    errorNombre.textContent = "";
    nombre.className = "valido";
    return true;
}

function validarEmail() {
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email.value)) {
        errorEmail.textContent = "Correo no válido";
        email.className = "invalido";
        return false;
    }
    errorEmail.textContent = "";
    email.className = "valido";
    return true;
}

function validarPassword() {
    const regexPassword = /^(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;
    if (!regexPassword.test(password.value)) {
        errorPassword.textContent = "Mínimo 8 caracteres, un número y un carácter especial";
        password.className = "invalido";
        return false;
    }
    errorPassword.textContent = "";
    password.className = "valido";
    return true;
}

function validarConfirmPassword() {
    if (password.value !== confirmPassword.value || confirmPassword.value === "") {
        errorConfirmPassword.textContent = "Las contraseñas no coinciden";
        confirmPassword.className = "invalido";
        return false;
    }
    errorConfirmPassword.textContent = "";
    confirmPassword.className = "valido";
    return true;
}

function validarEdad() {
    if (edad.value < 18) {
        errorEdad.textContent = "Debe ser mayor o igual a 18 años";
        edad.className = "invalido";
        return false;
    }
    errorEdad.textContent = "";
    edad.className = "valido";
    return true;
}

function validarFormulario() {
    const valido =
        validarNombre() &&
        validarEmail() &&
        validarPassword() &&
        validarConfirmPassword() &&
        validarEdad();

    btnEnviar.disabled = !valido;
}

nombre.addEventListener("input", validarFormulario);
email.addEventListener("input", validarFormulario);
password.addEventListener("input", validarFormulario);
confirmPassword.addEventListener("input", validarFormulario);
edad.addEventListener("input", validarFormulario);

document.getElementById("registroForm").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Formulario validado correctamente ✅");
});
