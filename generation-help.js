const parameters = [
    {
        ids: ['temp', 'temp_textgenerationwebui', 'temp_openai', 'temp_novel'],
        ru: ['Температура',
            'Влияет на то, как часто модель выбирает менее очевидное продолжение.',
            'Ниже — ответы обычно предсказуемее. Выше — ответы обычно разнообразнее. Если разные варианты реплики звучат почти одинаково, попробуй немного повысить температуру.'],
        en: ['Temperature',
            'Changes how often the model picks a less obvious continuation.',
            'Lower values usually make replies more predictable. Higher values usually make them more varied. Try raising it slightly if alternative replies sound too similar.'],
    },
    {
        ids: ['top_p', 'top_p_textgenerationwebui', 'top_p_openai', 'top_p_novel'],
        ru: ['Top P',
            'Оставляет самые вероятные продолжения, пока их суммарная вероятность не достигнет заданного порога.',
            'Чем ниже Top P, тем меньше вариантов обычно остаётся. Если модель слишком часто выбирает неожиданные обороты, попробуй немного снизить порог. При 1 этот фильтр отключён.'],
        en: ['Top P',
            'Keeps the most likely continuations until their combined probability reaches the threshold.',
            'Lower values usually leave fewer choices. Try lowering it slightly if the model often picks unexpected wording. At 1, this filter is off.'],
    },
    {
        ids: ['top_k', 'top_k_textgenerationwebui', 'top_k_openai', 'top_k_novel'],
        ru: ['Top K',
            'Задаёт максимум вариантов, из которых модель может выбрать следующее продолжение. Например, 20 оставляет до 20 самых вероятных вариантов.',
            'Если ответы слишком однообразны при низком Top K, попробуй повысить его. Значение для отключения фильтра зависит от сервиса.'],
        en: ['Top K',
            'Limits how many choices the model can consider at each step. For example, 20 keeps up to the 20 most likely options.',
            'If a low Top K makes replies too similar, try raising it. The value that disables this filter depends on the backend.'],
    },
    {
        ids: ['min_p', 'min_p_textgenerationwebui', 'min_p_openai', 'min_p_novel'],
        ru: ['Min P',
            'Отсекает варианты, которые слишком маловероятны по сравнению с самым вероятным вариантом на этом шаге.',
            'Попробуй немного повысить Min P, если модель часто вставляет случайные слова. Слишком высокий порог сужает выбор. При 0 этот фильтр отключён.'],
        en: ['Min P',
            'Filters out choices that are much less likely than the most likely choice at that step.',
            'Try raising it slightly if the model often inserts random words. Setting it too high narrows the choices. At 0, this filter is off.'],
    },
    {
        ids: ['rep_pen', 'rep_pen_textgenerationwebui', 'repetition_penalty_openai', 'rep_pen_novel'],
        ru: ['Штраф за повторения',
            'Снижает вероятность повторного выбора уже использованных фрагментов текста.',
            'При 1 штрафа нет. Попробуй немного повысить значение, если модель зацикливается на одной фразе. Сильный штраф может мешать повторять нужные имена и слова.'],
        en: ['Repetition penalty',
            'Makes already-used pieces of text less likely to be picked again.',
            'At 1, there is no penalty. Try raising it slightly if the model gets stuck repeating a phrase. A strong penalty can get in the way of repeating useful names and words.'],
    },
    {
        ids: ['amount_gen', 'openai_max_tokens'],
        ru: ['Длина ответа', 'Ограничивает размер нового ответа в токенах. Токен — это слово, часть слова или знак. Модель может закончить раньше.'],
        en: ['Response length', 'Limits the length of a new reply in tokens. A token can be a word, part of a word, or punctuation. The model can finish sooner.'],
    },
    {
        ids: ['max_context', 'openai_max_context'],
        ru: ['Размер контекста', 'Определяет, сколько текста Tavern может уместить в запрос вместе с запасом на ответ. Сюда входят инструкции, карточка, лорбуки и история чата.', 'Если всё не помещается, часть старых реплик не попадёт в запрос. Верхний предел зависит от модели и сервиса.'],
        en: ['Context size', 'Sets how much text Tavern can fit in the request while leaving space for the reply. Instructions, the character card, lorebooks, and chat history all take up space.', 'Some older messages are left out if everything cannot fit. The supported maximum depends on the model and provider.'],
    },
    {
        ids: ['rep_pen_range', 'rep_pen_range_textgenerationwebui', 'rep_pen_size_novel'],
        ru: ['Окно штрафа за повтор', 'Определяет, сколько последних токенов проверяются на повтор. Чем больше окно, тем дальше в текст заглядывает модель при подсчёте штрафа.'],
        en: ['Repetition penalty range', 'Sets how many recent tokens are checked for repetition. A larger window makes the penalty look further back in the text.'],
    },
    {
        ids: ['rep_pen_slope', 'rep_pen_slope_textgenerationwebui', 'rep_pen_slope_novel'],
        ru: ['Ослабление штрафа для старого текста', 'Позволяет ослабить штраф за повтор для более далёких фрагментов. При 0 штраф действует одинаково во всём окне.'],
        en: ['Repetition penalty slope', 'Lets the repetition penalty fade for older tokens. At 0, the same penalty strength applies throughout the window.'],
    },
    {
        ids: ['seed_kobold'],
        ru: ['Зерно генерации', 'Фиксирует исходное случайное число. При той же модели, настройках и запросе это помогает повторить результат. Значение −1 выбирает случайное число.'],
        en: ['Seed', 'Sets the starting random number. Using the same model, settings, and prompt helps reproduce a result. Use −1 to choose a random seed.'],
    },
];

export const inRussian = document.documentElement.lang.split('-')[0] === 'ru';

export function createHelpButton([title, description, example]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'clear-toolbar-help-button';
    button.setAttribute('aria-label', inRussian ? `Справка — ${title}` : `Help — ${title}`);
    button.setAttribute('aria-haspopup', 'dialog');
    button.title = description;
    button.textContent = '?';
    button.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        const { callGenericPopup, POPUP_TYPE } = SillyTavern.getContext();
        const content = document.createElement('div');
        content.className = 'clear-toolbar-help-content';
        const heading = document.createElement('h3');
        heading.textContent = title;
        content.append(heading);
        for (const text of [description, example]) {
            if (!text) continue;
            const paragraph = document.createElement('p');
            paragraph.textContent = text;
            content.append(paragraph);
        }
        void callGenericPopup(content, POPUP_TYPE.TEXT, '', { okButton: inRussian ? 'Понятно' : 'Got it' });
    });
    return button;
}

export function addHelpToLabel(label, copy, oldIcon) {
    const button = createHelpButton(copy);
    if (label instanceof HTMLLabelElement) {
        const row = document.createElement('div');
        row.className = 'clear-toolbar-help-label';
        label.before(row);
        row.append(label, button);
        oldIcon?.remove();
    } else if (oldIcon) {
        oldIcon.replaceWith(button);
    } else {
        label.after(button);
    }
    return button;
}

for (const parameter of parameters) {
    const copy = parameter[inRussian ? 'ru' : 'en'];
    for (const id of parameter.ids) {
        const input = document.getElementById(id);
        const container = input?.closest('.range-block') ?? input?.parentElement;
        const header = container?.querySelector(':scope > .range-block-title, :scope > small');
        if (!header || container.querySelector(':scope > .clear-toolbar-help-heading')) continue;

        // Keep the translated heading separate from the button so localization can update it.
        header.querySelector(':scope > .fa-circle-info')?.remove();
        const row = document.createElement('div');
        row.className = 'clear-toolbar-help-heading';
        header.before(row);
        row.append(header, createHelpButton(copy));
    }
}
