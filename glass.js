/* Unseen Struggles — adaptive glass + scroll entrance.
   No dependencies. Does not change survey answers, results, charts or navigation. */
(() => {
    'use strict';

    const ready = () => {
        const root = document.documentElement;
        if (root.classList.contains('us-glass-enabled')) return;
        if (!document.body) return;

        // Known panels plus the card naming conventions used on the later project pages.
        const surfaceSelector = [
            '.activity-card', '.explore-card', '.question-card', '.result-card',
            '.activity-guide', '.research-dashboard', '.stat-card', '.dashboard-chart',
            '.score-distribution', '.item-analysis', '.factor-analysis',
            '.group-comparisons', '.comparison-card', '.key-findings', '.finding-card',
            '.reference-preview', '.reference-card', '.method-card', '.project-card',
            '.team-card', '.reflection-card', '.timeline-card', '.resource-card',
            '.paper', '.stat', '.roadmap', '.chapter', '.chapter[open] > summary',
            '.comparison-values > div', '.jump a', '.review > div',
            '[class$="-card"]', '[class*="-card "]', '[class$="-tile"]', '[class*="-tile "]',
            '[class$="-panel"]', '[class*="-panel "]'
        ].join(',');
        const sectionSelector = 'main section, .hero, .project-hero, .explore-section';
        const headerSelector = 'body > header';
        const candidates = [surfaceSelector, sectionSelector, headerSelector].join(',');
        const motionSelector = [
            '.explore-card', '.activity-card', '.stat-card', '.comparison-card',
            '.finding-card', '.project-card', '.team-card', '.reflection-card',
            '.paper', '.stat', '.roadmap', '.chapter', '.reference-preview',
            '.dashboard-chart', '.score-distribution', '.item-analysis',
            '.factor-analysis', '.key-findings',
            '[class$="-card"]', '[class*="-card "]', '[class$="-tile"]',
            '[class*="-tile "]'
        ].join(',');
        // Do not restyle or animate critical messages, forms, controls, overlays, or timers.
        const excluded = [
            '#safetyMessage', '[role="alert"]', '[role="alertdialog"]', 'dialog',
            '[data-us-glass="off"]', '.safety-message', '.crisis-card', '.crisis-banner',
            '.emergency-card', '.emergency-banner', '.support-alert', '.warning-card',
            '.warning-box', '.alert', '.modal', '.overlay', '.breathing-circle',
            '.timer', '[class*="safety-"]', '[class*="crisis-"]', '[class*="emergency-"]'
        ].join(',');
        const noMotion = [
            '#phqForm', 'form', '.question-card', '.result-card', '.activity-guide',
            '#result', '#activityRecommendations', 'details:not([open]) .chapter-body',
            'button', 'input', 'select', 'textarea'
        ].join(',');
        const processed = new WeakSet();
        const observed = new WeakSet();
        const entered = new WeakSet();
        const running = new Set();
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

        const rgb = value => {
            const m = value.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i);
            if (!m) return null;
            return [Number(m[1]), Number(m[2]), Number(m[3]), m[4] === undefined ? 1 : Number(m[4])];
        };
        const isLight = c => c && c[3] > .04 && (c[0] * .2126 + c[1] * .7152 + c[2] * .0722) > 185;
        const translucent = (c, alpha) => `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${Math.min(c[3], alpha)})`;

        function styleSurface(el) {
            if (processed.has(el) || el.closest(excluded)) return;
            if (el.matches('input,select,textarea,button,svg,canvas,video,img')) return;
            const cs = getComputedStyle(el);
            const c = rgb(cs.backgroundColor);
            const image = cs.backgroundImage;
            // Skip photos and existing dark surfaces, including green CTAs and dark code blocks.
            if (image !== 'none' && !/^(linear|radial|repeating-linear|repeating-radial)-gradient\(/i.test(image)) return;
            if (/url\(|image-set\(/i.test(image)) return;
            const colors = [...image.matchAll(/rgba?\([^)]*\)/gi)].map(m => rgb(m[0])).filter(Boolean);
            if (colors.some(color => color[3] > .04 && !isLight(color))) return;
            if (c && c[3] > .04 && !isLight(c)) return;
            if (!isLight(c) && !colors.some(isLight)) return; // transparent wrappers stay transparent

            processed.add(el);
            const section = el.matches(sectionSelector);
            const header = el.matches(headerSelector);
            const alpha = header ? .90 : section ? .62 : .70;
            const bg = isLight(c) ? translucent(c, alpha) : 'transparent';
            const gradient = image === 'none' ? 'none' : image.replace(/rgba?\([^)]*\)/gi, val => {
                const color = rgb(val);
                return isLight(color) ? translucent(color, alpha) : val;
            });
            el.style.setProperty('--us-glass-bg', bg);
            el.style.setProperty('--us-glass-image', gradient);

            if (header) {
                el.classList.add('us-glass-header');
            } else if (section) {
                el.classList.add('us-glass-section');
            } else {
                el.classList.add('us-glass-surface');
                // Avoid multiple expensive blur layers inside large panels.
                if (!el.querySelector(surfaceSelector) && !el.matches('details,summary,.roadmap,.paper,.chapter')) {
                    el.classList.add('us-glass-tile');
                }
                if (el.matches('.explore-card,.activity-card,.stat-card,.finding-card,.team-card,.project-card,.reference-card,.stat,.jump a')) {
                    el.classList.add('us-glass-lift');
                }
            }
        }

        const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                const el = entry.target;
                observer.unobserve(el);
                entered.add(el);
                if (reduced.matches || !el.animate || el.closest(noMotion) || el.closest(excluded)) continue;
                // One short entrance, no infinite floating. Elements never start permanently hidden.
                const animation = el.animate(
                    [{ translate: '0 17px', opacity: .64 }, { translate: '0 0', opacity: 1 }],
                    { duration: 650, easing: 'cubic-bezier(.2,.72,.25,1)', fill: 'none' }
                );
                running.add(animation);
                animation.onfinish = animation.oncancel = () => running.delete(animation);
            }
        }, { threshold: 0, rootMargin: '0px 0px -4% 0px' }) : null;

        function monitor(el) {
            if (!observer || observed.has(el) || entered.has(el) ||
                el.closest(excluded) || el.closest(noMotion)) return;
            // Animate inner cards rather than parent sections and cards simultaneously.
            if (el.querySelector(motionSelector)) return;
            observed.add(el);
            observer.observe(el);
        }
        function scan(node) {
            if (!(node instanceof Element)) return;
            if (node.matches(candidates)) styleSurface(node);
            node.querySelectorAll(candidates).forEach(styleSurface);
            if (node.matches(motionSelector)) monitor(node);
            node.querySelectorAll(motionSelector).forEach(monitor);
            if (node.matches('main section') && !node.querySelector(motionSelector)) monitor(node);
            node.querySelectorAll('main section').forEach(el => {
                if (!el.querySelector(motionSelector)) monitor(el);
            });
        }

        // Read original backgrounds before activating the overrides.
        const bodyStyle = getComputedStyle(document.body);
        if (bodyStyle.backgroundImage === 'none') document.body.classList.add('us-glass-canvas');
        scan(document.body);
        root.classList.add('us-glass-enabled');

        // Assessment recommendations and other content may be inserted after page load.
        if ('MutationObserver' in window) {
            const mutations = new MutationObserver(records => {
                for (const record of records) {
                    for (const added of record.addedNodes) {
                        if (added instanceof Element) scan(added);
                    }
                }
            });
            mutations.observe(document.body, { childList: true, subtree: true });
        }
        if (reduced.addEventListener) reduced.addEventListener('change', e => {
            if (e.matches) [...running].forEach(animation => animation.cancel());
        });
    };
    // Start after legacy DOMContentLoaded reveal initialization; no change to existing scripts.
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => requestAnimationFrame(ready), { once: true });
    } else {
        requestAnimationFrame(ready);
    }
})();
