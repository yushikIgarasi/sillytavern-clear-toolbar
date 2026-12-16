import { createHelpButton, inRussian } from './generation-help.js';
import { createListPager } from './list-controls.js';

const list = document.getElementById('world_popup_entries_list');
const pagination = document.getElementById('world_info_pagination');
const ru = (a, b) => inRussian ? a : b;
const tips = {
    entryStateSelector: ['Активация', 'По ключам — запись ищет совпадения. Постоянно — ключи не требуются. Векторная — дополнительно доступен поиск по смыслу, если он настроен в расширении векторов. Выключатель справа отключает запись целиком.'],
    key: ['Ключевые слова', 'Достаточно совпадения с одним основным ключом. Например, «маяк» или «смотритель». Дополнительные условия можно задать в настройках записи.'],
    entryLogicType: ['Логика дополнительных ключей', 'AND ANY — нужен хотя бы один дополнительный ключ. AND ALL — нужны все. NOT ANY — не должно быть ни одного. NOT ALL — должен отсутствовать хотя бы один. Без дополнительных ключей это условие не применяется.'],
    keysecondary: ['Дополнительные ключи', 'Уточняют, когда подходит основной ключ. Например, основной ключ «порт», дополнительный «корабль» и AND ANY помогут отличить морской порт от компьютерного.'],
    position: ['Позиция', 'Куда вставить текст записи в запрос к модели. Например, до описания персонажа или после него. При вставке на заданной глубине можно выбрать роль сообщения.'],
    depth: ['Глубина', 'Для вставки в историю чата. Ноль помещает запись после последнего сообщения, единица — перед ним.'],
    order: ['Порядок', 'Помогает определить очерёдность записей. При одинаковой позиции записи с большим числом обычно идут раньше.'],
    probability: ['Шанс срабатывания', 'После проверки условий Таверна может случайно пропустить запись. 100 % убирает случайный пропуск, 50 % даёт примерно один шанс из двух.'],
    scanDepth: ['Глубина сканирования', 'Сколько последних сообщений проверять на совпадения. Оставь поле пустым, чтобы взять общее значение.'],
    caseSensitive: ['Регистр', 'При включении «Маяк» и «маяк» считаются разными ключами.'],
    matchWholeWords: ['Целые слова', 'Искать ключ отдельно. Например, «порт» не должен срабатывать в слове «спорт».'],
    useGroupScoring: ['Оценка группы', 'При конкуренции внутри группы преимущество получают записи с большим количеством совпавших ключей.'],
    automationId: ['Автоматизация', 'Идентификатор связывает запись с автоматическим действием, например с быстрым ответом. Оставь пустым, если ничего не настраивал.'],
    outletName: ['Именованная вставка', 'Имя области, в которую можно вывести текст записи через макрос {{outlet::имя}}. Используется для позиции Outlet.'],
    delayUntilRecursionLevel: ['Уровень рекурсии', 'Если запись отложена до рекурсии, это число задаёт очередь её проверки. Меньшие уровни проверяются раньше.'],
    excludeRecursion: ['Исключить из рекурсии', 'Другие записи не смогут вызвать эту запись своими ключевыми словами.'],
    preventRecursion: ['Остановить рекурсию', 'Текст этой записи не будет запускать другие записи.'],
    delay_until_recursion: ['Отложить до рекурсии', 'Пропустить первый поиск по чату и проверять запись только на последующих проходах.'],
    ignoreBudget: ['Игнорировать бюджет', 'Разрешить вставку сверх лимита лорбука. Общая вместимость контекста модели при этом не увеличивается.'],
    group: ['Группа', 'Из записей с одинаковым именем группы Таверна выбирает одну. Например, так можно чередовать варианты погоды.'],
    groupOverride: ['Приоритет в группе', 'Даёт этой записи преимущество перед обычной случайной выборкой в группе. Если таких записей несколько, учитывается порядок.'],
    groupWeight: ['Вес в группе', 'Влияет на случайный выбор из группы. При весах 2 и 1 первая запись выпадает примерно вдвое чаще.'],
    sticky: ['Закрепление', 'Сколько сообщений запись остаётся активной после срабатывания, даже если ключ больше не встречается.'],
    cooldown: ['Пауза', 'Сколько сообщений должно пройти до повторной активации. При закреплении отсчёт начинается после его окончания.'],
    delay: ['Задержка', 'Минимальное число сообщений в чате до первой возможной активации.'],
    characterFilter: ['Фильтр персонажей', 'Ограничивает запись выбранными героями или ярлыками. С флажком исключения она работает для остальных.'],
    triggers: ['Типы генерации', 'Выбери, при каких действиях запись может сработать, например при продолжении ответа. Пустой список не ограничивает тип генерации.'],
};

function element(tag, cls, text) {
    const node = document.createElement(tag);
    node.className = cls;
    if (text) node.textContent = text;
    return node;
}
function button(cls, label) {
    const node = element('button', cls);
    node.type = 'button';
    node.setAttribute('aria-label', label);
    return node;
}
function explain(node, key) {
    if (inRussian && node && tips[key]) node.append(createHelpButton(tips[key]));
}
function caption(text, key) {
    const label = element('div', 'ce-label', text);
    explain(label, key);
    return label;
}

function enhanceEntry(entry, book) {
    const find = selector => entry.querySelector(selector);
    const header = find('.inline-drawer-header');
    const toggle = header?.querySelector('.inline-drawer-toggle');
    const enabled = find('.killSwitch');
    const title = find('[name="comment"]');
    const mode = find('[name="entryStateSelector"]');
    const controls = find('.WIEnteryHeaderControls');
    const outlet = find('.inline-drawer-outlet');
    if (!toggle || !enabled || !title || !mode || !controls || !outlet || entry.classList.contains('ce-entry')) return;
    entry.classList.add('ce-entry');
    const open = button('ce-open', ru('Открыть запись', 'Open entry'));
    const name = element('strong', '');
    const meta = element('span', 'ce-meta');
    open.append(name, meta);
    open.onclick = () => toggle.click();
    const more = button('ce-more', ru('Действия с записью', 'Entry actions'));
    more.append(element('i', 'fa-solid fa-ellipsis'));
    const actions = element('div', 'ce-actions');
    const showMenu = value => {
        actions.hidden = !value;
        more.setAttribute('aria-expanded', String(value));
    };
    showMenu(false);
    more.onclick = () => showMenu(actions.hidden);
    actions.onclick = () => showMenu(false);
    entry.addEventListener('keydown', e => {
        if (e.key === 'Escape' && !actions.hidden) {
            e.stopPropagation();
            showMenu(false);
            more.focus();
        }
    });
    for (const [cls, label] of [
        ['move', ru('В другой лорбук', 'Move or copy')],
        ['duplicate', ru('Создать копию', 'Duplicate')],
        ['delete', ru('Удалить запись', 'Delete entry')],
    ]) {
        const original = find('.' + cls + '_entry_button');
        if (!original) continue;
        original.dataset.caption = label;
        original.setAttribute('aria-label', label);
        original.classList.add('cb-caption');
        actions.append(original);
    }
    const main = element('div', 'ce-main');
    const titleBox = element('div', '');
    titleBox.append(caption(ru('Название', 'Title')), title);
    const modeBox = element('div', '');
    modeBox.append(caption(ru('Активация', 'Activation'), 'entryStateSelector'), mode);
    main.append(titleBox, modeBox);
    for (const option of mode.options) {
        const label = { normal: ru('По ключам', 'Keywords'), constant: ru('Постоянно', 'Constant'), vectorized: ru('Векторная', 'Vectorized') }[option.value];
        if (label) option.textContent += ' ' + label;
    }
    const grip = header.querySelector('.drag-handle');
    header.replaceChildren(...(grip ? [grip] : []), toggle, open, enabled, more);
    header.classList.add('ce-heading');
    header.after(actions, main);
    // Tavern discards the detail editor on collapse. Keep permanent controls outside that outlet.
    const settings = element('details', 'ce-settings');
    const summary = element('summary', '');
    const stats = element('small', '');
    summary.append(element('i', 'fa-solid fa-sliders'), ru('Настройки записи', 'Entry settings'), stats);
    settings.append(summary, controls);
    outlet.after(settings);
    for (const key of ['position', 'depth', 'order', 'probability']) {
        const field = controls.querySelector('[name="' + key + '"]');
        const label = field.parentElement.querySelector('label');
        if (label) label.replaceWith(caption(inRussian ? tips[key][0] : key, key));
    }
    let keys = '';
    function sync() {
        const active = enabled.classList.contains('fa-toggle-on');
        const expanded = toggle.classList.contains('up');
        entry.classList.toggle('ce-expanded', expanded);
        const extra = entry.querySelector('.ce-extra');
        if (extra) {
            const host = expanded ? settings : outlet.querySelector('.world_entry_edit');
            if (host && extra.parentElement !== host) host.append(extra);
        }
        entry.dataset.mode = mode.value;
        name.textContent = title.value.trim() || ru('Без названия', 'Untitled');
        meta.textContent = (!active ? ru('Отключено · ', 'Disabled · ') : '') +
            (mode.value === 'constant' ? ru('Постоянно', 'Always') : mode.value === 'vectorized' ? ru('Векторная', 'Vectorized') :
                (keys || ru('Без ключей', 'No keys')));
        open.setAttribute('aria-label', name.textContent + ' — ' + meta.textContent);
        open.setAttribute('aria-expanded', String(expanded));
        enabled.setAttribute('aria-checked', String(active));
        stats.textContent = ru('Порядок ', 'Order ') + find('[name="order"]').value + ru(' · Шанс ', ' · Chance ') + find('[name="probability"]').value + '%';
    }
    enabled.setAttribute('role', 'switch');
    enabled.setAttribute('aria-label', ru('Включить запись', 'Enable entry'));
    enabled.tabIndex = 0;
    const observer = new MutationObserver(sync);
    for (const node of [enabled, toggle]) observer.observe(node, { attributes: true, attributeFilter: ['class'] });
    book.then(data => {
        keys = data?.entries?.[entry.getAttribute('uid')]?.key?.join(', ') || '';
        sync();
    });
    for (const node of [title, mode, controls]) node.addEventListener('input', sync);
    sync();
    new MutationObserver(() => {
        const edit = outlet.querySelector('.world_entry_edit');
        settings.querySelector('.ce-extra')?.remove();
        if (!edit) return;
        const extra = element('div', 'ce-extra');
        const top = edit.firstElementChild;
        const keys = edit.querySelector('.keyprimary');
        window.jQuery(keys).on('input change', '[name="key"]', updateKeys);
        const logic = edit.querySelector('[name="entryLogicType"]').parentElement;
        const secondary = edit.querySelector('.keysecondary');
        const content = edit.querySelector('[name="contentAndCharFilterBlock"]');
        const overrides = edit.querySelector('[name="perEntryOverridesBlock"]');
        const recursion = edit.querySelector('[name="excludeRecursion"]').closest('label').parentElement.parentElement;
        const conditions = element('div','ce-conditions');
        conditions.append(logic, secondary);
        const bottom = Array.from(edit.children).slice(1);
        extra.append(conditions, recursion, overrides, ...bottom);
        settings.append(extra);
        const keyLabel = keys.querySelector('small.textAlignCenter');
        if (keyLabel) keyLabel.replaceWith(caption(ru('Ключевые слова','Keywords'), 'key'));
        top.replaceChildren(keys, content);
        for (const key of Object.keys(tips)) {
            const field = extra.querySelector('[name="' + key + '"]');
            if (!field || !inRussian) continue;
            const parent = field.closest('.world_entry_form_control');
            const label = field.closest('label') || parent?.querySelector('small:not(.displayNone)') || field.closest('.range-block-range')?.previousElementSibling;
            if (!label) continue;
            const info = label.querySelector('.fa-circle-info');
            if (label.hasAttribute('data-i18n') && label.tagName === 'SMALL') {
                const row = element('div', 'ce-label');
                label.before(row);
                row.append(label, createHelpButton(tips[key]));
            } else if (info) info.replaceWith(createHelpButton(tips[key]));
            else explain(label, key);
        }
    }).observe(outlet, {childList:true});
    function updateKeys(event) {
        const field = event.target;
        keys = field.tagName === 'SELECT' ? Array.from(field.selectedOptions, item => item.text).join(', ') : field.value;
        sync();
    }
}

if (list && pagination) {
    const { pages, sizeRow } = createListPager(pagination, list, ru('Страницы лорбука','Lorebook pages'));
    const row = element('div','ce-pager');
    row.append(sizeRow, pages);
    pagination.after(row);
    const compactSize = () => {
        for (const option of sizeRow.querySelectorAll('option')) option.textContent = option.value;
    };
    new MutationObserver(compactSize).observe(sizeRow.querySelector('select'), { childList: true });
    compactSize();
    pages.addEventListener('click', () => row.scrollIntoView({ block: 'nearest' }));
    const sort = document.getElementById('world_apply_current_sorting');
    if (sort && inRussian) {
        const holder = element('div','ce-sort');
        sort.before(holder);
        const help = createHelpButton([
            'Перенумеровать записи',
            'Сортировка рядом с поиском сразу меняет вид списка. Числа в поле «Порядок» остаются прежними. Если хочешь просто видеть записи по алфавиту, больше ничего нажимать не нужно.',
            'Кнопка откроет окно настройки. Только после нажатия «Применить» Таверна сохранит новые значения «Порядок» для всех записей лорбука, включая другие страницы. Например, при сортировке по алфавиту первая запись получит 100, вторая — 99, третья — 98. Это может изменить очерёдность передачи текста модели.\n\nЧисла можно изменить снова, но смена сортировки не вернёт прежние значения. Если они важны, сначала сохрани копию через «Экспорт».',
        ]);
        sort.title = 'Открыть настройку поля «Порядок» для всех записей лорбука';
        sort.setAttribute('data-i18n', '');
        help.title = 'После подтверждения новые значения «Порядок» сохранятся во всём лорбуке. Смена сортировки их не отменит. Нажми «?», чтобы увидеть пример.';
        holder.append(sort, help);
    }
    function enhancePage() {
        const entries = list.querySelectorAll('.world_entry:not(.ce-entry)');
        const editor = document.getElementById('world_editor_select');
        if (!entries.length || !editor.value) return;
        const context = SillyTavern.getContext();
        const book = context.loadWorldInfo(context.getWorldInfoNames()[Number(editor.value)]).catch(() => null);
        entries.forEach(entry => enhanceEntry(entry, book));
    }
    new MutationObserver(enhancePage).observe(list, { childList: true });
    enhancePage();
}
