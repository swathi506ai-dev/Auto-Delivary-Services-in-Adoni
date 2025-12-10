// Simple fade-in animation for service images
document.querySelectorAll('.service-img').forEach(img => {
    img.style.opacity = 0;
    setTimeout(() => {
        img.style.transition = "1s";
        img.style.opacity = 1;
    }, 300);
});
