import { inRussian } from './generation-help.js';

const tr = (ru, en) => inRussian ? ru : en;
function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    if (text) node.textContent = text;
    return node;
}
function rename(node, label) {
    node.setAttribute('data-i18n', '');
    node.textContent = label;
}
function heading(title, icon) {
    const node = element('h2', 'ctd-heading');
    const glyph = element('i', 'fa-solid fa-' + icon);
    glyph.setAttribute('aria-hidden', 'true');
    node.append(glyph, title);
    return node;
}
function account(dialog) {
    const profile = dialog.querySelector('.userName')?.closest('.popup-content')?.firstElementChild;
    const name = profile?.querySelector('.userName');
    const reset = profile?.querySelector('.userResetAllButton');
    if (!name || !reset) return false;
    profile.classList.add('ctd-profile');
    const identity = profile.querySelector('.userHandle').closest('div').parentElement.parentElement;
    const info = identity.parentElement.parentElement;
    const avatar = info.querySelector('.avatar').parentElement;
    const greeting = name.closest('h2');
    greeting.firstElementChild.remove();
    const identityCard = element('div', 'ctd-identity');
    const facts = element('div', 'ctd-facts');
    facts.append(greeting, identity);
    identityCard.append(avatar, facts);
    info.replaceWith(identityCard);
    profile.prepend(heading(tr('Аккаунт', 'Account'), 'user'));
    const hint = profile.querySelector('.accountsDisabledHint');
    if (hint && hint.style.display !== 'none') {
        const details = element('details', 'ctd-note');
        details.append(element('summary', '', tr('Локальный аккаунт', 'Local account')), hint);
        identityCard.after(details);
    }
    const risk = reset.parentElement.parentElement;
    const details = element('details', 'ctd-risk');
    details.append(element('summary', '', tr('Сброс данных', 'Reset data')), reset.parentElement);
    risk.replaceWith(details);
    for (const [selector, icon, label] of [
        ['.userAvatarChange', 'camera', tr('Сменить фото', 'Change photo')],
        ['.userAvatarRemove', 'xmark', tr('Убрать фото', 'Remove photo')],
        ['.userChangeNameButton', 'pencil', tr('Изменить имя', 'Change name')],
    ]) {
        const control = profile.querySelector(selector);
        control.querySelector('i').className = 'fa-solid fa-' + icon;
        control.title = label;
        control.setAttribute('aria-label', label);
        control.setAttribute('data-i18n', '');
    }
    return true;
}
function manage(dialog) {
    const list = dialog.querySelector('.extensions_info');
    if (!list) return false;
    const toolbar = list.querySelector('.extensions_toolbar');
    const title = heading(tr('Управление расширениями', 'Manage extensions'), 'puzzle-piece');
    const filter = element('input', 'text_pole ctd-search');
    filter.type = 'search';
    filter.placeholder = tr('Найти расширение', 'Find an extension');
    filter.setAttribute('aria-label', filter.placeholder);
    const empty = element('p', 'ctd-empty', tr('Расширения не найдены.', 'No extensions found.'));
    empty.hidden = true;
    list.prepend(title, filter, empty);
    toolbar.querySelectorAll('button').forEach((button, index) => {
        const icon = element('i', 'fa-solid ' + ['fa-arrows-rotate', 'fa-circle-check', 'fa-arrow-down-a-z'][index]);
        icon.setAttribute('aria-hidden', 'true');
        button.prepend(icon);
    });
    const rows = [...list.querySelectorAll('.extension_block')];
    for (const row of rows) {
        const name = row.querySelector('.extension_name').textContent;
        const toggle = row.querySelector('.extension_toggle input');
        toggle.setAttribute('aria-label', name);
        row.querySelectorAll('.extension_actions button').forEach(button => button.setAttribute('aria-label', button.title));
    }
    filter.addEventListener('input', () => {
        const query = filter.value.trim().toLocaleLowerCase();
        let shown = 0;
        for (const row of rows) {
            row.hidden = !row.querySelector('.extension_name').textContent.toLocaleLowerCase().includes(query);
            if (!row.hidden) shown++;
        }
        empty.hidden = shown > 0;
    });
    return true;
}
function install(dialog) {
    const branch = dialog.querySelector('#extension_branch_name');
    const input = dialog.querySelector('.popup-input');
    const content = dialog.querySelector('.popup-content');
    if (!branch || !input || !content) return false;
    const warning = content.querySelector('p span[data-i18n*="external extensions"]');
    const tip = element('details', 'ctd-note');
    tip.append(element('summary', '', tr('Об установке из внешних источников', 'About external extensions')));
    if (warning) tip.append(element('p', '', warning.textContent.trim()));
    content.replaceChildren(heading(tr('Установить расширение', 'Install extension'), 'download'), tip);
    input.id = 'clear-extension-url';
    input.inputMode = 'url';
    input.placeholder = 'https://github.com/author/extension-name';
    input.spellcheck = false;
    const label = element('label', 'ctd-url', tr('Ссылка на Git-репозиторий', 'Git repository URL'));
    label.htmlFor = input.id;
    input.before(label);
    branch.placeholder = tr('Например, main или v1.0.0', 'For example, main or v1.0.0');
    const branchLabel = dialog.querySelector('label[for="extension_branch_name"] > span');
    if (branchLabel) rename(branchLabel, tr('Ветка или тег · необязательно', 'Branch or tag · optional'));
    return true;
}

function enhance(dialog) {
    if (dialog.dataset.clearSettingsDialog || !dialog.matches('dialog.popup')) return;
    for (const [name, apply] of [['account', account], ['manage', manage], ['install', install]]) {
        if (!apply(dialog)) continue;
        dialog.dataset.clearSettingsDialog = name;
        break;
    }
}
new MutationObserver(records => {
    const dialogs = new Set();
    for (const { target, addedNodes } of records) {
        if (target instanceof Element) {
            const parent = target.closest('dialog.popup');
            if (parent) dialogs.add(parent);
        }
        for (const node of addedNodes) {
            if (!(node instanceof Element)) continue;
            if (node.matches('dialog.popup')) dialogs.add(node);
            node.querySelectorAll('dialog.popup').forEach(dialog => dialogs.add(dialog));
        }
    }
    dialogs.forEach(enhance);
}).observe(document.body, { childList:true, subtree:true });
