import { inRussian } from './generation-help.js';

const root = document.getElementById('user-settings-block-content');
const search = document.getElementById('settingsSearch');
const tr = (ru, en) => inRussian ? ru : en;

if (root && search && !root.classList.contains('ct-settings')) {
    const groups = [];
    function group(selector, icon, title, hint, order) {
        const block = root.querySelector(selector);
        if (!block) return;
        const section = document.createElement('details');
        section.className = 'ct-section';
        section.style.order = order;
        const summary = document.createElement('summary');
        const glyph = document.createElement('i');
        glyph.className = 'fa-solid fa-fw fa-' + icon;
        glyph.setAttribute('aria-hidden', 'true');
        const text = document.createElement('span');
        const name = document.createElement('strong');
        name.textContent = title;
        const description = document.createElement('small');
        description.textContent = hint;
        text.append(name, description);
        const arrow = document.createElement('i');
        arrow.className = 'fa-solid fa-chevron-down';
        arrow.setAttribute('aria-hidden', 'true');
        summary.append(glyph, text, arrow);
        block.before(section);
        section.append(summary, block);
        block.classList.add('ct-body');
        groups.push(section);
    }
    root.classList.add('ct-settings');
    group('[name="themeToggles"]', 'sliders', tr('Элементы интерфейса','Interface options'), tr('Визуальная новелла, ползунки, подписи сообщений','Visual novel mode, sliders, message details'), 2);
    group('#UI-Theme-Block', 'palette', tr('Оформление','Appearance'), tr('Темы, цвета, аватарки, размер текста','Themes, colors, avatars, text size'), 1);
    const switches = root.querySelector('[name="themeToggles"]')?.closest('.ct-section');
    if (switches && switches.parentElement !== root) root.append(switches);
    group('[name="CharacterHandlingToggles"]', 'address-card', tr('Персонажи','Characters'), tr('Карточки, ярлыки и поиск','Cards, tags and search'), 4);
    group('#CustomCSS-block', 'code', 'CSS', tr('Собственные стили интерфейса','Custom interface styles'), 7);
    const css = root.querySelector('#CustomCSS-block')?.closest('.ct-section');
    if (css) root.append(css);
    group('[name="MiscellaneousToggles"]', 'volume-high', tr('Звук и поведение','Sound and behavior'), tr('Вывод текста, уведомления, ввод и окна','Streaming, notifications, input and windows'), 5);
    group('[name="ChatMessageHandlingToggles"]', 'comments', tr('Чаты и сообщения','Chats and messages'), tr('История, редактирование и продолжение ответов','History, editing and continuation'), 3);
    group('[name="AutoCompleteToggle"]', 'keyboard', tr('Автодополнение','Autocomplete'), tr('Подсказки при вводе','Suggestions while typing'), 6);
    group('[name="STscriptToggles"]', 'terminal', 'STscript', tr('Настройки сценариев и команд','Scripts and commands'), 8);

    const empty = document.createElement('div');
    empty.className = 'ct-empty';
    empty.textContent = tr('Совпадений нет. Попробуй часть названия.', 'No matches. Try a shorter term.');
    empty.hidden = true;
    root.prepend(empty);
    let saved;
    const opened = new Set();
    function filter() {
        const query = search.value.trim().toLowerCase();
        if (!query && !saved) return;
        if (!saved) saved = new Set(groups.filter(item => item.open));
        const needed = new Set();
        for (const section of groups) {
            const hits = section.querySelectorAll('.highlighted');
        const match = hits.length || section.querySelector('summary').textContent.toLowerCase().includes(query)
                || section.querySelector('h4')?.textContent.toLowerCase().includes(query);
            section.hidden = !!query && !match;
            section.open = query ? !!match : saved.has(section);
            for (const hit of hits) {
                const sub = hit.closest('.inline-drawer-content');
                if (sub && query && !sub.closest('[name="AutoCompleteToggle"]')) needed.add(sub);
            }
        }
        for (const sub of opened) {
            if (needed.has(sub)) continue;
            if (sub.parentElement.querySelector('.inline-drawer-icon.up')) sub.previousElementSibling.click();
            opened.delete(sub);
        }
        for (const sub of needed) {
            if (!sub.parentElement.querySelector('.inline-drawer-icon.down')) continue;
            sub.previousElementSibling.click();
            opened.add(sub);
        }
        empty.hidden = groups.some(item => !item.hidden);
        if (!query) saved = null;
    }
    // Wait for all native search listeners regardless of extension loading order.
    let timer;
    window.jQuery(search).on('input.clearSettings change.clearSettings', () => {
        clearTimeout(timer);
        timer = setTimeout(filter, 0);
    });
}
