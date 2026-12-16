import { inRussian } from './generation-help.js';

const chat = document.getElementById('chat');
const dock = document.getElementById('send_form');
const tr = (ru, en) => inRussian ? ru : en;

const messageActions = {
    mes_copy: ['Копировать текст', 'Copy text'],
    mes_embed: ['Прикрепить файл', 'Attach file'],
    mes_translate: ['Перевести', 'Translate'],
    mes_narrate: ['Озвучить', 'Narrate'],
    sd_message_gen: ['Создать изображение', 'Generate image'],
    mes_swipe_picker: ['История вариантов', 'Response history'],
    mes_create_branch: ['Создать ветку', 'Create branch'],
    mes_create_bookmark: ['Создать контрольную точку', 'Create checkpoint'],
    mes_hide: ['Исключить из запроса к ИИ', 'Exclude from AI prompts'],
    mes_unhide: ['Вернуть в запрос к ИИ', 'Include in AI prompts'],
    mes_media_list: ['Показать вложения галереей', 'Show media gallery'],
    mes_media_gallery: ['Показать вложения списком', 'List media'],
    mes_prompt: ['Посмотреть запрос к ИИ', 'Inspect AI prompt'],
};
const editActions = {
    mes_edit_copy: ['Создать копию сообщения', 'Duplicate message'],
    mes_edit_up: ['Переместить выше', 'Move up'],
    mes_edit_down: ['Переместить ниже', 'Move down'],
    mes_edit_add_reasoning: ['Добавить блок рассуждений', 'Add reasoning block'],
    mes_edit_delete: ['Удалить сообщение', 'Delete message'],
};

function label(control, text) {
    if (!control || !text) return;
    control.setAttribute('aria-label', text);
}
function localizeQuickActions(menu) {
    const labels = {
        manageAttachments: ['Открыть банк данных', 'Файлы для всех чатов, персонажа или текущего диалога'],
        attachFile: ['Прикрепить файл'],
        sd_gen: ['Создать изображение'],
        send_picture: ['Описать изображение'],
        show_gallery_wand_button: ['Открыть галерею'],
        ttsExtensionMenuItem: ['Управление озвучкой', 'Воспроизвести или приостановить озвучку'],
        ttsExtensionNarrateAll: ['Озвучить весь чат', 'Включая ваши сообщения, кроме скрытых комментариев'],
        translate_chat: ['Перевести чат'],
        translate_input_message: ['Перевести мой текст', 'Перевести текст в строке ввода'],
    };
    // Each extension can mount its command after the chat has loaded.
    function update() {
        for (const [id, [text, title]] of Object.entries(labels)) {
            const item = menu.querySelector('#' + id);
            const span = item?.querySelector(':scope > span');
            if (!span) continue;
            if (span.textContent !== text) span.textContent = text;
            if (title) item.title = title;
        }
    }
    new MutationObserver(update).observe(menu, { childList: true, subtree: true });
    update();
}

function styleChatMenu(menu) {
    menu.classList.add('clear-chat-options');
    const actions = {
        option_toggle_CFG: [null, 'Влияние инструкций (CFG)'],
        option_toggle_logprobs: ['chart-column'],
        option_new_bookmark: [null, 'Сохранить чекпоинт'],
        option_convert_to_group: ['users', 'Сделать чат групповым'],
        option_start_new_chat: ['comment-medical'],
        option_select_chat: ['comments'],
        option_regenerate: ['arrows-rotate', 'Создать ответ заново'],
        option_impersonate: ['user-pen', 'Написать за меня'],
        option_continue: ['forward-step', 'Продолжить сообщение'],
    };
    for (const [id, [symbol, text]] of Object.entries(actions)) {
        const item = menu.querySelector('#' + id);
        const icon = item?.querySelector('i');
        if (symbol && icon) icon.className = 'fa-lg fa-solid fa-' + symbol;
        const label = item?.querySelector('span');
        if (inRussian && text && label) label.textContent = text;
    }
    const explanations = {
        option_toggle_CFG: tr('Усиливает влияние положительного промпта и ослабляет влияние отрицательного. При 1 эффект отключён. Доступно для некоторых подключений.', 'Adjusts the influence of positive and negative prompts. At 1, the effect is off. Available for some connections.'),
        option_toggle_logprobs: tr('Показывает, насколько вероятным модель считала каждый фрагмент ответа и какие варианты рассматривала. Доступно, если подключение передаёт эти данные.', 'Shows the probabilities and alternatives the model considered for each token, when the connection supplies that data.'),
    };
    for (const [id, explanation] of Object.entries(explanations)) {
        const item = menu.querySelector('#' + id);
        if (!item) continue;
        const help = document.createElement('button');
        help.type = 'button';
        help.className = 'cc-chat-menu-help';
        help.textContent = '?';
        help.title = explanation;
        help.setAttribute('aria-label', explanation);
        help.setAttribute('aria-expanded', 'false');
        const hint = document.createElement('span');
        hint.className = 'cc-chat-menu-hint';
        hint.textContent = explanation;
        hint.hidden = true;
        item.append(help);
        item.after(hint);
        help.addEventListener('click', event => {
            event.stopPropagation();
            hint.hidden = !hint.hidden;
            help.setAttribute('aria-expanded', String(!hint.hidden));
        });
    }
}

if (chat && dock) {
    chat.classList.add('clear-chat');
    dock.classList.add('clear-composer');
    const options = document.getElementById('options_button');
    options.title = tr('Меню чата', 'Chat menu');
    label(options, options.title);
    const input = document.getElementById('send_textarea');
    label(input, tr('Сообщение', 'Message'));
    if (input && inRussian) {
        const placeholder = 'Написать сообщение…';
        if (input.placeholder === input.getAttribute('connected_text')) input.placeholder = placeholder;
        input.setAttribute('connected_text', placeholder);
    }
    const chatMenu = document.getElementById('options');
    if (chatMenu) styleChatMenu(chatMenu);
    const menu = document.getElementById('extensionsMenu');
    menu?.classList.add('clear-chat-options');
    if (menu && inRussian) localizeQuickActions(menu);

    // Keep Tavern's original toolbar, action order and event handlers.
    const actions = {
        ...messageActions,
        ...editActions,
        extraMesButtonsHint: ['Действия с сообщением', 'Message actions'],
        mes_edit: ['Редактировать сообщение', 'Edit message'],
        mes_edit_done: ['Сохранить', 'Save'],
        mes_edit_cancel: ['Отмена', 'Cancel'],
        mes_reasoning_edit: ['Редактировать рассуждения', 'Edit reasoning'],
        mes_reasoning_edit_done: ['Сохранить рассуждения', 'Save reasoning'],
        mes_reasoning_edit_cancel: ['Отмена', 'Cancel'],
    };
    function enhance(message) {
        message.classList.add('cc-message');
        for (const control of message.querySelectorAll('.ch_name .mes_button, .mes_edit_buttons > div, .mes_reasoning_actions > div')) {
            const key = Array.from(control.classList).find(name => Object.hasOwn(actions, name));
            if (!key) continue;
            const text = tr(...actions[key]);
            label(control, text);
            if (inRussian) control.title = text;
        }
    }
    const observer = new MutationObserver(records => {
        for (const record of records) for (const node of record.addedNodes) {
            if (node instanceof HTMLElement && node.matches('.mes')) enhance(node);
        }
    });
    observer.observe(chat, { childList: true });
    chat.querySelectorAll(':scope > .mes').forEach(enhance);
}
