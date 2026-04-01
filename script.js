// Reading progress bar
const progress = document.getElementById('progress');

const updateProgress = () => {
    const h = document.documentElement;
    const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight);
    progress.style.transform = `scaleX(${scrolled})`;
};

document.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

// Generate Table of Contents
const toc = document.getElementById('toc');
const headings = document.querySelectorAll('.prose-blog h2[id]');

headings.forEach(h => {
    const a = document.createElement('a');
    a.href = `#${h.id}`;
    a.textContent = h.textContent;
    toc.appendChild(a);
});

// Active TOC highlighting on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        const id = entry.target.id;
        const link = toc.querySelector(`a[href="#${id}"]`);
        if (link) {
            if (entry.isIntersecting) {
                // Remove active from all links
                toc.querySelectorAll('a').forEach(a => {
                    a.classList.remove('toc-active');
                });
                // Add active to current link
                link.classList.add('toc-active');
                // Scroll the TOC so active item is visible
                link.scrollIntoView({
                    behavior: 'smooth',
                    block: 'nearest'
                });
            }
        }
    });
}, { rootMargin: '-100px 0px -60% 0px' });

headings.forEach(h => observer.observe(h));

// Copy keywords to clipboard
document.getElementById('copyKeywords')?.addEventListener('click', (e) => {
    const keywords = Array.from(document.querySelectorAll('.font-mono span'))
        .map(s => s.textContent)
        .join(', ');

    navigator.clipboard.writeText(keywords).then(() => {
        const btn = e.target;
        btn.textContent = 'Copied!';
        setTimeout(() => btn.textContent = 'Copy', 1500);
    });
});

// Smooth scroll for TOC links
toc.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
        e.preventDefault();
        const target = document.querySelector(e.target.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
});
