// 404 Error Handler Script
// This script detects invalid pages and redirects to 404 page
// Useful for local testing and client-side routing

(function() {
    'use strict';

    // Check if running on local file system
    const isLocalFile = window.location.protocol === 'file:';
    
    // Don't run 404 detection on local file system
    if (isLocalFile) {
        console.log('Running on local file system - 404 detection disabled');
        return; // Exit early - don't check for 404s on local files
    }

    // List of valid pages (add your actual pages here)
    const validPages = [
        '/',
        '/index.html',
        '/terms.html',
        '/404.html'
    ];

    // Get current page path
    const currentPath = window.location.pathname;
    
    // Normalize path (remove trailing slash if not root)
    const normalizedPath = currentPath === '/' ? '/' : currentPath.replace(/\/$/, '');
    
    // Check if current page is valid
    const isValidPage = validPages.some(page => {
        if (page === '/') {
            return normalizedPath === '/' || normalizedPath === '/index.html';
        }
        return normalizedPath === page || normalizedPath === page.replace('.html', '');
    });

    // Check if it's a file request (has extension)
    const hasExtension = /\.[a-zA-Z0-9]+$/.test(currentPath);
    
    // If not a valid page and not on 404 page already, redirect to 404
    if (!isValidPage && !currentPath.includes('404') && hasExtension) {
        // Only redirect if it's not a resource file (css, js, images, etc.)
        const isResourceFile = /\.(css|js|png|jpg|jpeg|gif|svg|ico|woff|woff2|ttf|eot|json)$/i.test(currentPath);
        
        if (!isResourceFile) {
            console.warn('Page not found:', currentPath);
            window.location.href = '/404.html';
        }
    }

    // Handle hash-based routing (optional)
    window.addEventListener('hashchange', function() {
        const hash = window.location.hash.slice(1);
        
        // Define valid hash routes if you use them
        const validHashes = ['home', 'calculator', 'terms', 'bug-reports'];
        
        if (hash && !validHashes.includes(hash)) {
            console.warn('Invalid hash route:', hash);
            // Optionally redirect to 404
            // window.location.href = '/404.html';
        }
    });

    // Add navigation helper for internal links
    document.addEventListener('DOMContentLoaded', function() {
        // Intercept all link clicks
        document.addEventListener('click', function(e) {
            const link = e.target.closest('a');
            
            if (link && link.hostname === window.location.hostname) {
                const href = link.getAttribute('href');
                
                // Check if link points to a valid page
                if (href && !href.startsWith('#') && !href.startsWith('javascript:')) {
                    const linkPath = new URL(href, window.location.origin).pathname;
                    
                    // Check if the file exists (you can't truly check without server, but validate against known pages)
                    const isValid = validPages.some(page => 
                        linkPath === page || linkPath === page.replace('.html', '')
                    );
                    
                    if (!isValid && !linkPath.includes('404')) {
                        e.preventDefault();
                        console.warn('Link points to non-existent page:', linkPath);
                        window.location.href = '/404.html';
                    }
                }
            }
        });

        // Add a helper function to check if page exists before navigating
        window.navigateTo = function(url) {
            const path = new URL(url, window.location.origin).pathname;
            const isValid = validPages.includes(path) || validPages.includes(path + '.html');
            
            if (isValid) {
                window.location.href = url;
            } else {
                console.warn('Attempted to navigate to non-existent page:', url);
                window.location.href = '/404.html';
            }
        };
    });

    // Log valid pages for debugging
    console.log('Valid pages:', validPages);
    console.log('Current path:', currentPath);
    console.log('Is valid:', isValidPage);
})();
