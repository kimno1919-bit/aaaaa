document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');

    // Add a simple 3D tilt effect on hover for cards
    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
            // Slight delay before transitioning back to normal hover state
            setTimeout(() => {
                if(!card.matches(':hover')) {
                    card.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease';
                }
            }, 50);
        });
        
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'none'; // Disable transition for smooth mouse tracking
        });
    });

    // Button click animation
    const btn = document.getElementById('exploreBtn');
    if(btn) {
        btn.addEventListener('click', () => {
            btn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                btn.style.transform = '';
                alert('바이브 코딩의 세계로 오신 것을 환영합니다! 🎉\n(기능 구현 준비 중입니다.)');
            }, 150);
        });
    }
});
