// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function () {

    const registerForm = document.querySelector('.register-form-box');
    const loginForm = document.querySelector('.login-form-box');
    const gotoLoginButton = document.querySelector('.goto-login');
    const gotoRegisterButton = document.querySelector('.goto-register');

    initRegisterForm();


    function initRegisterForm() {
        gotoLoginButton.addEventListener("click", changeForms);
        gotoRegisterButton.addEventListener("click", changeForms);

        loginForm.style.display = 'none';
    }

    function changeForms() {
        if (loginForm.style.display == 'none') {
            registerForm.style.display = 'none';
            loginForm.style.display = 'block';
        } else {
            registerForm.style.display = 'block';
            loginForm.style.display = 'none';
        }

    }

    mostrarToast();

    function mostrarToast() {
        const toast = document.getElementById('toast');

        if (toast) {
            toast.classList.remove('hidden');

            setTimeout(() => {
                toast.classList.add('hidden');
            }, 5000); // 5 segundos
        }
    }


});