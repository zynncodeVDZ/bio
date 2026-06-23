const data = {
    name: 'Abin',
    tagline: 'SMA #assta',
    bio: [
        'Abin.',
        'wanna moots maybe wanna make some streak? just click link below'
    ],
    socials: [
        { label: 'Instagram', link: 'https://www.instagram.com/binluvapplepie/' },
        { label: 'GitHub', link: 'https://github.com/zynncodeVDZ' },
        { label: 'Twitter', link: 'https://x.com/luvamericano0' },
        { label: 'TikTok', link: 'https://www.tiktok.com/@abin07172?_r=1&_t=ZS-97QU7LhLzzc' }
    ],
    photo: ''
};

document.querySelector('.name').textContent = data.name;

// TYPING EFFECT
const taglineEl = document.getElementById('tagline');
const taglineText = data.tagline;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentText = taglineText.substring(0, charIndex);
    taglineEl.textContent = currentText;

    if (!isDeleting) {
        charIndex++;
        if (charIndex > taglineText.length) {
            isDeleting = true;
            setTimeout(typeEffect, 2000);
            return;
        }
        setTimeout(typeEffect, 80 + Math.random() * 40);
    } else {
        charIndex--;
        if (charIndex < 0) {
            isDeleting = false;
            setTimeout(typeEffect, 500);
            return;
        }
        setTimeout(typeEffect, 40 + Math.random() * 30);
    }
}

// BIO
const bioEl = document.getElementById('bio');
bioEl.innerHTML = '';
data.bio.forEach(function(p) {
    const par = document.createElement('p');
    par.textContent = p;
    bioEl.appendChild(par);
});

// SOSIAL MEDIA
const socialsEl = document.getElementById('socials');
socialsEl.innerHTML = '';
data.socials.forEach(function(s) {
    const a = document.createElement('a');
    a.href = s.link;
    a.target = '_blank';
    a.className = 'social-link';
    a.textContent = s.label;
    socialsEl.appendChild(a);
});

// FOOTER
document.getElementById('footer').textContent = '© ' + new Date().getFullYear() + ' ' + data.name;

// AVATAR CSS (INISIAL)
const avatar = document.getElementById('avatarCss');
avatar.textContent = data.name.charAt(0).toUpperCase();

// LOADING
const loadingBar = document.getElementById('loadingBar');
let progress = 0;

function updateLoading() {
    progress += 4 + Math.random() * 5;
    if (progress > 100) progress = 100;
    loadingBar.style.width = progress + '%';

    if (progress < 100) {
        setTimeout(updateLoading, 50 + Math.random() * 60);
    } else {
        setTimeout(function() {
            document.getElementById('loading-screen').classList.add('hidden');
            setTimeout(typeEffect, 400);
            showSnackbar();
        }, 300);
    }
}

window.addEventListener('load', function() {
    setTimeout(updateLoading, 200);
});

// SNACKBAR
function showSnackbar() {
    const snackbar = document.getElementById('snackbar');
    snackbar.classList.add('show');
    setTimeout(function() {
        snackbar.classList.remove('show');
    }, 3000);
}

// DARK MODE
const darkBtn = document.getElementById('darkModeBtn');
darkBtn.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
    darkBtn.textContent = document.body.classList.contains('dark-mode') ? '☀️ Light Mode' : '🌙 Dark Mode';
});

// MUSIC
const audio = document.getElementById('bg-music');
const musicBtn = document.getElementById('musicBtn');
let musicOn = false;

musicBtn.addEventListener('click', function() {
    if (musicOn) {
        audio.pause();
        musicBtn.textContent = '🔇 Musik';
    } else {
        audio.play().catch(function() {
            alert('Klik halaman dulu buat muterin musik!');
        });
        musicBtn.textContent = '🔊 Musik';
    }
    musicOn = !musicOn;
});

// ===== PARTICLE BACKGROUND =====
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let w, h;
const particles = [];
const jumlah = 60;

function resizeParticles() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
}
resizeParticles();
window.addEventListener('resize', resizeParticles);

class Particle {
    constructor() {
        this.reset();
    }
    reset() {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.size = 1.2 + Math.random() * 2;
        this.speedX = (Math.random() - 0.5) * 0.25;
        this.speedY = (Math.random() - 0.5) * 0.25;
        this.opacity = 0.2 + Math.random() * 0.3;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > w) this.speedX *= -1;
        if (this.y < 0 || this.y > h) this.speedY *= -1;
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.fill();
    }
}

for (let i = 0; i < jumlah; i++) {
    particles.push(new Particle());
}

function animasiPartikel() {
    ctx.clearRect(0, 0, w, h);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animasiPartikel);
}
animasiPartikel();