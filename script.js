document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Loader & Reveal On Start
    window.addEventListener('load', () => {
        setTimeout(() => {
            const loader = document.getElementById('loader-wrapper');
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 1000);
            checkReveal();
        }, 2000);
    });

    // 2. Custom Cursor & Click Effect
    const dot = document.querySelector('.cursor-dot');
    const circle = document.querySelector('.cursor-circle');
    
    document.addEventListener('mousemove', (e) => {
        dot.style.left = e.clientX + 'px';
        dot.style.top = e.clientY + 'px';
        circle.animate({
            left: e.clientX + 'px',
            top: e.clientY + 'px'
        }, { duration: 500, fill: "forwards" });
    });

    document.addEventListener('click', (e) => {
        const ripple = document.createElement('div');
        ripple.className = 'click-anim';
        ripple.style.left = e.clientX + 'px';
        ripple.style.top = e.clientY + 'px';
        document.body.appendChild(ripple);
        setTimeout(() => ripple.remove(), 500);
    });

    // 3. Smooth Scroll dengan Offset
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = document.getElementById('navbar').offsetHeight;
                window.scrollTo({
                    top: target.offsetTop - (navHeight + 20),
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. Reveal Animations
    const checkReveal = () => {
        const reveals = document.querySelectorAll('.reveal, .reveal-up');
        reveals.forEach(el => {
            const top = el.getBoundingClientRect().top;
            if (top < window.innerHeight - 80) el.classList.add('active');
        });
    };

    window.addEventListener('scroll', checkReveal);

    // 5. Sticky Navbar
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('navbar');
        if (window.scrollY > 100) nav.classList.add('sticky');
        else nav.classList.remove('sticky');
    });
});