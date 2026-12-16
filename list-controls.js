import { inRussian } from './generation-help.js';

function iconButton(icon, label, click) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'clear-list-icon';
    button.setAttribute('aria-label', label);
    button.title = label;
    const glyph = document.createElement('i');
    glyph.className = `fa-solid fa-fw ${icon}`;
    glyph.setAttribute('aria-hidden', 'true');
    button.append(glyph);
    button.addEventListener('click', click);
    return button;
}

export function createListGridToggle(native, state, className) {
    const button = iconButton('fa-table-cells-large', inRussian ? 'Сетка' : 'Grid', () => native.click());
    const sync = () => button.setAttribute('aria-pressed', String(state.classList.contains(className)));
    new MutationObserver(sync).observe(state, { attributes: true, attributeFilter: ['class'] });
    sync();
    return button;
}

export function createListPager(pagination, results, label) {
    const pages = document.createElement('div');
    pages.className = 'clear-list-pages';
    pages.setAttribute('role', 'group');
    pages.setAttribute('aria-label', label);
    const changePage = (direction) => {
        $(pagination).pagination(direction);
        results.scrollTop = 0;
    };
    const back = iconButton('fa-chevron-left', inRussian ? 'Предыдущая страница' : 'Previous page', () => changePage('previous'));
    const next = iconButton('fa-chevron-right', inRussian ? 'Следующая страница' : 'Next page', () => changePage('next'));
    const count = document.createElement('span');
    count.setAttribute('aria-live', 'polite');
    pages.append(back, count, next);

    const sizeRow = document.createElement('label');
    sizeRow.className = 'clear-list-page-size';
    const pageSize = document.createElement('select');
    pageSize.className = 'text_pole';
    sizeRow.append(inRussian ? 'На странице' : 'Per page', pageSize);
    const nativeSize = () => pagination.querySelector('.paginationjs-size-changer select');
    pageSize.addEventListener('change', () => {
        const original = nativeSize();
        if (!original) return;
        original.value = pageSize.value;
        original.dispatchEvent(new Event('change', { bubbles: true }));
    });

    let sizeSource;
    function sync() {
        const original = nativeSize();
        sizeRow.hidden = !original;
        if (original) {
            if (original !== sizeSource) {
                pageSize.replaceChildren(...Array.from(original.options, option => option.cloneNode(true)));
            }
            pageSize.value = original.value;
        }
        sizeSource = original;
        const native = $(pagination);
        const ready = native.data('pagination')?.initialized;
        const total = ready ? native.pagination('getTotalPage') : 0;
        const current = ready ? native.pagination('getSelectedPageNum') : 0;
        pages.hidden = !(total > 1);
        back.disabled = current <= 1;
        next.disabled = current >= total;
        count.textContent = `${current} ${inRussian ? 'из' : 'of'} ${total}`;
    }
    new MutationObserver(sync).observe(pagination, { childList: true, subtree: true });
    sync();
    return { pages, sizeRow };
}

