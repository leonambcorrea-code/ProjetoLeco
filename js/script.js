// Captura o formulário
const loginForm = document.getElementById("loginForm");

// Evento de login
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  // Aqui futuramente você vai integrar com Firebase
  console.log("Tentando login com:", email, password);
  alert("Login realizado (simulação)!");
});

// Esqueci minha senha
document.getElementById("forgotPassword").addEventListener("click", () => {
  alert("Função de recuperação de senha ainda não implementada.");
});

// Cadastrar
document.getElementById("register").addEventListener("click", () => {
  alert("Função de cadastro ainda não implementada.");
});