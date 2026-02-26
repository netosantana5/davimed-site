/* =============================================
   DAVIMED – Equipamentos Médicos
   Script Principal
   ============================================= */

// ---- Menu Mobile ----
const menuToggle = document.getElementById('menuToggle');
const navMobile = document.getElementById('navMobile');

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('open');
  navMobile.classList.toggle('open');
});

function closeMenu() {
  menuToggle.classList.remove('open');
  navMobile.classList.remove('open');
}

// ---- Header Scroll ----
const header = document.getElementById('header');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});

// ---- Voltar ao Topo ----
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---- Tabs de Equipamentos ----
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;

    // Remove active de todos
    tabBtns.forEach(b => b.classList.remove('active'));
    tabContents.forEach(c => c.classList.remove('active'));

    // Ativa o clicado
    btn.classList.add('active');
    const targetContent = document.getElementById('tab-' + target);
    if (targetContent) {
      targetContent.classList.add('active');
    }
  });
});

// ---- Formulário de Contato ----
function handleSubmit(event) {
  event.preventDefault();

  const form = document.getElementById('contactForm');
  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const whatsapp = document.getElementById('whatsapp').value.trim();
  const assunto = document.getElementById('assunto').value.trim();

  if (!nome || !email || !whatsapp || !assunto) {
    alert('Por favor, preencha todos os campos obrigatórios.');
    return;
  }

  // Monta a mensagem para WhatsApp
  const mensagem = encodeURIComponent(
    `Olá! Vim pelo site da Davimed.\n\n` +
    `*Nome:* ${nome}\n` +
    `*E-mail:* ${email}\n` +
    `*WhatsApp:* ${whatsapp}\n\n` +
    `*Mensagem:*\n${assunto}`
  );

  // Abre WhatsApp com a mensagem
  window.open(`https://wa.me/5571996210540?text=${mensagem}`, '_blank');

  // Mostra mensagem de sucesso
  form.style.display = 'none';
  document.getElementById('formSuccess').style.display = 'block';
}

// ---- Animação de entrada dos elementos ----
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-in');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Elementos para animar
document.querySelectorAll('.card, .diferencial, .model-group, .info-item, .check-list li').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

// Adiciona a classe que ativa a animação
const style = document.createElement('style');
style.textContent = `.animate-in { opacity: 1 !important; transform: translateY(0) !important; }`;
document.head.appendChild(style);

// ---- Smooth scroll para links âncora ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const headerHeight = 72;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }
  });
});

// ---- Highlight nav link ativo ----
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-desktop a[href^="#"]');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.style.color = '';
    link.style.background = '';
    if (link.getAttribute('href') === '#' + current) {
      link.style.color = 'var(--green-main)';
      link.style.background = 'var(--green-light)';
    }
  });
});
