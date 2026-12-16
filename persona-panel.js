import { user_avatar } from '/scripts/personas.js';
import { inRussian } from './generation-help.js';
import { createListGridToggle, createListPager } from './list-controls.js';

const copy = inRussian ? {
    main: 'Моя персона', edit: 'Редактирование персоны', back: 'К списку персон',
    more: 'Общие действия', docs: 'Справка о персонах', pages: 'Страницы списка персон',
    active: 'Активная персона', inChat: 'Сейчас в чате', editButton: 'Изменить', list: 'Персоны',
    create: 'Новая персона', search: 'Найти персону',
    sort: 'Сортировать персоны', name: 'Имя', rename: 'Изменить имя', avatar: 'Сменить аватар',
    description: 'Описание', lore: 'Лорбук персоны', link: 'Привязать', where: 'Где использовать',
    default: ['В новых чатах', 'Сделать персоной по умолчанию'],
    character: ['С этим персонажем', 'Выбирать в диалогах с этим персонажем'],
    chat: ['В этом чате', 'Закрепить в текущем диалоге'],
    defaultStatus: 'По умолчанию для новых чатов', chatStatus: 'Закреплена в этом чате',
    position: 'Куда добавлять описание', sync: 'Обновить имя в прошлых сообщениях',
    duplicate: 'Создать копию', delete: 'Удалить персону', done: 'Готово',
} : {
    main: 'My persona', edit: 'Edit persona', back: 'Back to personas',
    more: 'More actions', docs: 'Persona help', pages: 'Persona list pages',
    active: 'Active persona', inChat: 'In this chat', editButton: 'Edit', list: 'Personas',
    create: 'New persona', search: 'Find a persona',
    sort: 'Sort personas', name: 'Name', rename: 'Change name', avatar: 'Change avatar',
    description: 'Description', lore: 'Persona lorebook', link: 'Link', where: 'Where to use',
    default: ['In new chats', 'Use as the default persona'],
    character: ['With this character', 'Use in chats with this character'],
    chat: ['In this chat', 'Pin to the current chat'],
    defaultStatus: 'Default for new chats', chatStatus: 'Pinned to this chat',
    position: 'Where to add the description', sync: 'Update name in past messages',
    duplicate: 'Duplicate', delete: 'Delete persona', done: 'Done',
};

function element(tag, className, content) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content) node.append(content);
    return node;
}

function glyph(name) {
    const node = element('i', `fa-solid fa-fw ${name}`);
    node.setAttribute('aria-hidden', 'true');
    return node;
}

function action(label, symbol, perform, iconOnly = false) {
    const button = element('button', 'clear-persona-button');
    button.type = 'button';
    if (symbol) button.append(glyph(symbol));
    if (iconOnly) {
        button.setAttribute('aria-label', label);
        button.title = label;
        button.classList.add('clear-persona-icon-button');
    } else button.append(label);
    button.addEventListener('click', perform);
    return button;
}

function labelNative(node, oldIcon, newIcon, label, iconOnly = false) {
    node.classList.remove('fa-solid', oldIcon);
    node.classList.add('clear-persona-native', ...(iconOnly ? ['clear-persona-icon-button'] : []));
    node.setAttribute('role', 'button');
    node.setAttribute('aria-label', label);
    node.append(glyph(newIcon));
    if (!iconOnly) node.append(element('span', '', label));
    node.addEventListener('keydown', (event) => {
        if (event.key !== ' ' || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        event.stopPropagation();
        if (!event.repeat) node.click();
    });
}

const panel = document.getElementById('PersonaManagement');
const parent = panel?.querySelector('#persona-management-block');
const list = parent?.querySelector('.persona_management_left_column');
const edit = parent?.querySelector('.persona_management_right_column');
const current = edit?.querySelector('.persona_management_current_persona');
const settings = edit?.querySelector('.persona_management_global_settings');
const search = list?.querySelector('#persona_search_bar');
const avatarList = list?.querySelector('#user_avatar_block');
const name = current?.querySelector('#your_name');

const globalOptions = [
    ['persona_show_notifications', 'fa-bell', ['Уведомления', 'Показывать сообщение при смене персоны.'],
        ['Notifications', 'Show a message when the persona changes.']],
    ['persona_allow_multi_connections', 'fa-user-group', ['Несколько персон на персонажа', 'Предлагать выбор, если привязано несколько персон.'],
        ['Multiple personas per character', 'Offer a choice when several personas are linked.']],
    ['persona_auto_lock', 'fa-thumbtack', ['Автопривязка к чату', 'Запоминать выбранную персону для этого чата.'],
        ['Pin automatically to chat', 'Remember the selected persona for this chat.']],
];

if (list && edit && current && settings && search && avatarList && name && !panel.classList.contains('clear-persona-panel')) {
    const { getThumbnailUrl, getCurrentChatId, eventSource, event_types: events } = SillyTavern.getContext();
    const $id = (id) => panel.querySelector(`#${id}`);
    const oldHeading = parent.previousElementSibling;
    oldHeading.classList.add('clear-persona-legacy-heading');
    const options = element('div', 'clear-persona-options');
    options.id = 'clear-persona-menu';
    const heading = element('h2', 'clear-persona-title', copy.main);
    const back = action(copy.back, 'fa-arrow-left', () => setView('list', true), true);
    const more = action(copy.more, 'fa-ellipsis', () => setMenu(options.hidden), true);
    more.setAttribute('aria-controls', options.id);
    const header = element('div', 'clear-persona-header');
    header.append(back, heading, more, options);
    oldHeading.before(header);

    const backup = $id('personas_backup');
    const restore = $id('personas_restore');
    const stats = oldHeading.querySelector('.user_stats_button');
    const docs = oldHeading.querySelector('a[href]');
    options.append(backup, restore, stats);
    if (docs) {
        docs.classList.add('clear-persona-docs');
        docs.replaceChildren(glyph('fa-circle-question'), copy.docs);
        options.append(docs);
    }
    for (const control of [backup, restore, stats, docs].filter(Boolean)) {
        control.addEventListener('click', () => setMenu(false));
    }

    const active = element('div', 'clear-persona-active');
    const activeCaption = element('span', 'clear-persona-muted', copy.active);
    const activeRow = element('div', 'clear-persona-active-row');
    const activeImage = element('img', 'clear-persona-image');
    activeImage.alt = '';
    const activeText = element('div', 'clear-persona-active-text');
    const activeName = element('strong', 'clear-persona-current-name');
    const activeStatus = element('span', 'clear-persona-muted');
    activeText.append(activeName, activeStatus);
    activeRow.append(activeImage, activeText, action(copy.editButton, 'fa-pencil', () => setView('edit', true)));
    active.append(activeCaption, activeRow);
    const listHeading = element('div', 'clear-persona-list-heading');
    const create = $id('create_dummy_persona');
    create.classList.add('clear-persona-create');
    create.firstElementChild.className = 'fa-solid fa-fw fa-plus';
    create.lastElementChild.setAttribute('data-i18n', '');
    create.lastElementChild.textContent = copy.create;
    create.setAttribute('aria-label', copy.create);
    listHeading.append(element('h3', '', copy.list), create);
    const searchRow = search.parentElement;
    searchRow.classList.add('clear-persona-search-row');
    search.setAttribute('aria-label', copy.search);
    $id('persona_sort_order').setAttribute('aria-label', copy.sort);
    const nativeGrid = $id('persona_grid_toggle');
    nativeGrid.after(createListGridToggle(nativeGrid, avatarList, 'gridView'));
    const pagination = $id('persona_pagination_container');
    const { pages, sizeRow } = createListPager(pagination, avatarList, copy.pages);
    avatarList.after(pages, sizeRow, pagination);
    list.prepend(active, listHeading);
    list.append(settings);
    const settingsHeading = settings.querySelector('h4');
    if (settingsHeading) relabelHeading(settingsHeading, inRussian ? 'Общие настройки персон' : 'Global persona settings', 'fa-gear');
    for (const [id, symbol, ru, en] of globalOptions) {
        const checkbox = $id(id);
        const label = checkbox?.closest('label');
        if (!label) continue;
        const [title, hint] = inRussian ? ru : en;
        const text = element('span', 'clear-persona-setting-text');
        text.append(element('strong', '', title), element('small', 'clear-persona-muted', hint));
        label.replaceChildren(glyph(symbol), text, checkbox);
    }

    const identity = element('div', 'clear-persona-identity');
    const editorAvatar = element('img', 'clear-persona-image');
    editorAvatar.alt = '';
    const nameWrap = element('div', 'clear-persona-active-text');
    const rename = $id('persona_rename_button');
    const avatar = $id('persona_set_image_button');
    labelNative(rename, 'fa-pencil', 'fa-pencil', copy.rename, true);
    labelNative(avatar, 'fa-image', 'fa-camera', copy.avatar, true);
    nameWrap.append(element('span', 'clear-persona-muted', copy.name), name);
    const avatarTarget = action(copy.avatar, null, () => avatar.click(), true);
    avatarTarget.classList.add('clear-persona-avatar-target');
    avatarTarget.append(editorAvatar);
    identity.append(avatarTarget, nameWrap, rename, avatar);
    current.prepend(identity);

    const description = $id('persona_description');
    description.rows = 4;
    description.setAttribute('aria-label', copy.description);
    const loreOriginal = $id('persona_lore_button');
    const loreMenu = $id('persona-management-dropdown');
    labelNative(loreOriginal, 'fa-globe', 'fa-book-open', copy.lore);
    const loreRow = element('div', 'clear-persona-lore-row');
    loreRow.append(loreOriginal, action(copy.link, 'fa-link', () => {
        const linkOption = $id('persona_lorebook_link');
        if (!linkOption) return;
        loreMenu.selectedIndex = linkOption.index;
        loreMenu.dispatchEvent(new Event('change', { bubbles: true }));
    }));
    description.after(loreRow);

    const scopes = [
        [$id('lock_persona_default'), 'fa-crown', copy.default],
        [$id('lock_persona_to_char'), 'fa-user', copy.character],
        [$id('lock_user_name'), 'fa-comment-dots', copy.chat],
    ];
    const scopesBox = $id('persona_connections_buttons');
    const scopesHeading = scopesBox.previousElementSibling;
    function relabelHeading(node, label, symbol) {
        if (node.hasAttribute('data-i18n')) node.setAttribute('data-i18n', '');
        node.replaceChildren(...(symbol ? [glyph(symbol), label] : [label]));
    }
    relabelHeading(scopesHeading, copy.where);
    for (const [control, symbol, [label, descriptionText]] of scopes) {
        control.classList.add('clear-persona-scope');
        control.setAttribute('role', 'button');
        control.setAttribute('aria-label', label);
        control.append(
            glyph(symbol),
            element('span', 'clear-persona-scope-name', element('strong', '', label)),
            element('span', 'clear-persona-scope-check'),
        );
        control.querySelector('.clear-persona-scope-name').append(element('small', 'clear-persona-muted', descriptionText));
        const indicator = control.querySelector('.clear-persona-scope-check');
        indicator.setAttribute('aria-hidden', 'true');
        control.addEventListener('keydown', (event) => {
            if (event.key !== ' ' || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
            event.preventDefault();
            event.stopPropagation();
            if (!event.repeat) control.click();
        });
    }
    const position = current.querySelector('.persona_management_description_position_container');
    const positionHeading = position.previousElementSibling;
    const select = $id('persona_description_position');
    select.setAttribute('aria-label', copy.position);
    relabelHeading(positionHeading.querySelector('h4'), copy.position, 'fa-align-left');
    current.append(positionHeading, position);
    const secondary = element('div', 'clear-persona-secondary');
    for (const [id, oldIcon, newIcon, label] of [
        ['sync_name_button', 'fa-sync', 'fa-rotate', copy.sync],
        ['persona_duplicate_button', 'fa-clone', 'fa-copy', copy.duplicate],
        ['persona_delete_button', 'fa-skull', 'fa-trash-can', copy.delete],
    ]) {
        const control = $id(id);
        labelNative(control, oldIcon, newIcon, label);
        secondary.append(control);
    }
    secondary.querySelector('#persona_delete_button').classList.replace('red_button', 'clear-danger-action');
    current.append(secondary, action(copy.done, null, () => setView('list', true)));
    panel.classList.add('clear-persona-panel');
    setView('list');

    function setMenu(open) {
        options.hidden = !open;
        more.setAttribute('aria-expanded', String(open));
    }

    function setView(activeView, focus = false) {
        panel.dataset.personaView = activeView;
        back.hidden = activeView === 'list';
        heading.textContent = activeView === 'edit' ? copy.edit : copy.main;
        setMenu(false);
        panel.scrollTop = 0;
        if (focus) (back.hidden ? active.querySelector('button') : back).focus();
    }

    function syncSummary() {
        const selectedName = name.textContent.trim();
        if (activeName.textContent !== selectedName) activeName.textContent = selectedName;
        activeCaption.textContent = getCurrentChatId() ? copy.inChat : copy.active;
        const rendered = avatarList.querySelector('.avatar-container.selected img');
        const url = rendered?.getAttribute('src') || (user_avatar ? getThumbnailUrl('persona', user_avatar) : '/img/user-default.png');
        for (const image of [activeImage, editorAvatar]) {
            if (image.getAttribute('src') !== url) image.src = url;
        }
        const status = scopes[2][0].classList.contains('locked') ? copy.chatStatus
            : scopes[0][0].classList.contains('locked') ? copy.defaultStatus : '';
        activeStatus.textContent = status;
        activeStatus.hidden = !status;
        for (const [control] of scopes) {
            const selected = control.classList.contains('locked');
            control.setAttribute('aria-pressed', String(selected));
            control.querySelector('.clear-persona-scope-check').textContent = selected ? '✓' : '';
        }
    }

    const observer = new MutationObserver(syncSummary);
    observer.observe(name, { childList: true, subtree: true, characterData: true });
    observer.observe(avatarList, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'src'] });
    for (const [control] of scopes) observer.observe(control, { attributes: true, attributeFilter: ['class'] });
    for (const event of [events.APP_READY, events.CHAT_CHANGED, events.PERSONA_CHANGED]) eventSource.on(event, syncSummary);
    new MutationObserver(() => {
        if (panel.classList.contains('openDrawer')) syncSummary();
        else setView('list');
    }).observe(panel, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('click', (event) => {
        if (!options.hidden && !header.contains(event.target)) setMenu(false);
    });
    header.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape' || options.hidden) return;
        setMenu(false);
        more.focus();
    });
    syncSummary();
}

