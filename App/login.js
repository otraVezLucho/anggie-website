const registrarse = document.querySelector('.register-a');
registrarse.addEventListener('click',mostrar_container_registro);

const login_container = document.querySelector('.login-container');
const register_container = document.querySelector('.register-container-hidden');
function mostrar_container_registro(){
    
    login_container.classList.toggle('login-container-none');
    register_container.classList.toggle('register-container');
    console.log("entro");

}