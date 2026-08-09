/* Vanilla JavaScript Site Engine */

// 1. Initialize 3D Scene (Three.js)
function initThree() {
    const canvas = document.querySelector('#three-canvas');
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Starfield
    const starsGeometry = new THREE.BufferGeometry();
    const starsCount = 4000;
    const posArray = new Float32Array(starsCount * 3);

    for (let i = 0; i < starsCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 12;
    }

    starsGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const starsMaterial = new THREE.PointsMaterial({
        size: 0.008,
        color: '#8b5cf6',
        transparent: true,
        opacity: 0.6
    });

    const starMesh = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(starMesh);

    // Interactive Floating Shape
    const geometry = new THREE.TorusKnotGeometry(1, 0.3, 100, 16);
    const material = new THREE.MeshStandardMaterial({ 
        color: '#ec4899', 
        wireframe: true,
        transparent: true,
        opacity: 0.1
    });
    const torus = new THREE.Mesh(geometry, material);
    torus.position.set(2, -1, -3);
    scene.add(torus);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    const pointLight = new THREE.PointLight(0xffffff, 1);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    camera.position.z = 5;

    // Animation Loop
    function animate() {
        requestAnimationFrame(animate);
        starMesh.rotation.y += 0.0005;
        starMesh.rotation.x += 0.0002;
        
        torus.rotation.x += 0.005;
        torus.rotation.y += 0.005;

        renderer.render(scene, camera);
    }

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    animate();
}

// 2. Custom Magnetic Cursor
function initCursor() {
    const cursor = document.querySelector('#custom-cursor');
    const dot = document.querySelector('#cursor-dot');
    
    window.addEventListener('mousemove', (e) => {
        gsap.to(cursor, {
            x: e.clientX - 16,
            y: e.clientY - 16,
            duration: 0.5,
            ease: "power2.out"
        });
        gsap.to(dot, {
            x: e.clientX - 3,
            y: e.clientY - 3,
            duration: 0.1
        });
    });

    // Hover effect on links
    const links = document.querySelectorAll('a, button');
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            gsap.to(cursor, { scale: 1.5, borderColor: '#ec4899', duration: 0.3 });
        });
        link.addEventListener('mouseleave', () => {
            gsap.to(cursor, { scale: 1, borderColor: '#8b5cf6', duration: 0.3 });
        });
    });
}

// 3. Hero Parallax Tilt
function initHeroTilt() {
    const hero = document.querySelector('#hero-tilt');
    window.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 25;
        const y = (e.clientY / window.innerHeight - 0.5) * 25;
        
        gsap.to(hero, {
            rotateY: x,
            rotateX: -y,
            duration: 1,
            ease: "power2.out"
        });
    });
}

// 4. Scroll Animations
function initScrollAnimations() {
    gsap.registerPlugin(ScrollTrigger);

    // Progress Bar
    gsap.to("#progress-bar", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
            trigger: "body",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.3
        }
    });

    // Reveal Elements
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => {
        ScrollTrigger.create({
            trigger: el,
            start: "top 85%",
            onEnter: () => el.classList.add('active')
        });
    });
}

// 5. Mobile Menu Logic
function initMobileMenu() {
    const toggle = document.querySelector('#menu-toggle');
    const menu = document.querySelector('#mobile-menu');
    const links = menu.querySelectorAll('a');

    toggle.addEventListener('click', () => {
        const isHidden = menu.classList.contains('hidden');
        if (isHidden) {
            menu.classList.remove('hidden');
            gsap.from(links, { y: 20, opacity: 0, stagger: 0.1 });
        } else {
            menu.classList.add('hidden');
        }
    });

    links.forEach(link => {
        link.addEventListener('click', () => menu.classList.add('hidden'));
    });
}

// 6. Magic Button (Confetti)
function initConfetti() {
    const btn = document.querySelector('#magic-btn');
    if (btn) {
        btn.addEventListener('click', () => {
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#8b5cf6', '#ec4899', '#06b6d4']
            });
        });
    }
}

// 7. Site Loader
function initLoader() {
    const loader = document.querySelector('#loader');
    const progress = document.querySelector('#loader-progress');
    
    let width = 0;
    const interval = setInterval(() => {
        width += Math.random() * 10;
        if (width >= 100) {
            width = 100;
            clearInterval(interval);
            setTimeout(() => {
                gsap.to(loader, {
                    y: "-100%",
                    duration: 1,
                    ease: "power4.inOut",
                    onComplete: () => loader.style.display = 'none'
                });
            }, 500);
        }
        progress.style.width = width + "%";
    }, 100);
}

// Execute on Load
document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initThree();
    initCursor();
    initHeroTilt();
    initScrollAnimations();
    initMobileMenu();
    initConfetti();
    
    // Refresh Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
});
