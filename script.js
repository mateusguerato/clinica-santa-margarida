const zap = (num, msg) => `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
const iniciais = nome => nome.split(" ").slice(1).map(p => p[0]).join("");

document.querySelectorAll("[data-zap]").forEach(a => {
  a.href = zap(CLINICA_WHATSAPP, "Olá! Gostaria de agendar uma consulta.");
  a.target = "_blank"; a.rel = "noopener";
});

const menu = document.getElementById("menu");
const nav = document.querySelector("nav");
const fechar = () => { nav.classList.remove("aberto"); menu.setAttribute("aria-expanded", "false"); };
menu?.addEventListener("click", () => menu.setAttribute("aria-expanded", nav.classList.toggle("aberto")));
nav?.addEventListener("click", e => { if (e.target.matches("a")) fechar(); });

const lista = document.getElementById("lista-medicos");
if (lista) lista.innerHTML = MEDICOS.map(m => `
  <a class="medico" href="medico.html?id=${m.id}">
    <div class="avatar" aria-hidden="true">${iniciais(m.nome)}</div>
    <h3>${m.nome}</h3><p>${m.especialidade}<br>${m.crm} | ${m.rqe}</p>
  </a>`).join("");

const perfil = document.getElementById("perfil");
if (perfil) {
  const m = MEDICOS.find(x => x.id === new URLSearchParams(location.search).get("id"));
  if (!m) perfil.innerHTML = `<h1>Médico não encontrado</h1><a href="index.html#medicos">Ver o corpo médico</a>`;
  else {
    document.title = `${m.nome} | Clínica Santa Margarida`;
    perfil.innerHTML = `
      <div class="avatar" aria-hidden="true">${iniciais(m.nome)}</div>
      <h1>${m.nome}</h1><p>${m.especialidade} | ${m.crm} | ${m.rqe}</p>
      <dl><dt>Formação</dt><dd>${m.formacao}</dd><dt>Sobre a consulta</dt><dd>${m.consulta}</dd>
      <dt>Atendimento</dt><dd>${m.atendimento}</dd></dl><br>
      <a class="btn" target="_blank" rel="noopener" href="${zap(m.whatsapp, `Olá! Gostaria de agendar com ${m.nome}.`)}">Agendar pelo WhatsApp</a>`;
  }
}
