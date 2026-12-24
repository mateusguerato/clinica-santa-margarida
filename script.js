/* 1. Funções Auxiliares */
const zap = (num, msg) =>
  `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;

const iniciais = (nome) =>
  nome
    .split(" ")
    .slice(1)
    .map((p) => p[0])
    .join("");

const avatar = m => m.foto
  ? `<img class="avatar" src="${m.foto}" alt="Foto de ${m.nome}">`
  : `<div class="avatar" aria-hidden="true">${iniciais(m.nome)}</div>`;

/* 2. Links do WhatsApp */

document.querySelectorAll("[data-zap]").forEach((a) => {
  a.href = zap(CLINICA_WHATSAPP, "Olá! Gostaria de agendar uma consulta.");
  a.target = "_blank";
  a.rel = "noopener";
});

/* 3. Menu de Navegação (Mobile) */

const menu = document.getElementById("menu");
const nav = document.querySelector("nav");

const fecharMenu = () => {
  nav.classList.remove("aberto");
  menu.setAttribute("aria-expanded", "false");
};

menu?.addEventListener("click", () => {
  const estaAberto = nav.classList.toggle("aberto");
  menu.setAttribute("aria-expanded", estaAberto);
});

nav?.addEventListener("click", (e) => {
  if (e.target.matches("a")) {
    fecharMenu();
  }
});

/* 4. Listagem de Médicos (Página Inicial) */

const lista = document.getElementById("lista-medicos");

if (lista) {
  lista.innerHTML = MEDICOS.map(
    (m) => `
      <a class="medico" href="medico.html?id=${m.id}">
        <div class="avatar" aria-hidden="true">${avatar(m)}</div>
        <h3>${m.nome}</h3>
        <p>
          ${m.especialidade}<br>
          ${m.crm} | ${m.rqe}
        </p>
      </a>
    `
  ).join("");
}

/* 5. Perfil do Médico (Página Individual) */

const perfil = document.getElementById("perfil");

if (perfil) {
  const idParam = new URLSearchParams(location.search).get("id");
  const medico = MEDICOS.find((x) => x.id === idParam);

  if (!medico) {
    perfil.innerHTML = `
      <h1>Médico não encontrado</h1>
      <a href="index.html#medicos">Ver o corpo médico</a>
    `;
  } else {
    document.title = `${medico.nome} | Clínica Santa Margarida`;

    perfil.innerHTML = `
       ${avatar(medico)}
      <h1>${medico.nome}</h1>
      <p>${medico.especialidade} | ${medico.crm} | ${medico.rqe}</p>

      <dl>
        <dt>Formação</dt>
        <dd>${medico.formacao}</dd>

        <dt>Sobre a consulta</dt>
        <dd>${medico.consulta}</dd>

        <dt>Atendimento</dt>
        <dd>${medico.atendimento}</dd>
      </dl>

      <br>

      <a
        class="btn"
        target="_blank"
        rel="noopener"
        href="${zap(medico.whatsapp, `Olá! Gostaria de agendar com ${medico.nome}.`)}"
      >
        Agendar pelo WhatsApp
      </a>
    `;
  }
}
