/* ===========================
   Starfield Animation
   =========================== */
(() => {
    const canvas = document.getElementById('starfield');
    const ctx = canvas.getContext('2d');

    let width, height;
    const stars = [];
    const STAR_COUNT = 180;
    const SHOOTING_STAR_CHANCE = 0.002;

    const shootingStars = [];

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }

    function initStars() {
        for (let i = 0; i < STAR_COUNT; i++) {
            stars.push({
                x: Math.random() * width,
                y: Math.random() * height,
                size: Math.random() * 1.8 + 0.3,
                speed: Math.random() * 0.3 + 0.05,
                opacity: Math.random() * 0.7 + 0.3,
                twinkleSpeed: Math.random() * 0.02 + 0.005,
                twinklePhase: Math.random() * Math.PI * 2,
            });
        }
    }

    function drawStars(time) {
        for (const star of stars) {
            const twinkle = Math.sin(time * star.twinkleSpeed + star.twinklePhase) * 0.3 + 0.7;
            ctx.globalAlpha = star.opacity * twinkle;
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            ctx.fill();

            // Slow drift
            star.y -= star.speed;
            if (star.y < -5) {
                star.y = height + 5;
                star.x = Math.random() * width;
            }
        }
        ctx.globalAlpha = 1;
    }

    function maybeSpawnShootingStar() {
        if (Math.random() < SHOOTING_STAR_CHANCE) {
            shootingStars.push({
                x: Math.random() * width,
                y: Math.random() * height * 0.5,
                length: Math.random() * 80 + 40,
                speed: Math.random() * 6 + 4,
                angle: Math.PI / 4 + (Math.random() - 0.5) * 0.3,
                opacity: 1,
                life: 1,
            });
        }
    }

    function drawShootingStars() {
        for (let i = shootingStars.length - 1; i >= 0; i--) {
            const s = shootingStars[i];
            const tailX = s.x - Math.cos(s.angle) * s.length;
            const tailY = s.y - Math.sin(s.angle) * s.length;

            const gradient = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
            gradient.addColorStop(0, `rgba(255, 255, 255, ${s.opacity})`);
            gradient.addColorStop(1, `rgba(255, 255, 255, 0)`);

            ctx.strokeStyle = gradient;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(tailX, tailY);
            ctx.stroke();

            s.x += Math.cos(s.angle) * s.speed;
            s.y += Math.sin(s.angle) * s.speed;
            s.life -= 0.015;
            s.opacity = Math.max(0, s.life);

            if (s.life <= 0 || s.x > width + 100 || s.y > height + 100) {
                shootingStars.splice(i, 1);
            }
        }
    }

    function animate(time) {
        ctx.clearRect(0, 0, width, height);
        drawStars(time);
        maybeSpawnShootingStar();
        drawShootingStars();
        requestAnimationFrame(animate);
    }

    window.addEventListener('resize', resize);
    resize();
    initStars();
    requestAnimationFrame(animate);
})();

/* ===========================
   Floating Pixel Blocks
   =========================== */
(() => {
    const container = document.querySelector('.floating-pixels');
    const colors = ['#39ff14', '#ffe600', '#00b4ff', '#ff3e3e'];
    const PIXEL_COUNT = 20;

    for (let i = 0; i < PIXEL_COUNT; i++) {
        const pixel = document.createElement('div');
        pixel.className = 'pixel-block';
        pixel.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        pixel.style.left = `${Math.random() * 100}%`;
        pixel.style.animationDelay = `${Math.random() * 8}s`;
        pixel.style.animationDuration = `${6 + Math.random() * 6}s`;
        container.appendChild(pixel);
    }
})();
