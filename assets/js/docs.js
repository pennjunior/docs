// Mobile sidebar toggle
(function() {
    const hamburger = document.getElementById('hamburgerBtn');
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.getElementById('sidebarOverlay');

    function openSidebar() {
        sidebar.classList.add('open');
        overlay.classList.add('active');
        hamburger.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    }

    function closeSidebar() {
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    if (hamburger && sidebar && overlay) {
        hamburger.addEventListener('click', function() {
            if (sidebar.classList.contains('open')) {
                closeSidebar();
            } else {
                openSidebar();
            }
        });

        overlay.addEventListener('click', closeSidebar);

        // Close sidebar when a nav link is clicked on mobile
        sidebar.querySelectorAll('.nav-link').forEach(function(link) {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 768) {
                    closeSidebar();
                }
            });
        });
    }
})();

// Back to top button
(function() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;

    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    }, { passive: true });

    btn.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
})();

// Copy code functionality
function copyCode(btn) {
    const codeBlock = btn.closest('.code-example').querySelector('code');
    const text = codeBlock.textContent;
    
    navigator.clipboard.writeText(text).then(() => {
        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> Copied!';
        btn.style.background = '#48bb78';
        btn.style.borderColor = '#48bb78';
        
        setTimeout(() => {
            btn.innerHTML = originalHTML;
            btn.style.background = 'transparent';
            btn.style.borderColor = '#718096';
        }, 2000);
    });
}

// Smooth scroll to sections
document.querySelectorAll('.sidebar-nav a, .quick-link').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href && href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                
                // Update active link
                document.querySelectorAll('.sidebar-nav .nav-link').forEach(l => {
                    l.classList.remove('active');
                });
                if (this.classList.contains('nav-link')) {
                    this.classList.add('active');
                }
            }
        }
    });
});

// Highlight active section on scroll
const sections = document.querySelectorAll('.doc-section');
const navLinks = document.querySelectorAll('.sidebar-nav .nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// Search functionality
document.getElementById('searchInput')?.addEventListener('input', function(e) {
    const query = e.target.value.toLowerCase();
    const links = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.nav-section');
    
    sections.forEach(section => {
        let hasVisibleLinks = false;
        const sectionLinks = section.querySelectorAll('.nav-link');
        
        sectionLinks.forEach(link => {
            const text = link.textContent.toLowerCase();
            if (text.includes(query)) {
                link.style.display = 'flex';
                hasVisibleLinks = true;
            } else {
                link.style.display = 'none';
            }
        });
        
        // Show/hide section title
        const title = section.querySelector('.nav-section-title');
        if (title) {
            title.style.display = hasVisibleLinks || query === '' ? 'block' : 'none';
        }
    });
});

// Auto-generate TOC
document.addEventListener('DOMContentLoaded', function() {
    const tocNav = document.getElementById('toc-links');
    const contentWrapper = document.querySelector('.content-wrapper');
    
    if (tocNav && contentWrapper) {
        const headers = contentWrapper.querySelectorAll('h2');
        headers.forEach(header => {
            const link = document.createElement('a');
            link.href = '#' + (header.parentElement.id || '');
            link.textContent = header.textContent;
            tocNav.appendChild(link);
        });
    }
});