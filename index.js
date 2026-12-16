import { inRussian } from './generation-help.js';
import './generation-panel-help.js';
import './user-settings-help.js';
import './settings-panel.js';
import './settings-dialogs.js';
import './chat-panel.js';
import './connection-help.js';
import './silly-guide.js';
import './character-library.js';
import './character-card.js';
import './persona-panel.js';
import './backgrounds-and-extensions.js';
import './lorebooks.js';
import './lorebook-entries.js';
import './formatting-help.js';
import './tooltips.js';

const sections = [
    ['ai-config-button', 'Генерация', 'generation'],
    ['sys-settings-button', 'Подключение', 'connection'],
    ['advanced-formatting-button', 'Шаблоны', 'templates'],
    ['WI-SP-button', 'Лорбуки', 'lorebooks'],
    ['user-settings-button', 'Настройки', 'settings'],
    ['backgrounds-button', 'Фоны', 'backgrounds'],
    ['extensions-settings-button', 'Расширения', 'extensions'],
    ['persona-management-button', 'Моя персона', 'persona'],
    ['rightNavHolder', 'Персонажи', 'characters'],
];

const toolbar = document.getElementById('top-settings-holder');
const controls = sections.map(([id, russianLabel, asset]) => {
    const drawer = document.getElementById(id);
    const toggle = drawer?.querySelector(':scope > .drawer-toggle');
    const icon = toggle?.querySelector(':scope > .drawer-icon');
    const panel = drawer?.querySelector(':scope > .drawer-content');
    const label = inRussian ? russianLabel : (icon?.title || toggle?.title || russianLabel);
    return { toggle, icon, panel, label, asset };
});

// Keep the original drawer controls so Tavern still owns their click and status handling.
if (toolbar && !toolbar.classList.contains('clear-toolbar') &&
    controls.every(({ icon, panel }) => icon && panel?.id && toolbar.contains(icon))) {
    const syncState = (icon) => {
        icon.setAttribute('aria-expanded', String(icon.classList.contains('openIcon')));
        if (icon.id === 'API-status-top') {
            const offline = icon.classList.contains('fa-plug-circle-exclamation');
            const label = icon.querySelector('.clear-toolbar-caption').textContent;
            const status = icon.getAttribute('no_connection_text');
            icon.setAttribute('aria-label', offline && status ? `${label} (${status})` : label);
        }
    };

    const observer = new MutationObserver((changes) => {
        for (const { target } of changes) {
            syncState(target);
        }
    });

    for (const { toggle, icon, panel, label, asset } of controls) {
        const glyph = document.createElement('span');
        glyph.className = 'clear-toolbar-glyph';
        glyph.setAttribute('aria-hidden', 'true');
        glyph.style.setProperty('--clear-toolbar-icon', `var(--clear-icon-${asset})`);

        const caption = document.createElement('span');
        caption.className = 'clear-toolbar-caption';
        caption.setAttribute('aria-hidden', 'true');
        caption.textContent = label;

        for (const element of [toggle, icon]) {
            element.removeAttribute('title');
            const translations = element.getAttribute('data-i18n');
            if (translations?.includes('[title]')) {
                element.setAttribute('data-i18n', translations.split(';').filter(key => !key.startsWith('[title]')).join(';'));
            }
        }

        icon.append(glyph, caption);
        icon.classList.add('clear-toolbar-control');
        icon.setAttribute('role', 'button');
        icon.setAttribute('aria-label', label);
        icon.setAttribute('aria-controls', panel.id);
        icon.tabIndex = 0;
        icon.addEventListener('keydown', (event) => {
            if ((event.key === 'Enter' || event.key === ' ') && !event.altKey &&
                !event.ctrlKey && !event.metaKey && !event.shiftKey) {
                event.preventDefault();
                event.stopPropagation();
                if (!event.repeat) icon.click();
            }
        });
        syncState(icon);
        observer.observe(icon, { attributes: true, attributeFilter: ['class'] });
    }

    toolbar.classList.add('clear-toolbar');
}
