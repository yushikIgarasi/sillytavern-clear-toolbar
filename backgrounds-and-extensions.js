import { inRussian } from './generation-help.js';

const backgrounds = document.getElementById('Backgrounds');
const backgroundHeader = backgrounds?.querySelector('.bg-header-row-1');

if (backgroundHeader) {
    const fitting = backgroundHeader.querySelector('#background_fitting');
    const fittingLabel = document.createElement('label');
    fittingLabel.className = 'clear-bg-fitting';
    fitting.before(fittingLabel);
    fittingLabel.append(inRussian ? 'Подгонка' : 'Fit', fitting);
    backgroundHeader.querySelector('.expander')?.remove();

    const actions = document.createElement('div');
    actions.className = 'clear-bg-actions';
    for (const id of ['auto_background', 'bg_add_folder_button', 'add_background_button_top']) {
        const control = backgroundHeader.querySelector('#' + id);
        control.classList.add('clear-panel-action');
        actions.append(control);
    }
    backgroundHeader.append(actions);
    actions.querySelector('#add_background_button_top').classList.add('clear-panel-primary');

    const selection = backgrounds.querySelector('#bg_selection_mode_button');
    const selectionIcon = selection.querySelector('i');
    selectionIcon.classList.remove('fa-edit');
    selectionIcon.setAttribute('aria-hidden', 'true');
    const selectionLabel = document.createElement('span');
    selectionLabel.className = 'clear-bg-selection-label';
    selectionIcon.after(selectionLabel);

    const selectionBar = document.createElement('div');
    selectionBar.id = 'clear-bg-selection';
    const hint = inRussian
        ? 'Отметь фоны, которые хочешь добавить в папку.'
        : 'Select the backgrounds you want to add to a folder.';
    const instructions = document.createElement('span');
    instructions.textContent = hint;
    const addToFolder = backgrounds.querySelector('#bg_group_add_to_folder_button');
    addToFolder.classList.add('clear-panel-action', 'clear-panel-primary');
    addToFolder.querySelector('i').setAttribute('aria-hidden', 'true');
    if (inRussian) {
        const caption = addToFolder.querySelector('span');
        caption.setAttribute('data-i18n', '');
        caption.textContent = 'В папку';
        addToFolder.setAttribute('data-i18n', '');
        addToFolder.title = 'Добавить выбранные фоны в папку';
    }
    selectionBar.append(instructions, addToFolder);
    backgrounds.querySelector('.bg_tabs_list').after(selectionBar);

    selection.setAttribute('data-i18n', '');
    selection.setAttribute('aria-controls', selectionBar.id);
    const syncSelection = () => {
        const active = selection.classList.contains('active');
        selection.setAttribute('aria-expanded', String(active));
        selectionIcon.classList.toggle('fa-folder-tree', !active);
        selectionIcon.classList.toggle('fa-xmark', active);
        selectionLabel.textContent = active
            ? (inRussian ? 'Отмена' : 'Cancel')
            : (inRussian ? 'По папкам' : 'Organize');
        selection.title = active
            ? (inRussian ? 'Отменить выбор фонов' : 'Cancel background selection')
            : (inRussian ? 'Разложить фоны по папкам' : 'Organize backgrounds into folders');
        selectionBar.hidden = !active;
    };
    new MutationObserver(syncSelection).observe(selection, { attributes: true, attributeFilter: ['class'] });
    syncSelection();

    for (const [id, ru, en] of [
        ['bg-filter', 'Поиск фонов', 'Search backgrounds'],
        ['bg-sort', 'Сортировка фонов', 'Sort backgrounds'],
        ['bg_thumb_zoom_out', 'Уменьшить миниатюры', 'Make thumbnails smaller'],
        ['bg_thumb_zoom_in', 'Увеличить миниатюры', 'Make thumbnails larger'],
    ]) {
        const control = backgrounds.querySelector('#' + id);
        const label = inRussian ? ru : en;
        control.setAttribute('aria-label', label);
        if (control instanceof HTMLButtonElement) {
            control.setAttribute('data-i18n', '');
            control.title = label;
        }
    }

    if (inRussian) {
        for (const [selector, label] of [
            ['#auto_background > span', 'Автовыбор'],
            ['#bg_add_folder_button > span', 'Новая папка'],
            ['.bg_tab_button a[href="#bg_global_tab"]', 'Общие'],
            ['.bg_tab_button a[href="#bg_chat_tab"]', 'Для чата'],
            ['#bg-sort option[value="newest"]', 'Сначала новые'],
            ['#bg-sort option[value="oldest"]', 'Сначала старые'],
            ['#background_fitting option[value="classic"]', 'Классика'],
            ['#background_fitting option[value="cover"]', 'Заполнить'],
            ['#background_fitting option[value="contain"]', 'Вписать'],
            ['#background_fitting option[value="stretch"]', 'Растянуть'],
            ['#background_fitting option[value="center"]', 'По центру'],
        ]) {
            const caption = backgrounds.querySelector(selector);
            caption.setAttribute('data-i18n', '');
            caption.textContent = label;
        }
        const newFolder = backgrounds.querySelector('#bg_add_folder_button');
        newFolder.setAttribute('data-i18n', '');
        newFolder.title = 'Создать папку для фонов';
    }
    backgrounds.classList.add('clear-backgrounds');
}

const extensions = document.getElementById('rm_extensions_block');
const manage = extensions?.querySelector('#extensions_details');
const chatTools = document.getElementById('extensionsMenuButton');

if (chatTools) {
    const label = inRussian ? 'Быстрые действия' : 'Quick actions';
    chatTools.classList.replace('fa-magic-wand-sparkles', 'fa-puzzle-piece');
    chatTools.setAttribute('data-i18n', '');
    chatTools.setAttribute('aria-label', label);
    chatTools.setAttribute('role', 'button');
    chatTools.title = label;
}

if (manage) {
    const header = manage.parentElement;
    const install = header.querySelector('#third_party_extension_button');
    const notify = header.querySelector('label[for="extensions_notify_updates"]');
    const actions = document.createElement('div');
    actions.className = 'clear-extensions-actions';
    header.append(actions, notify);
    actions.append(manage, install);
    manage.classList.add('clear-panel-action');
    install.classList.add('clear-panel-action', 'clear-panel-primary');
    install.querySelector('i').classList.replace('fa-cloud-arrow-down', 'fa-download');
    header.classList.add('clear-extensions-header');
    extensions.classList.add('clear-extensions');
}
