// ----------------------------------------------------
// 1. Custom Interactive Cursor
// ----------------------------------------------------
const cursor = document.querySelector('.custom-cursor');
const follower = document.querySelector('.custom-cursor-follower');
const links = document.querySelectorAll('a, button, .skill-card, input, textarea');

let mouseX = 0, mouseY = 0;
let posX = 0, posY = 0;

// Only apply custom mouse cursor on non-touch screens
const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

if (!isTouchDevice) {
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });

    // Smooth follower effect using requestAnimationFrame
    function updateFollower() {
        posX += (mouseX - posX) * 0.12;
        posY += (mouseY - posY) * 0.12;
        
        follower.style.left = posX + 'px';
        follower.style.top = posY + 'px';
        
        requestAnimationFrame(updateFollower);
    }
    updateFollower();

    // Expand cursor hover effect
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            cursor.style.width = '16px';
            cursor.style.height = '16px';
            follower.style.transform = 'translate(-50%, -50%) scale(1.6)';
            follower.style.backgroundColor = 'rgba(102, 252, 241, 0.08)';
            follower.style.borderColor = 'var(--accent-primary)';
        });
        link.addEventListener('mouseleave', () => {
            cursor.style.width = '8px';
            cursor.style.height = '8px';
            follower.style.transform = 'translate(-50%, -50%) scale(1)';
            follower.style.backgroundColor = 'transparent';
            follower.style.borderColor = 'rgba(102, 252, 241, 0.4)';
        });
    });
} else {
    // Hide cursor elements on touch devices
    if (cursor) cursor.style.display = 'none';
    if (follower) follower.style.display = 'none';
}

// ----------------------------------------------------
// 1b. Mobile Navigation Menu Toggle
// ----------------------------------------------------
const menuToggle = document.getElementById('mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-item');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking a link
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

// ----------------------------------------------------
// 2. Interactive Three.js 3D Background Canvas
// ----------------------------------------------------
const canvas = document.getElementById('webgl-canvas');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Create a field of 3D floating particle constellations
const particlesCount = 200;
const positions = new Float32Array(particlesCount * 3);
const colors = new Float32Array(particlesCount * 3);

for (let i = 0; i < particlesCount * 3; i += 3) {
    // Spread randomly in space
    positions[i] = (Math.random() - 0.5) * 15;
    positions[i + 1] = (Math.random() - 0.5) * 15;
    positions[i + 2] = (Math.random() - 0.5) * 15;

    // Use nice cyber teal colors
    colors[i] = 0.4;     // R
    colors[i + 1] = 0.98; // G
    colors[i + 2] = 0.94; // B
}

const particlesGeometry = new THREE.BufferGeometry();
particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

// Minimalist circle particle texture
const pMaterial = new THREE.PointsMaterial({
    size: 0.06,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending
});

const particleSystem = new THREE.Points(particlesGeometry, pMaterial);
scene.add(particleSystem);

camera.position.z = 5;

// Handle window resizing
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Gentle mouse tracking parallax effect on 3D particles
let targetX = 0;
let targetY = 0;

document.addEventListener('mousemove', (event) => {
    targetX = (event.clientX - window.innerWidth / 2) * 0.0003;
    targetY = (event.clientY - window.innerHeight / 2) * 0.0003;
});

// Animation Loop
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);

    const elapsedTime = clock.getElapsedTime();

    // Rotate particles slowly
    particleSystem.rotation.y = elapsedTime * 0.03;
    particleSystem.rotation.x = elapsedTime * 0.01;

    // Interactivity physics damping (inertia)
    camera.position.x += (targetX - camera.position.x) * 0.05;
    camera.position.y += (-targetY - camera.position.y) * 0.05;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
}
animate();

// ----------------------------------------------------
// 3. GSAP Entry and Scroll Trigger Animations
// ----------------------------------------------------
gsap.registerPlugin(ScrollTrigger);

// Hero Entrance
const tl = gsap.timeline();
tl.from('.navbar', { y: -100, opacity: 0, duration: 1, ease: 'power4.out' })
  .from('.availability-badge', { opacity: 0, scale: 0.8, duration: 0.6, ease: 'back.out(1.7)' }, '-=0.4')
  .from('.tagline', { opacity: 0, y: 20, duration: 0.6, ease: 'power3.out' }, '-=0.4')
  .from('.hero-name', { opacity: 0, y: 40, duration: 0.8, ease: 'power4.out' }, '-=0.4')
  .from('.hero-title', { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out' }, '-=0.6')
  .from('.hero-location', { opacity: 0, y: 20, duration: 0.6, ease: 'power3.out' }, '-=0.6')
  .from('.social-badges .badge', { opacity: 0, scale: 0.8, stagger: 0.15, duration: 0.6, ease: 'back.out(1.7)' }, '-=0.4')
  .from('.hero-cta .btn', { opacity: 0, y: 20, stagger: 0.15, duration: 0.6, ease: 'power3.out' }, '-=0.4')
  .from('.hero-profile-container', { opacity: 0, scale: 0.8, duration: 1, ease: 'power3.out' }, '-=0.6')
  .from('.scroll-indicator', { opacity: 0, duration: 1 }, '-=0.2');

// Scroll Animations for section headers
document.querySelectorAll('.section-header').forEach(header => {
    gsap.from(header, {
        scrollTrigger: {
            trigger: header,
            start: 'top 85%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        x: -50,
        duration: 1,
        ease: 'power3.out'
    });
});

// Scroll Animations for About text & card
gsap.from('.about-text', {
    scrollTrigger: {
        trigger: '.about-grid',
        start: 'top 80%'
    },
    opacity: 0,
    y: 50,
    duration: 1.2,
    ease: 'power3.out'
});

gsap.from('.info-card', {
    scrollTrigger: {
        trigger: '.about-grid',
        start: 'top 80%'
    },
    opacity: 0,
    x: 50,
    duration: 1.2,
    ease: 'power3.out'
});

// Experience & Education timelines stagger
document.querySelectorAll('.timeline-item').forEach(item => {
    gsap.from(item, {
        scrollTrigger: {
            trigger: item,
            start: 'top 85%'
        },
        opacity: 0,
        x: -30,
        duration: 0.8,
        ease: 'power3.out'
    });
});

// Skills cards cascade - trigger per card so they always animate in view
document.querySelectorAll('.skills-category').forEach((card, index) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            toggleActions: 'play none none none',
            once: true
        },
        opacity: 0,
        y: 50,
        duration: 1,
        delay: index * 0.15,
        ease: 'power3.out',
        onComplete: () => {
            card.style.opacity = '1'; // Ensure visible after animation
        }
    });
});

// Animate progress bars on scroll — trigger per skill category for accuracy
// (Progress bars removed — replaced with skill tag cards)

// Projects cards cascade - trigger per card so they always appear
document.querySelectorAll('.project-card').forEach((card, index) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            toggleActions: 'play none none none',
            once: true
        },
        opacity: 0,
        y: 50,
        duration: 0.8,
        delay: index * 0.1,
        ease: 'power3.out',
        onComplete: () => {
            card.style.opacity = '1'; // Ensure always visible
        }
    });
});

// Contact items and form
gsap.from('.contact-info', {
    scrollTrigger: {
        trigger: '.contact-wrapper',
        start: 'top 85%'
    },
    opacity: 0,
    x: -50,
    duration: 1,
    ease: 'power3.out'
});

gsap.from('.contact-form', {
    scrollTrigger: {
        trigger: '.contact-wrapper',
        start: 'top 85%'
    },
    opacity: 0,
    x: 50,
    duration: 1,
    ease: 'power3.out'
});

// ----------------------------------------------------
// 7. Floating Tech Icons Background Generator
// ----------------------------------------------------
(function generateTechBg() {
    const layer = document.getElementById('tech-bg-layer');
    if (!layer) return;

    const techs = [
        { label: 'C#',          icon: 'fa-solid fa-code' },
        { label: 'MySQL',       icon: 'fa-solid fa-database' },
        { label: 'CSS3',        icon: 'fa-brands fa-css3-alt' },
        { label: 'Bootstrap',   icon: 'fa-brands fa-bootstrap' },
        { label: '.NET',        icon: 'fa-solid fa-gears' },
        { label: 'HTML5',       icon: 'fa-brands fa-html5' },
        { label: 'jQuery',      icon: 'fa-solid fa-j' },
        { label: 'Angular',     icon: 'fa-brands fa-angular' },
        { label: 'JWT',         icon: 'fa-solid fa-shield-halved' },
        { label: 'REST API',    icon: 'fa-solid fa-plug' },
        { label: 'SignalR',     icon: 'fa-solid fa-bolt' },
        { label: 'Git',         icon: 'fa-brands fa-git-alt' },
        { label: 'Azure',       icon: 'fa-solid fa-cloud' },
        { label: 'RAG',         icon: 'fa-solid fa-brain' },
        { label: 'AI',          icon: 'fa-solid fa-robot' },
        { label: 'ASP.NET',     icon: 'fa-solid fa-server' },
        { label: 'PostgreSQL',  icon: 'fa-solid fa-database' },
        { label: 'WebSocket',   icon: 'fa-solid fa-wifi' },
        { label: 'Sem.Kernel',  icon: 'fa-solid fa-microchip' },
        { label: 'pgvector',    icon: 'fa-solid fa-diagram-project' },
        { label: 'GitHub',      icon: 'fa-brands fa-github' },
        { label: 'Clean Arch',  icon: 'fa-solid fa-layer-group' },
    ];

    const animations = ['techFloatA', 'techFloatB', 'techFloatC'];
    const spinDirs   = ['normal', 'reverse'];

    const isMobile  = window.innerWidth <= 768;
    const isTablet  = window.innerWidth <= 1024 && !isMobile;

    // Config per breakpoint
    const cfg = isMobile
        ? { total: 5, cols: 1, rows: 5, minSize: 1.2, maxSize: 1.8, minOp: 0.02, maxOp: 0.03 }
        : isTablet
        ? { total: 18, cols: 3, rows: 6, minSize: 1.8, maxSize: 3.0, minOp: 0.02, maxOp: 0.04 }
        : { total: 32, cols: 4, rows: 8, minSize: 2.0, maxSize: 4.8, minOp: 0.025, maxOp: 0.05 };

    // Build a shuffled list of grid cells so icons are evenly distributed
    const cells = [];
    const cellW = 100 / cfg.cols;
    const cellH = 100 / cfg.rows;
    for (let r = 0; r < cfg.rows; r++) {
        for (let c = 0; c < cfg.cols; c++) {
            cells.push({ r, c });
        }
    }
    // Shuffle cells (Fisher-Yates)
    for (let i = cells.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cells[i], cells[j]] = [cells[j], cells[i]];
    }

    const total = Math.min(cfg.total, cells.length);

    for (let i = 0; i < total; i++) {
        const tech    = techs[i % techs.length];
        const cell    = cells[i];

        // Place icon inside its grid cell with zigzag stagger on odd rows
        const padding   = 6;
        const zigzagOff = (cell.r % 2 === 1) ? cellW * 0.5 : 0; // shift odd rows right by half cell
        const rawLeft   = cell.c * cellW + zigzagOff + padding + Math.random() * (cellW - padding * 2);
        const left      = Math.min(rawLeft, 93).toFixed(2);       // clamp so icon stays in viewport
        const top       = (cell.r * cellH + padding + Math.random() * (cellH - padding * 2)).toFixed(2);

        const size    = (cfg.minSize + Math.random() * (cfg.maxSize - cfg.minSize)).toFixed(2);
        const dur     = (16 + Math.random() * 22).toFixed(1);
        const delay   = (Math.random() * 18).toFixed(1);
        const opacity = (cfg.minOp + Math.random() * (cfg.maxOp - cfg.minOp)).toFixed(3);
        const spin    = (20 + Math.random() * 30).toFixed(1);
        const anim    = animations[Math.floor(Math.random() * animations.length)];
        const spinDir = spinDirs[Math.floor(Math.random() * spinDirs.length)];

        const el = document.createElement('div');
        el.className = 'tech-float-item';
        el.style.cssText = `
            top: ${top}%;
            left: ${left}%;
            --size: ${size}rem;
            --dur: ${dur}s;
            --delay: -${delay}s;
            --op: ${opacity};
            --spin: ${spin}s;
            --spin-dir: ${spinDir};
            animation-name: ${anim};
        `;
        el.innerHTML = `<i class="${tech.icon}"></i><span>${tech.label}</span>`;
        layer.appendChild(el);
    }
})();
