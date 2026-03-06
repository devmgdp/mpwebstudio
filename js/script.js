gsap.registerPlugin(ScrollTrigger);

// # Mouse Follower
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0 });
    gsap.to(follower, { x: e.clientX - 11, y: e.clientY - 11, duration: 0.3 });
});

// # Hero
const tl = gsap.timeline();
tl.from(".logo", { opacity: 0, x: -50, duration: 1, ease: "power4.out" })
  .from(".nav-links li", { opacity: 0, y: -20, stagger: 0.1, duration: 0.8 }, "-=0.5")
  .from(".reveal", { opacity: 0, y: 80, stagger: 0.2, duration: 1.2, ease: "power4.out" }, "-=1");

// # Scroll Reveal
gsap.utils.toArray('section').forEach(section => {
    gsap.from(section, {
        scrollTrigger: {
            trigger: section,
            start: "top 85%",
        },
        opacity: 0,
        y: 100,
        filter: "blur(10px)",
        duration: 1.5,
        ease: "power3.out"
    });
});

// # Parallax to Stat Cards
gsap.to(".stat-card", {
    scrollTrigger: {
        trigger: ".stats",
        scrub: true
    },
    y: (i, target) => -target.dataset.speed * 500,
    ease: "none"
});

// # Number counter - animation
const counters = document.querySelectorAll(".counter");
counters.forEach(counter => {
    gsap.from(counter, {
        scrollTrigger: {
            trigger: counter,
            start: "top 90%",
        },
        innerText: 0,
        duration: 3,
        snap: { innerText: 1 },
        ease: "power1.out"
    });
});


// # button style
const btns = document.querySelectorAll('.btn-main');
btns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const { left, top, width, height } = btn.getBoundingClientRect();
        const x = e.clientX - left - width / 2;
        const y = e.clientY - top - height / 2;
        gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.3 });
    });
    btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
    });
});


// # Background Parallax (Grid)
gsap.to(".bg-grid", {
    scrollTrigger: {
        scrub: true
    },
    y: -200,
    ease: "none"
});

// Mobile Menu
const menuToggle = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close menu on click link
navItems.forEach(item => {
    item.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
    });
});


// # Carousel of testimonial
const container = document.querySelector('.testimonial-container');
const cards = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.getElementById('prev-test');
const nextBtn = document.getElementById('next-test');

let currentIndex = 0;

function updateCarousel(index) {
    // move to container
    container.style.transform = `translateX(-${index * 100}%)`;
    
    // update class .active
    cards.forEach((card, i) => {
        card.classList.toggle('active', i === index);
    });
    
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % cards.length;
    updateCarousel(currentIndex);
});

prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + cards.length) % cards.length;
    updateCarousel(currentIndex);
});

// Auto-play
setInterval(() => {
    currentIndex = (currentIndex + 1) % cards.length;
    updateCarousel(currentIndex);
}, 5000);

document.getElementById('load-more').addEventListener('click', function() {
    const hiddenProjects = document.querySelectorAll('.project-card.hidden');
    
    hiddenProjects.forEach((project, index) => {
        // Show card
        project.style.display = 'block';
        
        // GSAP animation
        gsap.to(project, {
            display: 'block',
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: index * 0.2,
            ease: "power2.out"
        });
        
        // Remove class .hidden
        project.classList.remove('hidden');
    });

    this.style.display = 'none';
});


// Smoth Scroll | Lenis
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  wheelMultiplier: 1,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);


// Contact Form with Formspree
const form = document.getElementById("contact-form");
const btnSubmit = document.getElementById("btn-submit");

async function handleSubmit(event) {
  event.preventDefault(); // Impede o recarregamento da página
  
  const data = new FormData(event.target);
  btnSubmit.innerHTML = "Enviando...";
  btnSubmit.disabled = true;

  fetch(event.target.action, {
    method: form.method,
    body: data,
    headers: {
      'Accept': 'application/json'
    }
  }).then(response => {
    if (response.ok) {
      btnSubmit.innerHTML = "Mensagem Enviada! ✅";
      form.reset(); // Limpa o formulário
      setTimeout(() => {
        btnSubmit.innerHTML = "Solicitar Orçamento Grátis";
        btnSubmit.disabled = false;
      }, 5000);
    } else {
      response.json().then(data => {
        if (Object.hasOwn(data, 'errors')) {
          alert(data["errors"].map(error => error["message"]).join(", "));
        } else {
          alert("Ops! Ocorreu um erro ao enviar.");
        }
      })
    }
  }).catch(error => {
    alert("Erro de conexão. Tente novamente mais tarde.");
  });
}

form.addEventListener("submit", handleSubmit);
