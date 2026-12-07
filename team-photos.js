/* Unseen Struggles — team portraits only. Add to project.html with defer. */
(() => {
    'use strict';
    const base = document.currentScript?.src || document.baseURI;
    const members = [
        { surname: 'Mohottige', file: 'team-mohottige.png', initials: 'DM', position: '50% 38%', zoom: '1.08', origin: '50% 35%' },
        { surname: 'Moragoda', file: 'team-moragoda.png', initials: 'YM', position: '50% 20%', zoom: '1.35', origin: '50% 20%' },
        { surname: 'Mudannayaka', file: 'team-mudannayaka.jpg', initials: 'SM', position: '50% 45%', zoom: '1', origin: '50% 50%' }
    ];

    function addTeamPhotos() {
        if (!document.getElementById('us-team-portrait-style')) {
            const style = document.createElement('style');
            style.id = 'us-team-portrait-style';
            style.textContent = `
                #project-team .team-card .team-avatar.us-team-portrait {
                    width: 126px;
                    height: 126px;
                    margin-inline: auto;
                    box-sizing: border-box;
                    overflow: hidden;
                    position: relative;
                    border: 2px solid #78b3a8;
                    border-radius: 50%;
                    padding: 3px;
                    background: #e3eee8;
                    box-shadow: 0 5px 18px rgba(25, 59, 58, .12);
                }
                #project-team .us-team-portrait img {
                    width: 100%;
                    height: 100%;
                    display: block;
                    border-radius: 50%;
                    object-fit: cover;
                    object-position: var(--team-photo-position, center);
                    transform: scale(var(--team-photo-zoom, 1));
                    transform-origin: var(--team-photo-origin, center);
                    transition: transform .36s ease;
                }
                @media (hover: hover) {
                    #project-team .team-card:hover .us-team-portrait img {
                        transform: scale(calc(var(--team-photo-zoom, 1) * 1.045));
                    }
                }
                @media (max-width: 480px) {
                    #project-team .team-card .team-avatar.us-team-portrait {
                        width: 114px;
                        height: 114px;
                    }
                }
                @media (prefers-reduced-motion: reduce) {
                    #project-team .us-team-portrait img { transition: none; }
                    #project-team .team-card:hover .us-team-portrait img {
                        transform: scale(var(--team-photo-zoom, 1));
                    }
                }`;
            document.head.appendChild(style);
        }
        document.querySelectorAll('#project-team .team-card').forEach(card => {
            const heading = card.querySelector('h3');
            const avatar = card.querySelector('.team-avatar');
            if (!heading || !avatar || avatar.querySelector('img')) return;
            const name = heading.textContent.trim();
            const member = members.find(m => name.toLowerCase().endsWith(m.surname.toLowerCase()));
            if (!member) return;
            const img = document.createElement('img');
            img.alt = name;
            img.width = 120;
            img.height = 120;
            img.loading = 'lazy';
            img.decoding = 'async';
            img.style.setProperty('--team-photo-position', member.position);
            img.style.setProperty('--team-photo-zoom', member.zoom);
            img.style.setProperty('--team-photo-origin', member.origin);
            img.addEventListener('error', () => {
                avatar.classList.remove('us-team-portrait');
                avatar.textContent = member.initials;
            }, { once: true });
            avatar.classList.add('us-team-portrait');
            avatar.replaceChildren(img);
            img.src = new URL(member.file, base).href;
        });
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', addTeamPhotos, { once: true });
    } else {
        addTeamPhotos();
    }
})();
