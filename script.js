const lista = document.getElementById("lista");

// ===== LOCAL STORAGE =====
function salvar(dados) {
  localStorage.setItem("diario", JSON.stringify(dados));
}

function carregar() {
  return JSON.parse(localStorage.getItem("diario")) || [];
}

// ===== RENDER =====
function renderizar() {
  lista.innerHTML = "";
  const dados = carregar();

  dados.forEach((item, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${item.titulo}</strong><br>
      ${item.descricao}<br>
      <small>${item.data}</small>
      <button class="delete-btn" onclick="remover(${index})">X</button>
    `;
    lista.appendChild(li);
  });
}

// ===== ADD =====
function adicionarEntrada() {
  const titulo = document.getElementById("titulo").value;
  const descricao = document.getElementById("descricao").value;
  const data = document.getElementById("data").value;

  if (!titulo || !descricao) return alert("Preencha tudo");

  const dados = carregar();
  dados.push({ titulo, descricao, data });

  salvar(dados);
  renderizar();

  // limpa campos
  document.getElementById("titulo").value = "";
  document.getElementById("descricao").value = "";
}

// ===== REMOVE =====
function remover(index) {
  const dados = carregar();
  dados.splice(index, 1);
  salvar(dados);
  renderizar();
}

renderizar();

// ===== SERVICE WORKER =====
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js")
    .then(() => console.log("SW registrado"))
    .catch(err => console.log("Erro SW:", err));
}

// ===== INSTALL =====
let deferredPrompt;

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;

  const btn = document.createElement("button");
  btn.textContent = "📲 Instalar App";
  document.body.appendChild(btn);

  btn.onclick = () => {
    deferredPrompt.prompt();
  };
});