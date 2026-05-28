const form = document.getElementById("cadastroForm");
const msgSucesso = document.getElementById("msgSucesso");

// ==========================================
// MÁSCARAS DE ENTRADA (CPF E CONTATO)
// ==========================================

const cpfInput = document.querySelector('input[name="cpf"]');
const contatoInput = document.querySelector('input[name="contato"]');

// Máscara para o CPF (000.000.000-00)
cpfInput.addEventListener("input", (e) => {
  let value = e.target.value;

  // Remove tudo que não for número
  value = value.replace(/\D/g, "");

  // Limita a 11 números
  if (value.length > 11) {
    value = value.slice(0, 11);
  }

  // Aplica a formatação em blocos
  value = value.replace(/(\d{3})(\d)/, "$1.$2");
  value = value.replace(/(\d{3})(\d)/, "$1.$2");
  value = value.replace(/(\d{3})(\d{1,2})$/, "$1-$2");

  e.target.value = value;
});

// Máscara para o Contato/Telefone ((00) 00000-0000)
contatoInput.addEventListener("input", (e) => {
  let value = e.target.value;

  // Remove tudo que não for número
  value = value.replace(/\D/g, "");

  // Limita a 11 números (DDD + 9 dígitos)
  if (value.length > 11) {
    value = value.slice(0, 11);
  }

  // Aplica a formatação do DDD e do traço
  value = value.replace(/^(\d{2})(\d)/g, "($1) $2");
  value = value.replace(/(\d)(\d{4})$/, "$1-$2");

  e.target.value = value;
});

// ==========================================
// ENVIO DO FORMULÁRIO
// ==========================================

form.addEventListener("submit", (e) => {
  e.preventDefault();

  // Muda o texto do botão para indicar carregamento e evita duplo clique
  const btnSubmit = form.querySelector('button[type="submit"]');
  const textoOriginal = btnSubmit.innerText;
  btnSubmit.innerText = "Enviando...";
  btnSubmit.disabled = true;

  fetch(
    "https://script.google.com/macros/s/AKfycbxApYL_53zszaqBCEMynITzJ7CtX6lf9m-U-XkvOJCJAPeVtDWObpJyJJtc8qmogFpM/exec",
    {
      method: "POST",
      body: new FormData(form),
    },
  )
    .then(() => {
      msgSucesso.style.display = "block";
      form.reset();

      // Restaura o botão após o sucesso
      btnSubmit.innerText = textoOriginal;
      btnSubmit.disabled = false;

      setTimeout(() => (msgSucesso.style.display = "none"), 5000);
    })
    .catch((err) => {
      alert("Erro ao enviar: " + err.message);

      // Restaura o botão em caso de erro
      btnSubmit.innerText = textoOriginal;
      btnSubmit.disabled = false;
    });
});
