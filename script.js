const form = document.getElementById("cadastroForm");
const msgSucesso = document.getElementById("msgSucesso");

form.addEventListener("submit", (e) => {
  e.preventDefault();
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
      setTimeout(() => (msgSucesso.style.display = "none"), 5000);
    })
    .catch((err) => alert("Erro ao enviar: " + err.message));
});