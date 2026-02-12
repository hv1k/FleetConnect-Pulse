// sidebar.js — Bottom Tab Navigation for Pulse Design
(function() {
    const ICONS = {
        dashboard: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg>',
        workOrders: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>',
        createJob: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>',
        chat: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>',
        settings: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',
    };

    // Role-based tab configurations (pick top 5 items)
    const TAB_CONFIGS = {
        fieldworker: [
            { icon: 'dashboard', label: 'My Jobs', href: 'field-worker.html' },
            { icon: 'workOrders', label: 'Orders', href: 'work-orders.html' },
            { icon: 'chat', label: 'Messages', href: 'chat.html' },
            { icon: 'settings', label: 'Settings', href: 'settings.html' },
        ],
        rental: [
            { icon: 'dashboard', label: 'Dashboard', href: 'rental-dashboard.html' },
            { icon: 'createJob', label: 'Create', href: 'create-job.html' },
            { icon: 'workOrders', label: 'Jobs', href: 'work-orders.html' },
            { icon: 'chat', label: 'Messages', href: 'chat.html' },
            { icon: 'settings', label: 'Settings', href: 'settings.html' },
        ],
        vendor: [
            { icon: 'dashboard', label: 'Dashboard', href: 'vendor-dashboard.html' },
            { icon: 'workOrders', label: 'Orders', href: 'work-orders.html' },
            { icon: 'createJob', label: 'Create', href: 'create-job.html' },
            { icon: 'chat', label: 'Messages', href: 'chat.html' },
            { icon: 'settings', label: 'Settings', href: 'settings.html' },
        ],
        admin: [
            { icon: 'dashboard', label: 'Dashboard', href: 'admin-dashboard.html' },
            { icon: 'workOrders', label: 'Work Orders', href: 'work-orders.html' },
            { icon: 'chat', label: 'Messages', href: 'chat.html' },
            { icon: 'settings', label: 'Settings', href: 'settings.html' },
        ],
    };

    function initBottomNav() {
        var user;
        try {
            user = typeof getCurrentUser === 'function' ? getCurrentUser() : null;
        } catch(e) {
            user = null;
        }
        var role = (user && user.role) ? user.role : 'rental';
        var config = TAB_CONFIGS[role] || TAB_CONFIGS.rental;

        var nav = document.querySelector('.pulse-bottom-nav');
        if (!nav) return;

        nav.innerHTML = '';

        config.forEach(function(tab) {
            var link = document.createElement('a');
            link.className = 'pulse-nav-item';
            link.href = tab.href;
            link.innerHTML = ICONS[tab.icon] + '<span>' + tab.label + '</span>';
            nav.appendChild(link);
        });

        // Mark active page
        var currentPage = window.location.pathname.split('/').pop() || 'index.html';
        var links = nav.querySelectorAll('.pulse-nav-item');
        for (var i = 0; i < links.length; i++) {
            var href = links[i].getAttribute('href');
            if (href === currentPage) {
                links[i].classList.add('active');
            }
        }
    }

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initBottomNav);
    } else {
        initBottomNav();
    }
})();
