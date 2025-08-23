document.addEventListener('DOMContentLoaded', function () {
    const searchInput = document.querySelector('.hero input');

    // Animate input field on focus
    searchInput.addEventListener('focus', function () {
        searchInput.style.width = '380px';
        searchInput.style.transition = 'width 0.4s ease';
    });

    // Return to normal size when not in focus
    searchInput.addEventListener('blur', function () {
        searchInput.style.width = '320px';
    });

    // Add smooth fade-in for features
    const features = document.querySelectorAll('.feature');
    features.forEach((feature, index) => {
        feature.style.opacity = 0;
        feature.style.transform = 'translateY(30px)';
        setTimeout(() => {
            feature.style.transition = "all 0.6s ease";
            feature.style.opacity = 1;
            feature.style.transform = 'translateY(0)';
        }, 400 * index);
    });
});
