import { inRussian } from './generation-help.js';

const panel = document.getElementById('WorldInfo');
const get = id => panel?.querySelector('#' + id);
const editor = get('world_editor_select');
const popup = get('world_popup');
const books = editor?.parentElement;
const entries = get('world_info_search')?.parentElement;
const activation = panel?.querySelector('#wiTopBlock .inline-drawer-header');
const ru = (russian, english) => inRussian ? russian : english;

if (books && entries && popup && activation && !panel.classList.contains('clear-books')) {
    panel.classList.add('clear-books');
    books.classList.add('cb-books');
    entries.classList.add('cb-entries');
    const header = document.createElement('label');
    header.htmlFor = editor.id;
    header.textContent = ru('Редактирование лорбука', 'Edit a lorebook');
    books.before(header);
    activation.querySelector('b')?.replaceChildren(ru('Настройки активации', 'Activation settings'));

    // Keep Tavern's original buttons, including the listeners it replaces on book changes.
    function caption(id, label) {
        const node = get(id);
        if (!node) return;
        node.classList.add('cb-caption');
        node.dataset.caption = label;
        node.setAttribute('aria-label', label);
    }
    caption('world_import_button', ru('Импорт', 'Import'));
    caption('world_popup_new', ru('Новая запись', 'New entry'));
    const more = document.createElement('div');
    more.className = 'cb-more';
    more.id = 'clear-book-actions';
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'cb-toggle';
    toggle.title = ru('Действия с лорбуком и записями', 'Lorebook and entry actions');
    toggle.setAttribute('aria-label', toggle.title);
    toggle.setAttribute('aria-controls', more.id);
    const dots = document.createElement('i');
    dots.className = 'fa-solid fa-ellipsis';
    dots.setAttribute('aria-hidden', 'true');
    toggle.append(dots);
    function setOpen(open) {
        more.hidden = !open;
        toggle.setAttribute('aria-expanded', String(open));
    }
    toggle.onclick = () => setOpen(more.hidden);
    entries.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !more.hidden) {
            event.stopPropagation();
            setOpen(false);
            toggle.focus();
        }
    });
    get('world_popup_new').after(toggle, more);

    function group(title, commands) {
        const section = document.createElement('div');
        const heading = document.createElement('strong');
        heading.textContent = title;
        section.append(heading);
        for (const [id, label] of commands) {
            const node = get(id);
            if (!node) continue;
            caption(id, label);
            section.append(node);
            node.addEventListener('click', () => setOpen(false));
        }
        more.append(section);
    }
    group(ru('Лорбук', 'Lorebook'), [
        ['world_popup_name_button', ru('Переименовать', 'Rename')],
        ['world_duplicate', ru('Создать копию', 'Duplicate')],
        ['world_popup_export', ru('Экспорт', 'Export')],
        ['world_popup_delete', ru('Удалить лорбук', 'Delete book')],
    ]);
    group(ru('Записи', 'Entries'), [
        ['OpenAllWIEntries', ru('Развернуть все', 'Expand all')],
        ['CloseAllWIEntries', ru('Свернуть все', 'Collapse all')],
        ['world_backfill_memos', ru('Заполнить заголовки', 'Fill empty titles')],
        ['world_apply_current_sorting', ru('Перенумеровать записи', 'Apply sorting')],
        ['world_refresh', ru('Обновить список', 'Refresh list')],
    ]);
    const sync = () => {
        setOpen(false);
        popup.classList.toggle('cb-selected', !!editor.value);
    };
    window.jQuery(editor).on('change.clearBooks', sync);
    sync();
}
