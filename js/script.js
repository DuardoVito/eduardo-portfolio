/* =========================================================
   EDUARDO VICTOR — PORTFÓLIO
   Script principal: menu mobile, header ao rolar, animações
   de entrada e envio do formulário de contato.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Header muda de fundo ao rolar a página ---- */
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---- Menu mobile (hamburguer) ---- */
  const toggle = document.querySelector('.nav-toggle');
  const mobileNav = document.querySelector('.nav-mobile');
  if (toggle && mobileNav) {
    const closeMenu = () => {
      toggle.setAttribute('aria-expanded', 'false');
      mobileNav.classList.remove('is-open');
      document.body.style.overflow = '';
    };
    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      mobileNav.classList.toggle('is-open', !isOpen);
      document.body.style.overflow = !isOpen ? 'hidden' : '';
    });
    mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  }

  /* ---- Marca o link ativo do menu conforme a seção visível ---- */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-desktop a[href*="#"]');
  if (sections.length && navLinks.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.toggle('is-active', link.getAttribute('href').endsWith('#' + id));
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(sec => spy.observe(sec));
  }

  /* ---- Animação de entrada (fade + sobe) ao rolar ---- */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const reveal = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          reveal.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => reveal.observe(el));
  }

  /* ---- Envio do formulário de contato (Formspree) ---- */
  const form = document.querySelector('#contact-form');
  if (form) {
    const status = document.querySelector('#form-status');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Campo "armadilha" anti-spam: se estiver preenchido, ignora o envio
      const honeypot = form.querySelector('input[name="_gotcha"]');
      if (honeypot && honeypot.value) return;

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalLabel = submitBtn.textContent;
      submitBtn.textContent = 'Enviando...';
      submitBtn.disabled = true;

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          status.textContent = 'Mensagem enviada! Retorno em breve para o contato informado.';
          status.className = 'form-status is-visible is-success';
          form.reset();
        } else {
          status.textContent = 'Não foi possível enviar agora. Tente novamente ou use o e-mail direto.';
          status.className = 'form-status is-visible is-error';
        }
      } catch (err) {
        status.textContent = 'Não foi possível enviar agora. Tente novamente ou use o e-mail direto.';
        status.className = 'form-status is-visible is-error';
      } finally {
        submitBtn.textContent = originalLabel;
        submitBtn.disabled = false;
      }
    });
  }

});
