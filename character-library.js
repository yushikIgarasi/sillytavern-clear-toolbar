import { inRussian } from './generation-help.js';
import { createListGridToggle, createListPager } from './list-controls.js';

const labels = inRussian
    ? { heading: 'Библиотека', all: 'Все', favorites: 'Избранное', folders: 'Папки',
        actions: 'Действия с персонажами', filters: 'Ярлыки и фильтры',
        search: 'Найти персонажа', sort: 'Сортировка',
        noFolders: 'Нет подходящих папок', manage: 'Настроить папки',
        add: 'Добавить', filter: 'Фильтры', bulk: 'Выбрать несколько',
        pages: 'Страницы библиотеки',
        create: 'Добавить персонажа', file: 'Импорт из файла', url: 'Импорт по ссылке', group: 'Новый групповой чат',
        onlyGroups: 'Только группы', withoutGroups: 'Без групп', tags: 'Ярлыки', manageTags: 'Настроить ярлыки', clear: 'Сбросить фильтры' }
    : { heading: 'Library', all: 'All', favorites: 'Favorites', folders: 'Folders',
        actions: 'Character actions', filters: 'Tags and filters',
        search: 'Find a character', sort: 'Sort by',
        noFolders: 'No matching folders', manage: 'Manage folders',
        add: 'Add', filter: 'Filters', bulk: 'Select multiple',
        pages: 'Library pages',
        create: 'Add character', file: 'Import from file', url: 'Import from link', group: 'New group chat',
        onlyGroups: 'Groups only', withoutGroups: 'Without groups', tags: 'Tags', manageTags: 'Manage tags', clear: 'Clear filters' };

function createAction(label, iconName, perform) {
    const button = document.createElement('button');
    button.type = 'button';
    const icon = document.createElement('i');
    icon.className = `fa-solid fa-fw ${iconName}`;
    icon.setAttribute('aria-hidden', 'true');
    const text = document.createElement('span');
    text.textContent = label;
    button.append(icon, text);
    button.addEventListener('click', perform);
    return button;
}

function actionGroup(className, label) {
    const group = document.createElement('div');
    group.className = className;
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', label);
    return group;
}

function disclosureButton(label, icon, section) {
    const button = createAction(label, icon, () => setOpen(section.hidden));
    const setOpen = (open) => {
        section.hidden = !open;
        button.setAttribute('aria-expanded', String(open));
    };
    button.setAttribute('aria-controls', section.id);
    setOpen(false);
    section.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;
        event.stopPropagation();
        setOpen(false);
        button.focus();
    });
    return { button, setOpen };
}

const panel = document.getElementById('rm_characters_block');
const header = panel?.querySelector('#charListFixedTop');
const actions = header?.querySelector('#rm_button_bar');
const searchForm = header?.querySelector('#form_character_search_form');
const search = searchForm?.querySelector('#character_search_bar');
const tagBar = header?.querySelector('.rm_tag_controls');
const tags = tagBar?.querySelector('.rm_tag_filter');
const sort = actions?.querySelector('#character_sort_order');
const gridToggle = panel?.querySelector('#charListGridToggle');
const results = panel?.querySelector('#rm_print_characters_block');
const pagination = panel?.querySelector('#rm_print_characters_pagination');

if (header && actions && search && tags && sort && gridToggle && results && pagination && !panel.classList.contains('clear-library')) {
    const title = document.createElement('h2');
    title.className = 'clear-library-title';
    title.textContent = labels.heading;
    const titleRow = document.createElement('div');
    titleRow.className = 'clear-library-heading';
    titleRow.append(title);

    const tabs = document.createElement('div');
    tabs.className = 'clear-library-modes';
    tabs.setAttribute('role', 'group');
    tabs.setAttribute('aria-label', labels.heading);

    const modes = { all: null, favorites: '.filterByFavorites', folders: '.filterByFolder' };
    const modeButtons = new Map();
    const drilldown = tagBar.querySelector('.rm_tag_bogus_drilldown');
    const currentFolder = () => drilldown?.querySelector('.tag');
    const activeMode = () => (tags.querySelector('.filterByFolder.selected') || currentFolder()) ? 'folders'
        : tags.querySelector('.filterByFavorites.selected') ? 'favorites' : 'all';
    const activeFilters = () => {
        const folderIds = new Set(Array.from(drilldown?.querySelectorAll('.tag') ?? [], (tag) => tag.id));
        return Array.from(tags.querySelectorAll('.tag.selected, .tag.excluded')).filter((tag) => {
            if (tag.classList.contains('actionable')) return tag.classList.contains('filterByGroups');
            return !folderIds.has(tag.id);
        });
    };
    const clearFilters = () => {
        for (const tag of activeFilters()) {
            if (tag.classList.contains('selected')) tag.click();
            if (tag.classList.contains('excluded')) tag.click();
        }
    };

    const emptyFolders = document.createElement('div');
    emptyFolders.className = 'clear-library-empty-folders';
    emptyFolders.hidden = true;
    const emptyText = document.createElement('p');
    emptyText.textContent = labels.noFolders;
    emptyText.setAttribute('role', 'status');
    const manageFolders = document.createElement('button');
    manageFolders.type = 'button';
    manageFolders.className = 'menu_button';
    manageFolders.textContent = labels.manage;
    manageFolders.addEventListener('click', () => tags.querySelector('.manageTags')?.click());
    emptyFolders.append(emptyText, manageFolders);
    results.before(emptyFolders);

    const syncState = () => {
        const selected = activeMode();
        for (const [mode, button] of modeButtons) {
            button.setAttribute('aria-pressed', String(mode === selected));
        }
        const showEmptyFolders = selected === 'folders' && !currentFolder() &&
            !results.querySelector('.bogus_folder_select:not(.bogus_folder_select_back)');
        emptyFolders.hidden = !showEmptyFolders;
        panel.classList.toggle('clear-library-no-folders', showEmptyFolders);
        const count = activeFilters().length;
        resetFilters.hidden = count === 0;
        filterSwitch.button.querySelector('span').textContent =
            count ? `${labels.filter} (${count})` : labels.filter;
        syncFilterActions();
    };

    for (const [mode, selector] of Object.entries(modes)) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = labels[mode];
        button.addEventListener('click', () => {
            const target = selector && tags.querySelector(selector);
            if (selector && !target) return;
            if (mode === 'favorites' && activeMode() === mode) return;
            if (tags.querySelector('.tag.selected, .tag.excluded')) {
                const query = search.value;
                tags.querySelector('.clearAllFilters')?.click();
                if (search.value !== query) {
                    search.value = query;
                    search.dispatchEvent(new Event('input', { bubbles: true }));
                }
            }
            if (selector) tags.querySelector(selector)?.click();
            syncState();
        });
        modeButtons.set(mode, button);
        tabs.append(button);
    }

    search.setAttribute('aria-label', labels.search);
    // Move the existing controls so the native filters, drag targets and events still work.
    header.prepend(titleRow, searchForm, tabs);

    const layout = document.createElement('div');
    layout.className = 'clear-library-layout';
    const sortLabel = document.createElement('label');
    sortLabel.htmlFor = sort.id;
    sortLabel.textContent = labels.sort;
    const gridButton = createListGridToggle(gridToggle, document.body, 'charListGrid');
    const filterPanel = document.createElement('div');
    filterPanel.id = 'clear-library-filter-panel';
    const filterSwitch = disclosureButton(labels.filter, 'fa-sliders', filterPanel);
    layout.append(sortLabel, sort, gridButton, filterSwitch.button);
    tabs.after(layout);

    const primaryActions = actionGroup('clear-library-actions clear-library-primary', labels.actions);
    primaryActions.id = 'clear-library-add-panel';
    const addSwitch = disclosureButton(labels.add, 'fa-plus', primaryActions);
    titleRow.append(addSwitch.button);
    for (const [id, key, icon] of [
        ['rm_button_create', 'create', 'fa-user-plus'],
        ['character_import_button', 'file', 'fa-file-import'],
        ['external_import_button', 'url', 'fa-cloud-arrow-down'],
        ['rm_button_group_chats', 'group', 'fa-users-gear'],
    ]) {
        const original = actions.querySelector(`#${id}`);
        if (!original) continue;
        primaryActions.append(createAction(labels[key], icon, () => {
            addSwitch.setOpen(false);
            original.click();
        }));
        original.classList.add('clear-library-native-action');
    }
    titleRow.after(primaryActions);

    const filters = actionGroup('clear-library-actions clear-library-filter-actions', labels.filters);
    const filterButtons = new Map();
    for (const [className, key, icon] of [
        ['filterByGroups', 'onlyGroups', 'fa-users'],
        ['showTagList', 'tags', 'fa-tags'],
        ['manageTags', 'manageTags', 'fa-gear'],
    ]) {
        const button = createAction(labels[key], icon, () => tags.querySelector(`.${className}`)?.click());
        filters.append(button);
        filterButtons.set(className, button);
    }
    const bulk = pagination.querySelector('#bulkEditButton');
    if (bulk) {
        filters.append(createAction(labels.bulk, 'fa-pen-to-square', () => {
            filterSwitch.setOpen(false);
            bulk.click();
        }));
    }

    const { pages, sizeRow } = createListPager(pagination, results, labels.pages);
    tags.before(filterPanel);
    filterPanel.append(filters, tags, sizeRow);
    const resetFilters = createAction(labels.clear, 'fa-filter-circle-xmark', clearFilters);
    resetFilters.classList.add('clear-library-reset');
    resetFilters.hidden = true;
    tagBar.after(resetFilters);

    results.after(pages, pagination);

    function syncFilterActions() {
        for (const [className, button] of filterButtons) {
            const original = tags.querySelector(`.${className}`);
            button.disabled = !original;
            if (className === 'filterByGroups' || className === 'showTagList') {
                const excluded = className === 'filterByGroups' && original?.classList.contains('excluded');
                button.setAttribute('aria-pressed', String(Boolean(excluded || original?.classList.contains('selected'))));
                if (className === 'filterByGroups') {
                    button.querySelector('span').textContent = excluded ? labels.withoutGroups : labels.onlyGroups;
                }
            }
        }
    }

    panel.classList.add('clear-library');
    syncState();
    const stateObserver = new MutationObserver(syncState);
    stateObserver.observe(tags, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    if (drilldown) stateObserver.observe(drilldown, { childList: true, subtree: true });
    stateObserver.observe(results, { childList: true });
}

