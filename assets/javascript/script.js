// Preencha com o número real do escritório, só dígitos, com 55 e DDD (ex.: "5585XXXXXXXXX").
// Enquanto estiver vazio, os botões levam à seção de contato.
const WHATSAPP = "";

if (WHATSAPP) {
  document.querySelectorAll(".js-wa").forEach((link) => {
    const assunto = link.dataset.assunto;
    const texto = assunto
      ? `Olá! Vim pelo site e quero saber sobre: ${assunto}.`
      : "Olá! Vim pelo site e gostaria de atendimento.";
    link.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
    link.target = "_blank";
    link.rel = "noopener";
  });
}

document.getElementById("ano").textContent = new Date().getFullYear();

const alvos = document.querySelectorAll(".revela");
const flutuante = document.querySelector(".wa-fixo");

if ("IntersectionObserver" in window) {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      entrada.target.classList.add("visivel");
      observador.unobserve(entrada.target);
    });
  }, { threshold: 0.15 });
  alvos.forEach((el) => observador.observe(el));

  new IntersectionObserver(([hero]) => {
    flutuante.classList.toggle("visivel", !hero.isIntersecting);
  }, { threshold: 0.35 }).observe(document.querySelector(".hero"));
} else {
  alvos.forEach((el) => el.classList.add("visivel"));
  flutuante.classList.add("visivel");
}
