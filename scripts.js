const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // ── ANIMAÇÃO DOS NÚMEROS ──
    function animateCounter(el, target, duration = 1800) {
      const suffix = target.toString().replace(/[0-9]/g, ''); // ex: "+", "%"
      const number = parseInt(target);
      let start = null;

      function easeOutQuart(t) {
        return 1 - Math.pow(1 - t, 4);
      }

      function step(timestamp) {
        if (!start) start = timestamp;
        const elapsed = timestamp - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeOutQuart(progress);
        const current = Math.floor(eased * number);

        el.textContent = current.toLocaleString('pt-BR') + suffix;

        if (progress < 1) requestAnimationFrame(step);
      }

      requestAnimationFrame(step);
    }

    // Dispara quando a seção de números entra na tela
    const numObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          document.querySelectorAll('.num-value').forEach(el => {
            const raw = el.textContent.trim(); // ex: "20+", "1.400", "96%", "5"
            animateCounter(el, raw, 1800);
          });
          numObserver.disconnect(); // roda só uma vez
        }
      });
    }, { threshold: 0.4 });

    numObserver.observe(document.querySelector('#numeros'));

/*
  Passo-a-passo:
    1- Capturar os dados do formulario
    2- Formatar a mensagem
    3- Abrir link do Whatsapp
*/

  const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('telefone');
const areaTypes = document.getElementById('area');
const messageInput = document.getElementById('mensagem');


const buttonSubmit = document.querySelector(".form-submit");


