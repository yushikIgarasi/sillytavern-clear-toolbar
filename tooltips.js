const tooltip = document.createElement('div');
tooltip.className = 'clear-tooltip';
tooltip.hidden = true;
tooltip.setAttribute('popover', 'manual');
tooltip.setAttribute('aria-hidden', 'true');
document.body.append(tooltip);

const hintSelector = '[data-tooltip], [title]';
let active;
let timer;

function hide() {
    clearTimeout(timer);
    if (!active) return;
    if (active.title !== null && active.element.getAttribute('title') === '') {
        active.element.setAttribute('title', active.title);
    }
    tooltip.hidePopover?.();
    tooltip.hidden = true;
    active = undefined;
}

function place() {
    if (tooltip.hidden || !active) return;
    const anchor = active.element.getBoundingClientRect();
    if (!anchor.width || !anchor.height || anchor.bottom < 0 || anchor.top > innerHeight) {
        hide();
        return;
    }
    const bounds = tooltip.getBoundingClientRect();
    const pointer = active.pointer;
    const left = pointer ? pointer.x + 12 : anchor.left + (anchor.width - bounds.width) / 2;
    const below = pointer ? pointer.y + 18 : anchor.bottom + 8;
    const above = pointer ? pointer.y - bounds.height - 8 : anchor.top - bounds.height - 8;
    const top = below + bounds.height <= innerHeight - 8 ? below : above;
    tooltip.style.left = Math.max(8, Math.min(left, innerWidth - bounds.width - 8)) + 'px';
    tooltip.style.top = Math.max(8, Math.min(top, innerHeight - bounds.height - 8)) + 'px';
}

function schedule(target, delay, pointer) {
    const element = target instanceof Element && !target.closest('#top-settings-holder.clear-toolbar .clear-toolbar-control')
        ? target.closest(hintSelector) : null;
    if (element && element === active?.element) return;
    hide();
    if (!element || element.namespaceURI !== 'http://www.w3.org/1999/xhtml' || element instanceof HTMLIFrameElement) return;
    const title = element.getAttribute('title');
    const text = (element.getAttribute('data-tooltip') || title)?.trim();
    if (!text) return;
    active = { element, title, pointer };
    if (title !== null) element.setAttribute('title', '');
    timer = setTimeout(() => {
        if (!element.isConnected) return hide();
        tooltip.textContent = text;
        tooltip.hidden = false;
        tooltip.showPopover?.();
        place();
    }, delay);
}

document.addEventListener('pointerover', event => {
    if (event.pointerType !== 'touch') schedule(event.target, 350, { x: event.clientX, y: event.clientY });
});
document.addEventListener('pointermove', event => {
    if (active?.pointer && tooltip.hidden) {
        active.pointer = { x: event.clientX, y: event.clientY };
    }
});
document.addEventListener('pointerout', event => {
    if (active && event.target instanceof Node && active.element.contains(event.target) &&
        !active.element.contains(event.relatedTarget)) hide();
});
document.addEventListener('focusin', event => {
    if (event.target.matches?.(':focus-visible')) schedule(event.target, 100);
});
document.addEventListener('focusout', hide);
document.addEventListener('pointerdown', hide, true);
document.addEventListener('keydown', event => {
    if (event.key === 'Escape') hide();
});
window.addEventListener('blur', hide);
window.addEventListener('resize', hide);
document.addEventListener('scroll', hide, true);
