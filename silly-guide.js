import { recoveryCoach } from './silly-recovery.js';
import { diagnose } from './silly-diagnosis.js';
import { inRussian } from './generation-help.js';
import { russianGuide } from './silly-dialogue.js';

// Keep the original short English onboarding for other interface languages.
const englishGuide = {
    invite: { title: 'Silly', face: 'welcome', text: 'Hi. Let me put my mug down. Want help connecting a model?', choices: [['Yes, show me', 'start'], ['No, thanks', 'decline']] },
    decline: { title: 'Silly', face: 'welcome', text: 'Find me in User Settings → Start the Silly guide.', choices: [['Open settings', 'where'], ['Done', '@done']] },
    where: { title: 'User Settings', panel: 'user-settings-block', target: '#clear-silly-guide-launch', text: 'Use this button to start the guide again.', choices: [['Done', '@done']] },
    start: { title: 'Choose a service', panel: 'rm_api_block', target: '#main_api', text: 'Choose the API in your guide. For Chat Completion or Text Completion, select the service in the second list.', choices: [['Next', 'details']] },
    details: { title: 'Key or address', panel: 'rm_api_block', target: '#horde_api_key, input[id^="api_key_"], input[data-server-history], #custom_api_url_text, #azure_base_url', text: 'Enter the API key from your provider or the API URL of your model server. Never share your key in chat.', choices: [['Next', 'connect']] },
    connect: { title: 'Check the connection', panel: 'rm_api_block', target: '.api_button, #horde_api_key_button', text: 'Press Connect and check the status. For AI Horde, use the plug beside the key and select available models.', choices: [['Done', '@done']] },
};
const pages = inRussian ? russianGuide : englishGuide;
const tr = (ru, en) => inRussian ? ru : en;
const preference = 'clear-toolbar.silly-guide-answered';
const progress = 'clear-toolbar.silly-guide-progress';
const home = inRussian ? 'topics' : 'start';
const welcomeSteps = ['invite'];
const completed = 'clear-toolbar.silly-guide-finished';
const isWelcome = id => welcomeSteps.includes(id);
const valid = id => typeof id === 'string' && Object.hasOwn(pages, id);
const connection = document.getElementById('rm_api_block');
const settings = document.getElementById('user-settings-block');
const chat = document.getElementById('chat');
const main = document.getElementById('main_api');
const sheld = document.getElementById('sheld');
const bar = document.getElementById('top-settings-holder');

function el(tag, cls, text) {
    const node = document.createElement(tag);
    node.className = cls;
    if (text) node.textContent = text;
    return node;
}

function icon(name) {
    const node = el('i', 'fa-solid fa-' + name);
    node.setAttribute('aria-hidden', 'true');
    return node;
}

function button(label, action, cls, glyph, compact = false) {
    const node = el('button', cls);
    node.type = 'button';
    if (glyph) node.append(icon(glyph));
    if (compact) {
        node.title = label;
        node.setAttribute('aria-label', label);
    } else node.append(el('span', '', label));
    node.addEventListener('click', action);
    return node;
}

function initGuide() {
    const { accountStorage, eventSource, eventTypes, t } = SillyTavern.getContext();
    const invalid = [t`Invalid endpoint URL. Requests may fail.`, t`Invalid Azure endpoint URL. Requests may fail.`];
    const unchecked = [t`Status check bypassed`, t`Key saved; press "Test Message" to verify.`];
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const card = el('section', 'sg');
    card.id = 'clear-silly-guide';
    card.setAttribute('aria-labelledby', 'clear-silly-guide-title');
    const head = el('div', 'sg-head');
    const title = el('h3', 'sg-title');
    title.id = 'clear-silly-guide-title';
    title.tabIndex = -1;
    const portrait = el('div', 'clear-silly-portrait');
    // Animation keyframes resolve relative URLs from the document, not the extension stylesheet.
    for (const [state, sheet] of [['resting', 'expressions'], ['speaking', 'speaking']]) {
        const url = new URL('./icons/silly-' + sheet + '.png', import.meta.url);
        portrait.style.setProperty('--clear-silly-' + state, 'url("' + url.href + '")');
    }
    const art = el('div', 'sg-art');
    art.setAttribute('aria-hidden', 'true');
    art.append(portrait);
    const line = el('p', 'sg-line');
    line.setAttribute('aria-live', 'polite');
    const choices = el('div', 'sg-options');
    const copy = el('div', 'sg-copy');
    const intro = el('div', 'sg-intro');
    const name = el('span', 'sg-name', tr('Силли', 'Silly'));
    const external = el('a', 'sg-link');
    external.target = '_blank';
    external.rel = 'noopener noreferrer';
    const back = button(tr('Назад', 'Back'), goBack, 'sg-tool', 'arrow-left', true);
    const menu = button(tr('Все темы', 'All topics'), () => go(home), 'sg-tool', 'list-ul', true);
    const fold = button(tr('Свернуть', 'Minimize'), minimize, 'sg-tool', 'minus', true);
    const close = button(tr('Закрыть', 'Close'), dismiss, 'sg-tool', 'xmark', true);
    const inlineClose = button(tr('Закрыть', 'Close'), dismiss, 'sg-tool sg-inline-close', 'xmark', true);
    head.append(back, title, menu, fold, close);
    copy.append(name, line, external);
    intro.append(art, copy);
    const body = el('div', 'sg-body');
    body.append(intro, choices);
    card.append(head, inlineClose, body);
    const chip = button(tr('Силли', 'Silly'), restore, 'sg-chip', 'paw');
    chip.id = 'clear-silly-resume';
    chip.append(icon('chevron-up'));
    chip.title = tr('Продолжить с Силли', 'Continue with Silly');
    const launcher = button(tr('Запустить помощника Силли', 'Start the Silly guide'), start, 'sg-launch', 'paw');
    launcher.id = 'clear-silly-guide-launch';
    launcher.append(icon('chevron-right'));
    const settingsRow = settings.querySelector('#UI-language-block')?.parentElement;
    if (settingsRow) settingsRow.after(launcher);
    else (settings.firstElementChild ?? settings).prepend(launcher);
    // A press outside a native drawer normally closes it. Keep guide navigation independent.
    for (const node of [card, chip]) {
        for (const type of ['mousedown', 'touchstart']) node.addEventListener(type, event => event.stopPropagation());
        node.addEventListener('keydown', event => {
            if (event.key === 'Escape') {
                event.stopPropagation();
                if (!card.classList.contains('sg-inline') && node === card) minimize();
            }
        });
    }

    let current = null;
    let trail = [];
    let offsets = [];
    let minimized = false;
    let marked;
    let speech;
    let pendingSpeech = false;
    let lastMessage = '';
    let timer;
    let frame;
    let present;
    let resume;
    const storage = () => {
        try {
            const data = JSON.parse(accountStorage.getItem(progress));
            if (valid(data?.id) && !isWelcome(data.id) && Array.isArray(data.trail)) {
                return { id: data.id, trail: data.trail.filter(id => valid(id)).slice(-256) };
            }
        } catch { /* An old bookmark is optional. */ }
        return null;
    };
    let errorVisit = false;
    function save() {
        if (errorVisit) return;
        if (!current || isWelcome(current) || current === 'topics' || current === 'where' || current === 'decline') return;
        accountStorage.setItem(progress, JSON.stringify({ id: current, trail }));
    }
    function status() {
        const value = SillyTavern.getContext().onlineStatus;
        if (invalid.includes(value)) return 'invalid';
        if (unchecked.includes(value)) return 'unchecked';
        return value && value !== 'no_connection' ? 'online' : 'offline';
    }
    function speak() {
        if (!card.isConnected || reduced.matches || minimized ||
            (present?.panel === 'rm_api_block' && connection.querySelector('.api_button.disabled'))) {
            speech?.cancel();
            if (reduced.matches) pendingSpeech = false;
            return;
        }
        if (!pendingSpeech) return;
        pendingSpeech = false;
        speech?.cancel();
        speech = portrait.animate([
            { backgroundImage: 'var(--clear-silly-speaking)', easing: 'step-end' },
            { backgroundImage: 'var(--clear-silly-resting)', offset: 0.55 },
            { backgroundImage: 'var(--clear-silly-resting)' },
        ], { duration: 410, iterations: Math.min(7, Math.max(3, Math.ceil(line.textContent.length / 28))) });
    }

    // Never send the user back through a different help topic.
    function recent(...ids) {
        for (let i = trail.length - 1; i >= 0; i--) {
            if (ids.includes(trail[i])) return trail[i];
            if (['topics', 'start', 'invite'].includes(trail[i])) break;
        }
        return null;
    }

    function returningToPreset() {
        return ['presetType', 'identifyPreset'].includes(recent(
            'presetType', 'identifyPreset', 'afterImport', 'beforeSend', 'setupDone', 'people', 'send'));
    }

    function retryTarget() {
        let parent;
        for (let i = trail.length - 1; i >= 0; i--) {
            const id = trail[i];
            if (['topics', 'start', 'invite'].includes(id)) break;
            if (id === current || id === 'support') continue;
            parent ??= id;
            if (!pages[id].recovery) return id;
        }
        return parent || home;
    }

    const form = document.getElementById('form_create');
    const editor = document.getElementById('rm_ch_create_block');
    const heroName = document.getElementById('character_name_pole');
    const horde = document.getElementById('horde_model');
    const editingSteps = new Set(['heroName', 'nameHelp', 'noName', 'describe', 'buildHero', 'macrosHero', 'voiceIntro',
        'findDescription', 'greeting', 'findGreeting', 'saveHero', 'saveHelp', 'hasDraft']);
    const creationSteps = new Set([...editingSteps, 'create', 'findAdd', 'openDraft']);
    const draftOpen = () => form?.getAttribute('actiontype') === 'createcharacter' &&
        editor && getComputedStyle(editor).display !== 'none' && !editor.hidden;
    const hasChat = () => {
        const { characterId, groupId } = SillyTavern.getContext();
        return (characterId != null && characterId !== '') || Boolean(groupId);
    };
    const countHeroes = () => SillyTavern.getContext().characters?.length ?? 0;
    let countAtSubmit;
    form?.addEventListener('submit', () => {
        if (inRussian && current && draftOpen()) countAtSubmit = countHeroes();
    }, true);
    const saved = () => countAtSubmit != null && countHeroes() > countAtSubmit && !draftOpen();

    function creationPage(id) {
        if (draftOpen()) {
            if (['create', 'openDraft', 'findAdd'].includes(id)) return pages.heroName;
            if (['pick', 'people', 'savedHero', 'findHero', 'chooseHero', 'noCards', 'import', 'cardFile', 'cardURL', 'voice', 'voiceSample', 'shortVoice'].includes(id)) return pages.hasDraft;
            if (editingSteps.has(id) && !['heroName', 'nameHelp', 'noName'].includes(id) &&
                !heroName?.value.trim()) return pages.noName;
        } else if (creationSteps.has(id)) {
            if (saved() && id !== 'findAdd') return pages.savedHero;
            if (editingSteps.has(id)) return pages.openDraft;
        }
        return null;
    }

    function nextConversation() {
        if (draftOpen()) return 'hasDraft';
        if (!hasChat()) return 'chooseHero';
        if (status() === 'invalid') return 'invalid';
        if (status() === 'offline') return 'beforeSend';
        if (main.value === 'koboldhorde' && horde && !horde.selectedOptions.length) return 'hordeChoose';
        return 'send';
    }

    function resolveRoute(page) {
        const { type, source } = page.route;
        const secondary = document.getElementById(type === 'openai' ? 'chat_completion_source' : 'textgen_type');
        const label = main.querySelector('option[value="' + type + '"]')?.textContent.trim() || type;
        const provider = secondary?.querySelector('option[value="' + source + '"]')?.textContent.trim() || source;
        const wrongType = main.value !== type;
        const wrongSource = source && source !== '*' && secondary?.value !== source;
        const target = wrongType || !source || !secondary ? '#main_api' : '#' + secondary.id;
        if (wrongType || wrongSource) {
            const action = wrongType ? 'В списке API выбери «' + label + '».' :
                'В списке под API выбери «' + provider + '».';
            return { ...page, target, wait: true, hint: action };
        }
        return { ...page, target: page.readyTarget || target };
    }

    function routeOrigin() {
        for (let i = trail.length - 1; i >= 0; i--) {
            const id = trail[i];
            if (pages[id].route) return id;
            if (['ready', 'topics', 'trouble', 'file', 'localStart', 'start', 'service'].includes(id)) break;
        }
        return null;
    }

    const coach = inRussian ? recoveryCoach({
        pages, main, connection, status, eventSource, eventTypes,
        successText: t`API connection successful!`,
        active: () => Boolean(current && !minimized && pages[current]?.recovery),
        refresh: () => {
            const old = present;
            const focused = [...choices.children].indexOf(document.activeElement);
            render(false);
            if (focused >= 0 && old?.text === present?.text) choices.children[focused]?.focus({ preventScroll:true });
            if (old?.target !== present?.target || old?.panel !== present?.panel) {
                if (old?.panel !== present?.panel && present?.panel) reveal();
                point(true);
                refreshPoint(true);
            }
        },
    }) : null;

    function resolve() {
        const step = resolveStep();
        const page = coach ? coach.live(current, step) : step;
        if (!inRussian) return page;
        if (page.choices.some(([, to]) => to === '@retry')) {
            const origin = retryTarget();
            return { ...page, choices: page.choices.flatMap(([label, to, ...rest]) => {
                if (to !== '@retry') return [[label, to, ...rest]];
                if (origin === home && page.choices.some(([, dest]) => dest === '@done')) return [];
                return [['Вернуться · ' + pages[origin].title, to]];
            }) };
        }
        return page;
    }

    function resolveStep() {
        const page = pages[current];
        if (inRussian) {
            const cardStep = creationPage(current);
            if (cardStep) return cardStep;
            if (current === 'routeHelp') {
                const origin = routeOrigin();
                if (origin) {
                    const step = resolveRoute(pages[origin]);
                    return { ...page, target: step.target, text: step.hint
                        ? step.hint + ' Сначала найди подсвеченный список. Если нужного пункта нет, проверь, совпадает ли тип API с инструкцией.'
                        : 'Сейчас нужный тип подключения уже выбран. Вернись на предыдущий шаг, чтобы продолжить.' };
                }
            }
            if (current === 'online' &&
                returningToPreset()) return pages.setupDone;
            if (['send','example'].includes(current) && !hasChat()) return draftOpen() ? pages.hasDraft : pages.chooseHero;
        }
        // A side trip to a help topic must not turn into a course by itself.
        const learning = inRussian && trail.lastIndexOf('end') > Math.max(
            trail.lastIndexOf('topics'), trail.lastIndexOf('finish'), trail.lastIndexOf('start'));
        if (learning) {
            const next = {
                scope: ['Как сохранить детали истории?', 'memory'],
                lore: ['Дальше · Как найти этот чат?', 'history'],
                getLore: ['Идём дальше без книги', 'history'],
                loreChat: ['Как потом найти чат?', 'history'],
                loreHero: ['Как потом найти чат?', 'history'],
                loreAll: ['Как потом найти чат?', 'history'],
                history: ['Завершить обучение', 'finish'],
                extensions: ['Завершить обучение', 'finish'],
                installExtra: ['Завершить обучение', 'finish'],
                sprites: ['Завершить обучение', 'finish'],
                spriteCheck: ['Завершить обучение', 'finish'],
                themesGuide: ['Завершить обучение', 'finish'],
                importTheme: ['Завершить обучение', 'finish'],
                background: ['Завершить обучение', 'finish'],
            }[current];
            if (next) {
                const rest = page.choices.filter(([, id]) => id !== next[1]);
                if (current === 'history') rest.unshift(['Темы и расширения', 'extras']);
                if (['lore', 'getLore', 'extensions', 'installExtra', 'sprites', 'spriteCheck', 'themesGuide', 'importTheme', 'background'].includes(current)) rest.push(next);
                else rest.unshift(next);
                return { ...page, choices: rest };
            }
            if (current === 'memory') return { ...page, choices: [
                ['Как устроен лорбук?', 'lore'], ['Сделать пересказ', 'summaryHelp'], ['Пропустить · Где найти чат?', 'history'],
            ] };
        }
        if (page.route) return resolveRoute(page);
        if (inRussian && current === 'test' && main.value !== 'openai') {
            return { ...page, target: null, text: 'В этом режиме проверим связь прямо в чате. Отправь герою короткое сообщение. Если модель платная, сервис может списать деньги за ответ.',
                choices: [['Перейти к разговору', '@chat'], ['Сначала выбрать пресет', 'preset'], ['Нет соединения', 'offline']] };
        }
        // Recheck the provider before pointing at a credential field, including after resume.
        if (inRussian && page.panel === 'rm_api_block' &&
            !['test400','verifyFix','fixKey','fixAddress','fixModel','switch429','limitWhere','findProvider','profile','presetType','identifyPreset','connect','check','test','invalid','empty','hiddenKey','routeHelp','routeReset'].includes(current)) {
            const origin = page.requiresRoute || routeOrigin();
            if (origin) {
                const step = resolveRoute(pages[origin]);
                if (step.wait) return { ...pages.routeReset, target: step.target,
                    text: step.hint + ' После выбора вернёмся к текущему шагу. Если ты меняешь сервис, начни новое подключение.' };
            }
        }
        if (inRussian && current === 'routerModel') {
            const budget = recent('routerFree', 'routerPaid', 'ready', 'free', 'service');
            if (budget === 'routerFree') return { ...page, text: 'Нажми «Подключиться». В списке моделей выбери вариант с окончанием :free и нулевой ценой за вход и выход. Если бесплатных вариантов нет, не отправляй тест. Давай выберем другой способ.',
                choices: [...page.choices, ['Другие бесплатные варианты', 'zero']] };
            if (budget === 'routerPaid') return { ...page, text: 'Нажми «Подключиться». Выбери в списке ту модель, для которой проверил цены. Убедись, что на балансе хватает средств. Даже короткий тест может стоить денег.',
                choices: [...page.choices, ['Посмотреть цены', 'routerPaid']] };
        }
        if (inRussian && current === 'beforeSend' && status() === 'online') {
            return { ...page, text: 'Таверна видит соединение. Можно проверить его или сразу написать герою.',
                choices: [['Написать герою','send'], ['Проверить связь','check'], ['Сменить подключение','ready']] };
        }
        if (inRussian && current === 'online' && hasChat()) {
            return { ...page, choices: [['Вернуться к открытому чату','send'], ...page.choices] };
        }
        if (current === 'topics') {
            resume = storage();
            const options = [...page.choices];
            if (accountStorage.getItem(completed)) options.splice(-1, 0, ['История Силли про сундук', 'chest']);
            if (resume) options.unshift(['Продолжить · ' + pages[resume.id].title, '@resume', 'play']);
            return { ...page, choices: options };
        }
        if (!inRussian && current === 'details') {
            if (main.value === 'koboldhorde') return { ...page, text: 'Enter your AI Horde key here. For anonymous access use 0000000000. Avoid personal data on Horde.' };
            if (main.value === 'novel') return { ...page, text: 'Paste the persistent API token from NovelAI and choose a model.' };
            if (main.value === 'kobold') return { ...page, text: 'Paste the API URL from your running KoboldAI server.' };
        }
        if (current === 'check' || current === 'connect') {
            const state = status();
            if (inRussian) {
                if (state === 'invalid') return pages.invalid;
                if (state === 'unchecked') return pages.test;
                if (state === 'online') {
                    if (main.value === 'koboldhorde' && !horde?.selectedOptions.length) return pages.hordeChoose;
                    if (returningToPreset()) return pages.setupDone;
                    return hasChat() ? { ...pages.online, choices: [['Вернуться к открытому чату','send'], ...pages.online.choices] } : pages.online;
                }
                if (main.value === 'koboldhorde') return { ...page, text: 'Таверна пока не показывает соединение с AI Horde. Проверь ключ и статус под списком моделей.',
                    choices: [['Настроить AI Horde', 'horde'], ['Выбрать другой способ', 'ready'], ['Разобраться с ошибкой', 'offline']] };
            } else {
                if (state === 'invalid') return { ...page, text: 'Check the API URL against the address in your provider’s guide.' };
                if (state === 'unchecked') return { ...page, text: 'The connection is unverified. Test Message can send a billable request.' };
                if (state === 'online') return { ...page, face: 'happy', text: 'Connected! Choose a character to start a chat.' };
            }
        }
        return page;
    }
    function unmark() {
        marked?.classList.remove('clear-silly-target');
        marked = null;
    }
    function field(panel, selector) {
        if (!selector) return null;
        for (let control of panel.querySelectorAll(selector)) {
            if (control.classList.contains('select2-hidden-accessible')) control = control.nextElementSibling;
            if (control?.matches('i') && control.closest('button')) control = control.closest('button');
            if (control?.getClientRects().length && control.offsetHeight > 0) return control;
        }
        return null;
    }
    function point(scroll) {
        unmark();
        if (!current || minimized || !present?.target) return;
        const panel = present.panel === 'chat' ? sheld : document.getElementById(present.panel);
        if (!panel || (panel !== sheld && !panel.classList.contains('openDrawer'))) return;
        let control = field(panel, present.target);
        if (!control && panel.id === 'right-nav-panel' && present.target.startsWith('#clear-library-add-panel')) control = field(panel, '[aria-controls="clear-library-add-panel"]');
        if (!control && panel.id === 'PersonaManagement') control = field(panel, '.clear-persona-active-row button');
        if (!control && panel === connection && present.route) control = field(panel, '#main_api');
        if (!control) return;
        marked = control;
        control.classList.add('clear-silly-target');
        if (scroll && panel !== sheld) {
            const box = control.getBoundingClientRect();
            const bounds = panel.getBoundingClientRect();
            if (box.top < bounds.top + 5 || box.bottom > bounds.bottom - 5) {
                control.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' });
            }
        }
    }

    function reveal() {
        if (!present.panel) return;
        if (present.panel === 'chat') {
            for (const panel of bar.querySelectorAll('.drawer-content.openDrawer:not(.pinnedOpen)')) {
                panel.parentElement.querySelector(':scope > .drawer-toggle > .drawer-icon')?.click();
            }
            return;
        }
        const panel = document.getElementById(present.panel);
        if (!panel) return;
        if (!panel.classList.contains('openDrawer')) {
            panel.parentElement.querySelector(':scope > .drawer-toggle > .drawer-icon')?.click();
        }
        if (['identity', 'scope'].includes(current) && panel.dataset.personaView === 'list') {
            panel.querySelector('.clear-persona-active-row button')?.click();
        }
        if (current === 'pick') {
            panel.querySelector('[aria-controls="clear-library-add-panel"][aria-expanded="true"]')?.click();
        }
        if (present.target?.startsWith('#clear-library-add-panel')) {
            panel.querySelector('[aria-controls="clear-library-add-panel"][aria-expanded="false"]')?.click();
        }
    }

    // Prefer a free side margin. When space is tight reserve room beneath the open drawer.
    function releaseSpace() {
        document.body.style.removeProperty('--sg-reserve');
        document.body.style.removeProperty('--sg-composer-reserve');
        document.body.removeAttribute('data-sg-dock');
    }
    function position() {
        const node = minimized ? chip : card;
        if (!current || !node.isConnected || card.classList.contains('sg-inline')) return;
        // Tavern briefly closes both drawers when switching tabs.
        const bounds = [sheld, bar].map(item => item.getBoundingClientRect());
        const right = innerWidth - Math.max(...bounds.map(rect => rect.right));
        const left = Math.min(...bounds.map(rect => rect.left));
        const gap = Math.max(right, left);
        const side = gap >= (minimized ? 168 : 310);
        const dock = side ? (right >= left ? 'right' : 'left') : 'bottom';
        if (node.dataset.dock !== dock) node.dataset.dock = dock;
        node.style.setProperty('--sg-width', (side ? Math.min(gap - 24, 372) : Math.min(innerWidth - 16, 560)) + 'px');
        // A hidden send_form reports top = 0. Use the visible composer instead.
        const composer = !side && ['form_sheld', 'send_form', 'send_textarea', 'send_but', 'options_button']
            .map(id => document.getElementById(id)?.getBoundingClientRect())
            .find(rect => rect?.height && rect.top > 0);
        const bottom = composer ? Math.min(Math.max(0, innerHeight - composer.top), innerHeight * 0.4) : 0;
        const reserve = !side && !bottom ? 'max(48px, calc(var(--bottomFormBlockSize, 44px) + 4px))' : bottom + 'px';
        node.style.setProperty('--sg-bottom', reserve);
        if (side) return releaseSpace();
        document.body.dataset.sgDock = 'bottom';
        document.body.style.setProperty('--sg-composer-reserve', reserve);
        document.body.style.setProperty('--sg-reserve', Math.ceil(node.getBoundingClientRect().height + 16) + 'px');
    }
    function schedule() {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(position);
    }
    function resizeView() {
        schedule();
        point(false);
    }
    function refreshPoint(scroll) {
        clearTimeout(timer);
        if (scroll) timer = setTimeout(() => point(true), 350);
    }
    bar.addEventListener('click', event => {
        if (event.isTrusted && event.target.closest('.drawer-toggle')) clearTimeout(timer);
    }, true);
    const resize = new ResizeObserver(schedule);
    const drawers = new MutationObserver(() => point(false));
    function observe() {
        for (const item of [card, chip, sheld, document.getElementById('send_form')]) if (item) resize.observe(item);
        for (const item of bar.querySelectorAll('.drawer-content')) drawers.observe(item, { attributes: true, attributeFilter: ['class'] });
        window.addEventListener('resize', resizeView);
    }
    function stopObserving() {
        resize.disconnect();
        drawers.disconnect();
        clearTimeout(timer);
        cancelAnimationFrame(frame);
        window.removeEventListener('resize', resizeView);
        releaseSpace();
        unmark();
    }
    function render(navigate = true) {
        if (!current || minimized) return;
        const inline = isWelcome(current) && card.parentElement !== document.body;
        present = resolve();
        const face = present.face || (present.route ? 'checking' : 'thinking');
        const newLine = lastMessage !== present.text;
        lastMessage = present.text;
        card.classList.toggle('sg-inline', inline);
        card.classList.toggle('sg-menu', !present.panel);
        title.textContent = present.title;
        back.hidden = inline || !trail.length;
        fold.hidden = inline;
        menu.hidden = inline || current === home;
        close.hidden = inline;
        inlineClose.hidden = !inline;
        name.textContent = inline ? present.title : tr('Силли', 'Silly');
        line.textContent = present.text;
        portrait.dataset.expression = face;
        external.hidden = !present.link;
        if (present.link) {
            external.href = present.link[1];
            external.replaceChildren(present.link[0], icon('arrow-up-right-from-square'));
        }
        const grid = present.choices.length >= 4 && !inline;
        choices.classList.toggle('sg-grid', grid);
        choices.replaceChildren(...present.choices.map(([label, id, glyph], index) => {
            const primary = (!grid && index === 0) || id === '@resume';
            const btn = button(label, () => go(id), 'sg-option', glyph);
            if (id === 'chest' && current === 'finish') btn.classList.add('sg-wide', 'sg-primary');
            if (primary) btn.classList.add('sg-primary');
            if (current === id) {
            point(true);
            return;
        }
        if (id === 'decline') btn.classList.add('sg-quiet');
            if (id === '@resume') btn.classList.add('sg-wide');
            if (present.wait && index === 0) {
                btn.disabled = true;
                btn.title = present.hint || 'Сначала выбери указанный пункт';
            }
            return btn;
        }));
        if (!inline) {
            if (card.parentElement !== document.body) document.body.append(card);
            if (navigate) reveal();
            position();
            point(navigate);
            refreshPoint(navigate);
            if (navigate) {
                body.scrollTop = 0;
                title.focus({ preventScroll: true });
            }
        }
        if (newLine) {
            pendingSpeech = true;
            speak();
        }
    }

    function dismiss() {
        coach?.reset();
        const returnFocus = card.contains(document.activeElement) || chip.contains(document.activeElement);
        const focus = marked;
        saveAnswer();
        current = null;
        trail = [];
        offsets = [];
        lastMessage = '';
        pendingSpeech = false;
        speech?.cancel();
        stopObserving();
        card.remove();
        chip.remove();
        minimized = false;
        if (returnFocus) (focus || bar.querySelector('.openIcon') || bar.querySelector('.drawer-icon'))?.focus({ preventScroll: true });
    }
    function saveAnswer() {
        if (!accountStorage.getItem(preference)) accountStorage.setItem(preference, 'yes');
    }
    function minimize() {
        minimized = true;
        speech?.cancel();
        unmark();
        card.replaceWith(chip);
        position();
        chip.focus({ preventScroll: true });
    }
    function restore() {
        minimized = false;
        chip.replaceWith(card);
        render();
    }
    function goBack() {
        if (!trail.length) return;
        current = trail.pop();
        const offset = offsets.pop() || 0;
        save();
        render();
        body.scrollTop = offset;
    }
    function go(id, fromError = false) {
        if (id === '@close') return dismiss();
        if (id === '@done') {
            if (!errorVisit) accountStorage.removeItem(progress);
            id = home;
        }
        if (id === 'tested' && returningToPreset()) id = 'setupDone';
        if (id === '@chat') {
            if (main.value === 'koboldhorde' && ['hordeModels','one','hordeChoose'].includes(current)
                && !horde?.selectedOptions.length) {
                id = current === 'hordeChoose' ? 'emptyHorde' : 'hordeChoose';
            } else if (status() === 'offline' && !['test', 'tested'].includes(current)) {
                id = ['hordeModels','one','hordeChoose'].includes(current) ? 'hordeOffline' : 'ready';
            } else if (['hordeModels','one','hordeChoose','test','tested'].includes(current) && returningToPreset()) {
                id = 'setupDone';
            } else id = hasChat() ? 'send' : 'people';
        }
        if (current === home && !fromError) errorVisit = false;
        if (id === '@resume' && resume) {
            errorVisit = false;
            trail = [...resume.trail];
            offsets = trail.map(() => 0);
            current = resume.id;
            return render();
        }
        if (id === '@retry') id = retryTarget();
        if (inRussian) {
            if (id === 'savedHero' && !saved()) {
                if (!draftOpen()) id = 'findHero';
                else id = current === 'saveHelp' ? 'saveHero' : 'saveHelp';
            }
            if (id === 'create' && !draftOpen()) countAtSubmit = undefined;
            if (id === 'send') {
                id = nextConversation();
                if (id === 'chooseHero' && present?.title === pages.chooseHero.title) id = 'findHero';
                if (current === 'beforeSend' && id === 'beforeSend') id = 'check';
            }
            if (id === 'heroName' && !draftOpen()) id = present?.title === pages.openDraft.title ? 'findAdd' : 'openDraft';
            if (['describe','saveHero'].includes(id) && draftOpen() && !heroName?.value.trim()) id = current === 'noName' ? 'nameHelp' : 'noName';
            if (id === 'finish') accountStorage.setItem(completed, 'yes');
        }
        if (!valid(id)) return;
        if (current === id) {
            point(true);
            return;
        }
        if (id === 'decline') accountStorage.setItem(preference, 'no');
        else saveAnswer();
        if (current && current !== id) {
            trail = [...trail, current].slice(-256);
            offsets = [...offsets, body.scrollTop].slice(-256);
        }
        if (isWelcome(current) && !isWelcome(id)) observe();
        current = id;
        save();
        render();
    }
    function start() {
        errorVisit = false;
        saveAnswer();
        if (minimized) chip.remove();
        minimized = false;
        current = home;
        trail = [];
        offsets = [];
        observe();
        render();
    }
    // Keep the original notification intact. Only the scene ID leaves this matcher.
    // Match the notification produced in the same task as the failed read.
    const pending = new Set();
    function observeFailures() {
        const original = window.fetch;
        window.fetch = function(input, init) {
            const result = original.apply(this, arguments);
            const url = typeof input === 'string' ? input : input?.url || input?.href;
            if (!url || ![location.origin + '/api/backends/chat-completions/generate', '/api/backends/chat-completions/generate'].includes(url)) return result;
            return result.then(response => {
                const hint = response.headers.get('X-Silly-Diagnosis') || '';
                const [id, delay] = hint.split(',');
                const server = id === 'server5xx' ? 'code500 / 502 / 503' : id;
                const read = response.ok ? 'json' : 'text';
                const originalRead = response[read].bind(response);
                response[read] = async () => {
                    const data = await originalRead();
                    if (!response.ok || data?.error || hint) {
                        try {
                            const local = diagnose(data, response.status);
                            const scene = Object.hasOwn(pages, server) && pages[server].recovery ? server :
                                local.scene === 'server5xx' ? 'code500 / 502 / 503' : local.scene;
                            if (scene && pages[scene]) {
                                const entry = { scene, seconds: /^\d{1,5}$/.test(delay) ? Number(delay) : local.seconds };
                                pending.add(entry);
                                const fallback = !response.ok && typeof data === 'string' && !/^\s*[{[]/.test(data);
                                setTimeout(() => {
                                    if (pending.has(entry) && fallback) {
                                        toastr.error(pages[scene].title, 'Chat Completion API');
                                    }
                                    queueMicrotask(() => pending.delete(entry));
                                }, 0);
                            }
                        } catch { /* diagnostics must never interrupt generation */ }
                    }
                    return data;
                };
                return response;
            });
        };
    }

    function errorScene(text) {
        const specific = diagnose(text).scene;
        if (specific && pages[specific]) return specific;

        if (/EADDRINUSE|address already in use|порт .{0,12}занят/i.test(text)) return 'busyPort';
        if (/forbid_external_media|external media (?:is )?(?:blocked|forbidden)|запрет внешних медиа/i.test(text)) return 'externalMedia';
        if (/empty (?:response|message)|пусто[ей] (?:сообщение|ответ)/i.test(text)) return 'silent';
        if (/request (?:was )?(?:aborted|cancelled)|отмена запроса/i.test(text)) return 'netAbort';
        const network = text.match(/\b(ECONNRESET|ECONNABORTED|ETIMEDOUT|ENOTFOUND|ECONNREFUSED)\b/i);
        if (network) return {
            ECONNRESET: 'netReset', ECONNABORTED: 'netAbort', ETIMEDOUT: 'timeout',
            ENOTFOUND: 'netName', ECONNREFUSED: 'refused',
        }[network[1].toUpperCase()];
        if (/no endpoints found|no available endpoints/i.test(text)) return 'noEndpoint';
        if (/context_length_exceeded|context (length|window) exceeded|exceed.{0,25}context (size|length)|maximum context length|превышен.{0,25}контекст/i.test(text)) return 'length';
        if (/unsupported parameter|(?:frequency_penalty|repetition_penalty).{0,80}(?:invalid|not supported|must be)|неподдерживаемый параметр/i.test(text)) return 'badParam';
        if (/invalid model|model not found|model_not_found|неверная модель|модель не найдена/i.test(text)) return 'badModel';
        const code = text.match(/(?:^|\bhttp(?:\/[\d.]+)?|status(?: code)?|error|ошибка|статус|код|api|\[)\s*[:#-]?\s*(400|401|402|403|404|405|429|500|502|503)(?![\d.])/im)?.[1];
        if (code) return code.startsWith('5') ? 'code500 / 502 / 503' : 'code' + code;
        if (/insufficient (?:funds|credits|balance)|недостаточно средств/i.test(text)) return 'code402';
        if (/forbidden|access denied/i.test(text)) return 'code403';
        if (/quota|rate.limit|too many requests|квот|слишком много запросов/i.test(text)) return 'code429';
        if (/unauthenticated|invalid_api_key|invalid api key|incorrect api key|неверный ключ/i.test(text)) return 'code401';
        if (/failed to fetch/i.test(text)) return 'fetchIssue';
        if (/timed? ?out|тайм-аут/i.test(text)) return 'timeout';
        if (/preset.{0,25}import|пресет.{0,25}импорт|import.{0,30}preset|импорт.{0,30}пресет/i.test(text)) return 'badPreset';
        return 'trouble';
    }

    function openErrorHelp(id) {
        if (!current || isWelcome(current)) {
            // Opening help from outside the guide must not overwrite a saved lesson.
            start();
            errorVisit = true;
        } else if (minimized) restore();
        go(id, true);
    }

    const notices = {
        'code429': ["Если указан срок, подожди столько. Иначе сделай паузу на пару минут и попробуй один раз.", "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3.5 2"],
        'code401': ["Проверь, что ключ выдан выбранным сервисом и всё ещё действует.", "M21 8.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 1 1 11 0M11.6 12.4 3 21m2.5-2.5 2 2m1-5 2 2M16.5 7.5h.1"],
        'code403': ["Проверь, доступна ли эта модель твоему аккаунту.", "M5 10h14q1 0 1 2v7q0 2-2 2H6q-2 0-2-2v-7q0-2 1-2ZM7.5 10V7a4.5 4.5 0 0 1 9 0v3M12 14v3"],
        'code402': ["Проверь баланс сервиса и цену выбранной модели.", "M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM2 10h20M6 15h4"],
        'netReset': ["Соединение прервалось во время ответа. Проверь сеть и повтори запрос.", "M2 2l20 20M2 8q2-2 4-2.5M10 5q7-1 12 3M5 12q2-2 5-2.4M15 10q2 .5 4 2M8.5 15.5q3.5-3 7 0M12 19h.01"],
        'timeout': ["Сервер не успел ответить. Проверь, доступен ли сервис.", "M5 3h14M5 21h14M7 3v3q0 2 2 3.5l3 2.5-3 2.5Q7 16 7 18v3M17 3v3q0 2-2 3.5L12 12l3 2.5q2 1.5 2 3.5v3M10 7h4"],
        'code500 / 502 / 503': ["Сервис временно недоступен. Попробуй отправить сообщение позже.", "M5 3h14q2 0 2 2v3q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM13 14H5q-2 0-2 2v3q0 2 2 2h8M7 6.5h1M7 17.5h1M19 14v3.5M19 21h.01"],
        'netName': ["Сверь адрес сервера с инструкцией провайдера. Проверь точки и написание имени.", "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6M7.5 10h5"],
        'badModel': ["Обнови список под розеткой и проверь точное название модели.", "M12 2 21 7 12 12 3 7ZM3 7v10l9 5V12M21 7v5M16.5 16l5 5m0-5-5 5"],
        'length': ["История и инструкции заняли слишком много места. Попробуй сделать пересказ.", "M5 3H3v18h2M19 3h2v18h-2M7 7h10M7 12h10M7 17h6"],
        'badParam': ["Проверь, поддерживает ли модель параметр, указанный в ошибке.", "M3 5h4m4 0h10M3 12h10m4 0h4M3 19h5m4 0h9M11 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M12 19a2 2 0 1 1-4 0 2 2 0 1 1 4 0"],
        'badPreset': ["Сверь тип API и назначение файла. Шаблоны и пресеты загружаются в разных разделах.", "M5 9V4q0-2 2-2h7l5 5v13q0 2-2 2H7q-2 0-2-2v-1M14 2v6h5M2 14h11m-4-4 4 4-4 4"],
        'code400': ["Сначала проверь подключение тестовым сообщением.", "M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM8 9l-3 3 3 3M16 9l3 3-3 3M13 9l-2 6"],
        'refused': ["Если модель запущена у тебя, проверь, включён ли её сервер и верно ли указан порт.", "M7 3v5m6-5v5M3 8h14M5 8v4a5 5 0 0 0 8 4M15 8v3M10 17v4M16 15l5 5m0-5-5 5"],
        'netAbort': ["Проверь, продолжает ли работать приложение, в котором запущена Таверна.", "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9 9h6v6H9Z"],
        'trouble': ["Открой подсказку и выбери, что произошло.", "M10.3 4a2 2 0 0 1 3.4 0l8 14a2 2 0 0 1-1.7 3H4a2 2 0 0 1-1.7-3ZM12 9v5m0 3h.01"],
    };
    const noticeAliases = {
        code404: 'netName', code405: 'code400', fetchIssue: 'netReset', noEndpoint: 'badModel',
    };

    function styleNotice(toast) {
        const message = toast.querySelector('.toast-message');
        const heading = toast.querySelector('.toast-title');
        const text = [message, heading].map(node => node?.textContent || '').join('\n');
        const direct = errorScene(text);
        const api = /Chat Completion API|API returned an error|API ответило ошибкой|API вернул|Ошибка API|API возвратил/i.test(heading?.textContent || '');
        const entry = api && pending.size === 1 ? pending.values().next().value : null;
        if (entry) pending.delete(entry);
        const scene = entry && /^(trouble|code)/.test(direct) ? entry.scene : direct;
        const seconds = entry?.seconds || diagnose(text).seconds;
        const until = seconds ? Date.now() + seconds * 1000 : 0;
        const maximum = Number(text.match(/maximum context length(?: is| of|:)?\s*([\d,]+)/i)?.[1]?.replaceAll(',', '')) || 0;
        const kind = noticeAliases[scene] || scene;
        const [, path] = notices[kind] || notices.trouble;
        const advice = seconds && ['minuteCap','tokenCap','code429','upstream'].includes(scene)
            ? 'Сервис попросил сделать паузу на ' + seconds + ' с.'
            : notices[kind]?.[0] || pages[scene]?.title || notices.trouble[0];
        const warning = toast.classList.contains('toast-warning');
        const badge = el('span', 'sg-notice-icon');
        badge.setAttribute('aria-label', warning ? 'Предупреждение' : 'Ошибка');
        badge.setAttribute('role', 'img');
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 24 24');
        const shape = document.createElementNS(svg.namespaceURI, 'path');
        shape.setAttribute('d', path);
        svg.append(shape);
        badge.append(svg);
        toast.classList.add('sg-notice');
        toast.prepend(badge);
        // Keep the original title and message first, with their markup and actions intact.
        if (message && !message.children.length && !heading?.children.length) {
            message.addEventListener('click', event => event.stopPropagation());
            heading?.addEventListener('click', event => event.stopPropagation());
        }
        if (scene !== 'trouble' && !text.includes(advice)) {
            toast.append(el('div', 'sg-notice-advice', advice));
        }
        if (!toast.querySelector('.toast-close-button')) {
            const close = button('Закрыть', event => {
                event.stopPropagation();
                event.currentTarget.blur();
                toastr.clear(window.jQuery(toast), { force: true });
            }, 'toast-close-button', 'xmark', true);
            toast.prepend(close);
        }
        const help = button('Как исправить?', event => {
            event.stopPropagation();
            // Toastr 2.1 cancels the timer on hover and restarts it on mouseleave.
            if (!toast.classList.contains('sg-pinned')) {
                const notification = window.jQuery(toast);
                notification.triggerHandler('mouseenter');
                notification.off('mouseleave');
                toast.classList.add('sg-pinned');
            }
            coach?.open(until, maximum);
            openErrorHelp(scene);
        }, 'sg-error-help', 'circle-question');
        toast.append(help);
    }

    if (inRussian) {
        observeFailures();
        const seenNotices = new WeakSet();
        const watchToasts = container => {
            const decorate = toast => {
                if (!seenNotices.has(toast)) {
                    seenNotices.add(toast);
                    coach?.toast(toast);
                }
                if (!toast.matches('.toast-error, .toast-warning') || toast.querySelector('.sg-error-help')) return;
                styleNotice(toast);
            };
            const scan = () => Array.from(container.children).forEach(decorate);
            new MutationObserver(scan).observe(container, { childList: true });
            scan();
        };
        const existing = document.getElementById('toast-container');
        if (existing) watchToasts(existing);
        new MutationObserver(records => {
            for (const record of records) {
                for (const node of record.addedNodes) {
                    if (node.id === 'toast-container') watchToasts(node);
                }
            }
        }).observe(document.body, { childList: true });
    }

    function invite() {
        if (current && isWelcome(current) && !minimized && !card.isConnected) current = null;
        if (accountStorage.getItem(preference) || current) return;
        const panel = chat.querySelector('.welcomePanel');
        if (!panel) return;
        // Connectivity says nothing about experience with Tavern.
        current = 'invite';
        const heading = panel.querySelector('.welcomeHeaderTitle');
        if (heading) heading.after(card);
        else panel.prepend(card);
        render();
    }
    function update() {
        if (!current || minimized || isWelcome(current)) return;
        if (current === 'beforeSend' || pages[current].panel === 'rm_api_block') render(false);
        else point(false);
    }
    // Follow the native editor. Never submit a card or change a field for the user.
    let editorFrame;
    function onEditorChange() {
        if (!inRussian || !current || minimized || !creationSteps.has(current)) return;
        cancelAnimationFrame(editorFrame);
        editorFrame = requestAnimationFrame(() => {
            if (!current || minimized || !creationSteps.has(current)) return;
            const next = creationPage(current) || pages[current];
            if (next.title !== present?.title) render();
            else point(false);
        });
    }
    const editorChanges = new MutationObserver(onEditorChange);
    if (form) editorChanges.observe(form, { attributes: true, attributeFilter: ['actiontype'] });
    if (editor) editorChanges.observe(editor, { attributes: true, attributeFilter: ['style', 'hidden'] });
    heroName?.addEventListener('change', onEditorChange);
    const loading = new MutationObserver(speak);
    for (const control of connection.querySelectorAll('.api_button')) {
        loading.observe(control, { attributes: true, attributeFilter: ['class'] });
    }
    reduced.addEventListener('change', speak);
    for (const select of connection.querySelectorAll('#main_api, #textgen_type, #chat_completion_source')) {
        if (window.jQuery) window.jQuery(select).on('change.clearSilly', update);
        else select.addEventListener('change', update);
    }
    eventSource.on(eventTypes.ONLINE_STATUS_CHANGED, () => {
        if (['check','connect','beforeSend'].includes(current)) update();
    });
    eventSource.on(eventTypes.APP_READY, invite);
    eventSource.on(eventTypes.CHAT_CHANGED, invite);
}

if (connection && settings && chat && main && sheld && bar && !document.getElementById('clear-silly-guide-launch')) {
    initGuide();
}
