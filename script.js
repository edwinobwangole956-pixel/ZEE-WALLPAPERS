
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

if (burger) {
    burger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

const homeSearchInput = document.getElementById('homeSearchInput');
const homeSearchBtn = document.getElementById('homeSearchBtn');

if (homeSearchBtn && homeSearchInput) {
    homeSearchBtn.addEventListener('click', () => {
        const query = homeSearchInput.value.trim();
        if (query) {
            
            window.location.href = `gallery.html?search=${encodeURIComponent(query)}`;
        }
    });

    
    homeSearchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            homeSearchBtn.click();
        }
    });
}


const downloadButtons = document.querySelectorAll('.download-btn');
downloadButtons.forEach(button => {
    button.addEventListener('click', () => {
        const img = button.previousElementSibling;
        const link = document.createElement('a');
        link.href = img.src;
        link.download = img.alt || 'wallpaper';
        link.click();
    });
});

const gallerySearchInput = document.getElementById('searchInput');
const galleryGrid = document.getElementById('galleryGrid');
const cards = galleryGrid ? galleryGrid.querySelectorAll('.card') : [];
const noResults = document.getElementById('noResults');

function filterGallery(searchTerm) {
    const term = searchTerm.toLowerCase();
    let visibleCount = 0;

    cards.forEach(card => {
        const title = card.getAttribute('data-title').toLowerCase();
        const match = title.includes(term);
        card.style.display = match ? '' : 'none';
        if (match) visibleCount++;
    });

    
    if (noResults) {
        noResults.style.display = visibleCount === 0 ? 'block' : 'none';
    }
}

if (gallerySearchInput) {
    
    gallerySearchInput.addEventListener('keyup', () => {
        filterGallery(gallerySearchInput.value);
    });

    
    const urlParams = new URLSearchParams(window.location.search);
    const searchTerm = urlParams.get('search');
    if (searchTerm) {
        gallerySearchInput.value = searchTerm;
        filterGallery(searchTerm);
    }
}
