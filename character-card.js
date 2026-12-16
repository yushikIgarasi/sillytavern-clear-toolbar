import { inRussian } from './generation-help.js';

const avatar = document.getElementById('avatar_div');
const form = document.getElementById('form_create');
const chatLore = avatar?.querySelector('.chat_lorebook_button');
const actions = [
    ['advanced_div', 'fa-book', 'Расширенное описание', 'Advanced definitions', 'file'],
    ['world_button', 'fa-globe', 'Лорбук персонажа', 'Character lorebook', 'lore'],
    [chatLore, 'fa-passport', 'Лорбук чата', 'Chat lorebook', 'chat'],
    ['char_connections_button', 'fa-face-smile', 'Связанные персоны', 'Linked personas', 'personas'],
];
const controls = actions.map(([target, ...options]) => [
    typeof target === 'string' ? document.getElementById(target) : target, ...options,
]);

function icon(className) {
    const element = document.createElement('i');
    element.className = className;
    element.setAttribute('aria-hidden', 'true');
    return element;
}

function supportSpace(control) {
    control.addEventListener('keydown', (event) => {
        if (event.key !== ' ' || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        event.stopPropagation();
        if (!event.repeat) control.click();
    });
}

if (form && avatar && controls.every(([control]) => avatar.contains(control)) &&
    !avatar.parentElement.querySelector('.clear-card-actions')) {
    const row = document.createElement('div');
    // Tavern uses this class to show chat lore while editing an existing character.
    row.className = 'clear-card-actions form_create_bottom_buttons_block';
    row.setAttribute('role', 'group');
    row.setAttribute('aria-label', inRussian ? 'Настройки персонажа' : 'Character settings');
    const tags = avatar.parentElement.querySelector('#tags_div');
    (tags ?? avatar).after(row);

    for (const [control, oldIcon, ru, en, kind] of controls) {
        const label = inRussian ? ru : en;
        const glyph = document.createElement('span');
        glyph.className = 'clear-card-action-glyph';
        glyph.setAttribute('aria-hidden', 'true');

        if (kind === 'lore') {
            glyph.classList.add('clear-card-action-lore');
            const url = new URL('icons/lorebooks.png', import.meta.url);
            glyph.style.setProperty('--clear-card-lore-icon', `url("${url.href}")`);
        } else {
            const symbol = { file: 'fa-file-lines', chat: 'fa-bookmark', personas: 'fa-user-group' }[kind];
            glyph.append(icon(`fa-solid ${symbol}`));
            if (kind === 'personas') {
                glyph.append(icon('fa-solid fa-link clear-card-action-link'));
            }
        }

        const caption = document.createElement('span');
        caption.className = 'clear-card-action-caption';
        caption.textContent = label;
        control.classList.remove('fa-solid', oldIcon);
        control.classList.add('clear-card-action');
        control.setAttribute('role', 'button');
        control.setAttribute('aria-label', label);
        control.append(glyph, caption);
        supportSpace(control);
        row.append(control);
    }

    const favorite = document.getElementById('favorite_button');
    const nameSource = document.getElementById('character_popup-button-h3');
    const avatarControls = document.getElementById('avatar_controls');
    const dropdown = document.getElementById('char-management-dropdown');
    const exportButton = document.getElementById('export_button');
    const copyButton = document.getElementById('dupe_button');
    const deleteButton = document.getElementById('delete_button');

    if (favorite && nameSource && avatarControls && dropdown?.parentElement && exportButton && copyButton && deleteButton) {
        form.classList.add('clear-character-editor');

        const heading = document.createElement('div');
        heading.className = 'clear-card-heading';
        const back = document.createElement('button');
        back.type = 'button';
        back.className = 'clear-card-text-button';
        back.append(icon('fa-solid fa-arrow-left'), inRussian ? 'Библиотека' : 'Library');
        back.addEventListener('click', () => document.getElementById('rm_button_characters')?.click());

        const menuAnchor = document.createElement('div');
        menuAnchor.className = 'clear-card-menu-anchor';
        const more = document.createElement('button');
        more.type = 'button';
        more.className = 'clear-card-text-button clear-card-more';
        more.append(icon('fa-solid fa-ellipsis'));
        more.setAttribute('aria-label', inRussian ? 'Действия с персонажем' : 'Character actions');
        more.setAttribute('aria-controls', 'clear-card-menu');
        const menu = document.createElement('div');
        menu.id = 'clear-card-menu';
        const setMenuOpen = (open) => {
            if (open) renderExtraActions();
            else extra.open = false;
            menu.hidden = !open;
            if (open) menu.scrollTop = 0;
            more.setAttribute('aria-expanded', String(open));
        };
        more.addEventListener('click', () => setMenuOpen(menu.hidden));

        for (const [control, oldIcon, symbol, ru, en] of [
            [exportButton, 'fa-file-export', 'fa-download', 'Экспортировать', 'Export'],
            [copyButton, 'fa-clone', 'fa-copy', 'Создать копию', 'Duplicate'],
            [deleteButton, 'fa-skull', 'fa-trash-can', 'Удалить персонажа', 'Delete character'],
        ]) {
            control.classList.remove('fa-solid', oldIcon);
            control.classList.add('clear-card-menu-action');
            const caption = document.createElement('span');
            caption.textContent = inRussian ? ru : en;
            control.setAttribute('role', 'button');
            control.setAttribute('aria-label', caption.textContent);
            control.append(icon(`fa-solid fa-fw ${symbol}`), caption);
            supportSpace(control);
        }
        copyButton.addEventListener('click', () => setMenuOpen(false));
        deleteButton.classList.replace('red_button', 'clear-danger-action');
        deleteButton.addEventListener('click', () => setMenuOpen(false));
        const nativeExtra = dropdown.parentElement;
        nativeExtra.hidden = true;
        const extra = document.createElement('details');
        extra.classList.add('clear-card-extra');
        const summary = document.createElement('summary');
        summary.textContent = inRussian ? 'Дополнительные действия' : 'More actions';
        const extraList = document.createElement('div');
        extra.append(summary, extraList, nativeExtra);
        function runCardAction(option) {
            if (!option) return;
            setMenuOpen(false);
            dropdown.selectedIndex = option.index;
            dropdown.dispatchEvent(new Event('change', { bubbles: true }));
        }
        function renderExtraActions() {
            extraList.replaceChildren();
            for (const option of dropdown.options) {
                if (option.disabled || option.hidden || option.id === 'renameCharButton' ||
                    getComputedStyle(option).display === 'none') continue;
                const action = document.createElement('button');
                action.type = 'button';
                action.className = 'clear-card-text-button clear-card-extra-action';
                action.textContent = option.textContent.trim();
                action.addEventListener('click', () => runCardAction(option));
                extraList.append(action);
            }
        }
        // Keep the export button visible as the anchor for the original PNG/JSON popup.
        menu.append(exportButton, copyButton, extra, deleteButton);
        menuAnchor.append(more, menu);
        heading.append(back, menuAnchor);
        form.prepend(heading);
        setMenuOpen(false);

        const identity = document.createElement('div');
        identity.className = 'clear-card-identity';
        const nameGroup = document.createElement('div');
        nameGroup.className = 'clear-card-name-group';
        const name = document.createElement('strong');
        name.className = 'clear-card-name';
        const syncName = () => { name.textContent = nameSource.textContent; };
        const identityAction = (symbol, label, perform) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'clear-card-text-button clear-card-icon-button';
            button.setAttribute('aria-label', label);
            button.title = label;
            button.append(icon(`fa-solid ${symbol}`));
            button.addEventListener('click', perform);
            return button;
        };
        const rename = identityAction('fa-pencil', inRussian ? 'Изменить имя' : 'Change name', () => {
            runCardAction(Array.from(dropdown.options).find(option => option.id === 'renameCharButton'));
        });
        nameGroup.append(name, rename);
        const camera = identityAction('fa-camera', inRussian ? 'Сменить аватар' : 'Change avatar', () => {
            document.getElementById('add_avatar_button')?.click();
        });
        const star = icon('fa-regular fa-star');
        favorite.classList.remove('fa-solid', 'fa-star');
        favorite.setAttribute('role', 'button');
        favorite.setAttribute('aria-label', inRussian ? 'Избранное' : 'Favorite');
        favorite.classList.add('clear-card-favorite');
        favorite.append(star);
        supportSpace(favorite);
        identity.append(nameGroup, camera, favorite);
        avatarControls.prepend(identity);

        const syncFavorite = () => {
            const selected = favorite.classList.contains('fav_on');
            star.classList.toggle('fa-solid', selected);
            star.classList.toggle('fa-regular', !selected);
            favorite.setAttribute('aria-pressed', String(selected));
        };
        syncName();
        syncFavorite();
        new MutationObserver(syncName).observe(nameSource, { childList: true, characterData: true, subtree: true });
        new MutationObserver(syncFavorite).observe(favorite, { attributes: true, attributeFilter: ['class'] });
        new MutationObserver(() => setMenuOpen(false)).observe(form, { attributes: true, attributeFilter: ['actiontype'] });

        document.addEventListener('click', (event) => {
            if (menu.hidden || menuAnchor.contains(event.target)) return;
            setMenuOpen(false);
        });
        menuAnchor.addEventListener('keydown', (event) => {
            if (event.key !== 'Escape' || menu.hidden) return;
            if (document.getElementById('export_format_popup')?.getClientRects().length) exportButton.click();
            setMenuOpen(false);
            more.focus();
        });
    }
}

