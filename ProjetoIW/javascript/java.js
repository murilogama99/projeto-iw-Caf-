// Seleção dos elementos do DOM
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');

const btnGoToRegister = document.getElementById('go-to-register');
const btnGoToLogin = document.getElementById('go-to-login');

// Parte que faz o login ir pro cadastro
btnGoToRegister.addEventListener('click', () => {
    loginForm.classList.remove('active');
    registerForm.classList.add('active');
});

// Parte que faz o cadastro ir pro login
btnGoToLogin.addEventListener('click', () => {
    registerForm.classList.remove('active');
    loginForm.classList.add('active');
});


document.getElementById('form-login-action').addEventListener('submit', (event) => {
    event.preventDefault(); 
    
    const email = document.getElementById('login-email').value;
    const senha = document.getElementById('login-senha').value;

    
    console.log('Tentativa de Login:', { email, senha });
    alert(`Bem-vindo de volta! Login efetuado para: ${email}`);
    window.location.href = 'index.html';
    

});


document.getElementById('form-register-action').addEventListener('submit', (event) => {
    event.preventDefault(); 
    
    const nome = document.getElementById('reg-nome').value;
    const email = document.getElementById('reg-email').value;
    const senha = document.getElementById('reg-senha').value;

    // Simulação de cadastro:
    console.log('Novo Cadastro:', { nome, email, senha });
    alert(`Conta criada com sucesso para ${nome}! Faça seu login.`);
    
    // Após cadastrar, joga o usuário automaticamente de volta para a tela de login
    registerForm.classList.remove('active');
    loginForm.classList.add('active');
});