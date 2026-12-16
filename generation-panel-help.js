import { addHelpToLabel, createHelpButton, inRussian } from './generation-help.js';

const generation = document.getElementById('left-nav-panel');

const hoverHints = [
    ['Streaming_desc', 'Ответ появляется по мере написания. Если выключить, Tavern покажет весь ответ сразу, когда модель закончит.'],
    ['Only enable this if your model supports context sizes greater than 8192 tokens', 'Снимает предел в 8192 токена. Включай, если модель и сервис поддерживают больший контекст.'],
    ['Typical_P_desc', 'Оставляет продолжения, которые модель считает типичными для текста в этом месте. При 1 фильтр выключен.'],
    ['Top_A_desc', 'Отсекает редкие варианты, особенно когда одно продолжение явно лидирует. При 0 фильтр выключен.'],
    ['Tail_Free_Sampling_desc', 'Отсекает маловероятные продолжения. Меньше значение — строже отбор. При 1 фильтр выключен.'],
    ['Mirostat_Mode_desc', 'Mirostat подстраивает выбор слов по ходу ответа, чтобы сохранять примерно один уровень непредсказуемости. 0 выключает его, а 1 и 2 включают разные версии алгоритма. Поддержка зависит от сервера.'],
    ['Mirostat_Tau_desc', 'Целевая непредсказуемость текста. При большем Tau Mirostat старается допускать более неожиданные продолжения.'],
    ['Mirostat_Eta_desc', 'Скорость подстройки Mirostat. Чем выше Eta, тем сильнее алгоритм корректирует выбор после каждого шага.'],
    ['Mirostat_desc', 'Подстраивает выбор слов во время генерации, чтобы держать примерно один уровень непредсказуемости. Режим 0 выключает алгоритм. Tau задаёт этот уровень, а Eta — скорость подстройки.'],
    ['Ban_EOS_Token_desc', 'Убирает из выбора специальный знак «конец ответа». Может пригодиться для длинного текста. В чате модель может продолжать реплику дольше, чем нужно.'],
    ['Set all samplers to their neutral/disabled state.', 'Сбрасывает параметры отбора к нейтральным значениям.'],
    ['Customize displayed samplers or add custom samplers.', 'Выбирает, какие параметры показывать в панели. Здесь же можно добавить свои.'],
    ['Epsilon cutoff sets a probability floor below which tokens are excluded from being sampled', 'Отсекает продолжения ниже заданной вероятности. Например, 3 означает 0,03%. При 0 фильтр выключен.'],
    ['A sampling method that filters logits', 'Оставляет варианты, чья оценка достаточно близка к оценке лидера. Меньше значение — строже отбор.'],
    ['A sampling modifier that ensures', 'Оставляет в списке хотя бы указанное число вариантов, даже когда другие фильтры сильно его сужают. При 0 минимум отключён.'],
    ['Eta_Cutoff_desc', 'Отсекает слабые варианты с учётом того, насколько модель уверена в продолжении. При 0 фильтр выключен.'],
    ['Smooth_Sampling_desc', 'Меняет разницу между шансами очевидных и редких продолжений. Factor задаёт силу эффекта, Curve — форму изменения.'],
    ['Scale Temperature dynamically per token, based on the variation of probabilities', 'Модель автоматически меняет температуру от шага к шагу в заданном диапазоне.'],
    ['Mirostat_desc', 'Подстраивает выбор продолжений, чтобы текст держался примерно на одном уровне предсказуемости.'],
    ['A greedy, brute-force algorithm', 'Модель ведёт несколько вариантов текста параллельно и сравнивает их по мере написания.'],
    ['The number of sequences generated at each step with Beam Search.', 'Сколько вариантов Beam Search держит одновременно. Больше вариантов — больше работы для модели.'],
    ['Penalize sequences based on their length.', 'Влияет на то, как Beam Search сравнивает короткие и длинные варианты.'],
    ['Controls the stopping condition for beam search.', 'Если включить, поиск закончится, когда набрано заданное число завершённых вариантов. Иначе модель сама решит, когда дальнейший поиск вряд ли поможет.'],
    ['Contrastive_search_txt', 'Реже выбирает продолжения, которые слишком похожи на уже написанное, и учитывает их вероятность.'],
    ['Strength of the Contrastive Search regularization term.', 'Определяет, насколько сильно Contrastive Search избегает похожих продолжений. При 0 выключен.'],
    ['Add the bos_token to the beginning of prompts.', 'Ставит в начало запроса специальный знак «начало текста». Некоторые модели ожидают этот знак.'],
    ['Ban the eos_token.', 'Запрещает модели выбрать специальный знак «конец ответа». Она может продолжить текст до другого ограничения.'],
    ['Ignore the EOS Token', 'Если модель выдаст знак «конец ответа», сервер может продолжить генерацию.'],
    ['Temperature_Last_desc', 'Применяет температуру после основных фильтров. Фильтры сначала сужают выбор, затем температура меняет шансы оставшихся вариантов.'],
    ['Use a different speculative decoding method', 'Пробует ускорить генерацию, предугадывая продолжение по уже встречавшимся фрагментам.'],
    ['Seed_desc', 'Фиксирует исходное случайное число. При одинаковых условиях это помогает повторить результат. Значение −1 выбирает случайное число.'],
    ['LLaMA / Mistral / Yi models only', 'Запрещает выбранные фрагменты текста. Фразы в кавычках и номера токенов в квадратных скобках указывай отдельными строками. Обычный текст может разбиться на несколько токенов.'],
    ['Classifier Free Guidance.', 'CFG усиливает влияние подсказки на ответ, сравнивая продолжения с ней и без неё.'],
    ['Used if CFG Scale is unset', 'Запасное значение CFG. Используется, если сила CFG нигде больше не задана.'],
    ['GBNF or EBNF', 'Правила, которые ограничивают формат ответа. Поддерживаемая запись зависит от сервера: GBNF или EBNF.'],
    ['llama.cpp only. Determines the order of samplers.', 'Сэмплеры применяются сверху вниз. Если включён Mirostat, llama.cpp игнорирует этот порядок.'],
    ['Ooba only. Determines the order of samplers.', 'На сервере Ooba сэмплеры применяются в порядке этого списка.'],
    ['Aphrodite only. Determines the order of samplers.', 'На Aphrodite сэмплеры применяются в порядке этого списка. Skew применяется отдельно, после расчёта вероятностей.'],
    ['Helps the model to associate', 'Помогает модели понять, кому принадлежит каждая реплика.'],
    ['The next chunk of the continued message', 'Этот разделитель вставляется перед куском текста, который модель дописывает по кнопке «Продолжить».'],
    ['Maximum number of tool call recursion steps', 'Сколько последовательных шагов с инструментами разрешено за один ответ.'],
    ['Gemini 2.5 Flash Image', 'Позволяет совместимой модели Gemini прислать изображение прямо в ответе.'],
];
const samplerTitles = {
    Streaming_desc: 'Потоковый вывод',
    'Only enable this if your model supports context sizes greater than 8192 tokens': 'Неограниченный контекст',
    Typical_P_desc: 'Typical P',
    Top_A_desc: 'Top A',
    Tail_Free_Sampling_desc: 'TFS',
    Mirostat_Mode_desc: 'Mirostat · Режим',
    Mirostat_Tau_desc: 'Mirostat · Tau',
    Mirostat_Eta_desc: 'Mirostat · Eta',
    Mirostat_desc: 'Mirostat',
    Ban_EOS_Token_desc: 'Запрет токена конца ответа',
    Seed_desc: 'Зерно генерации',
};

if (generation) {
    const linked = {
        '#adaptive_p_block h4 a': ['Adaptive-P', 'Помогает выбирать варианты, близкие к заданному уровню вероятности. Подробности доступны по соседней ссылке.', 'Favors choices near a target probability. See the adjacent documentation link.'],
        '#xtc_block h4 a': ['XTC', 'Иногда исключает самые очевидные продолжения, чтобы ответы получались разнообразнее.', 'Sometimes removes the most obvious continuations to increase variety.'],
        '#dryBlock h4 a': ['DRY', 'Снижает вероятность повторить целую цепочку текста, которая уже встречалась. При множителе 0 отключён.', 'Discourages repeating sequences that have already appeared. A multiplier of 0 turns it off.'],
    };
    for (const [selector, [title, ru, en]] of Object.entries(linked)) {
        const link = generation.querySelector(selector);
        if (!link) continue;
        link.querySelector('.fa-circle-info')?.classList.replace('fa-circle-info', 'fa-up-right-from-square');
        link.setAttribute('aria-label', (inRussian ? 'Документация — ' : 'Documentation — ') + title);
        link.after(' ', createHelpButton([title, inRussian ? ru : en]));
    }

    for (const icon of generation.querySelectorAll('.fa-circle-info')) {
        const key = icon.getAttribute('data-i18n')?.replace(/^\[title\]/, '') ?? icon.title;
        const label = icon.closest('label');
        const header = icon.closest('small, h4, label') ?? icon.parentElement;
        const title = (inRussian ? samplerTitles[key] : '') ||
            header.querySelector('[data-i18n]:not([data-i18n^="["])')?.textContent.trim() ||
            header.textContent.trim() || (inRussian ? 'Параметр генерации' : 'Generation setting');
        const prefill = icon.closest('#claude_function_prefill_warning');
        const hint = prefill
            ? (inRussian ? 'Claude пропускает заданное начало ответа, если включён вызов функций и в чате доступны инструменты.' : 'Claude skips prefills when function calling is enabled and tools are registered.')
            : (inRussian ? hoverHints.find(([prefix]) => key.startsWith(prefix))?.[1] : null) || icon.title;
        if (hint) addHelpToLabel(label ?? header, [title, hint], icon);
    }
}

const presets = {
    ru: ['Пресеты', 'Пресет — сохранённый набор настроек генерации. Выбираешь пресет, и Tavern подставляет его значения, например температуру и фильтры.', 'Удобно сохранить свой вариант отдельным пресетом, чтобы позже вернуться к нему или сравнить с другим. Пресет рассчитан на свой тип подключения.'],
    en: ['Presets', 'A preset is a saved set of generation settings, such as temperature and filters.', 'Save a separate preset to revisit your choices or compare two setups. Presets are specific to the API type.'],
};
const grammar = {
    ru: ['Грамматика', 'Грамматика ограничивает форму ответа. Например, можно разрешить только JSON с нужными полями.', 'Для обычной переписки поле можно оставить пустым. Формат правил зависит от сервера. Соседняя ссылка открывает документацию с примерами.'],
    en: ['Grammar', 'Grammar constrains the response format. For example, it can require JSON with specific fields.', 'Leave it empty for ordinary chats. The rule syntax depends on the backend. The neighboring link opens the documentation.'],
};
const order = {
    ru: ['Порядок сэмплеров', 'Сэмплеры шаг за шагом отбирают продолжения текста. Следующий сэмплер работает с вариантами, которые оставил предыдущий.', 'Перестановка может изменить ответ даже при тех же значениях. Если гайд указывает свой порядок, сверься с ним. На llama.cpp при включённом Mirostat этот список игнорируется.'],
    en: ['Sampler order', 'Samplers narrow down or reweight possible continuations one step at a time. Each step uses the choices left by the previous one.', 'Reordering can change replies with identical values. Follow the order from your guide if it specifies one. On llama.cpp, Mirostat overrides this list when enabled.'],
};

function addHelp(headers, copy) {
    for (const header of generation.querySelectorAll(headers)) {
        if (!header.querySelector('.clear-toolbar-help-button')) {
            header.append(' ', createHelpButton(copy[inRussian ? 'ru' : 'en']));
        }
    }
}

if (generation) {
    const sliderTip = generation.querySelector('#clickSlidersTips');
    const samplingDocs = generation.querySelector('a.topRightInset:has([name="samplerHelpButton"])');
    const pin = generation.querySelector('#lm_button_panel_pin_div');
    const dragHandle = generation.querySelector('#left-nav-panelheader');
    if (sliderTip && samplingDocs && pin && dragHandle) {
        const toolbar = document.createElement('div');
        toolbar.className = 'clear-generation-toolbar';
        sliderTip.before(toolbar);
        toolbar.append(pin, sliderTip, samplingDocs, dragHandle);
    }

    addHelp('#respective-presets-block .standoutHeader > strong', presets);
    addHelp('#grammar_block > h4, #grammar_block_ooba > h4 > div', grammar);
    addHelp('#sampler_order_block_kcpp > .range-block-title, #sampler_order_block_lcpp > .range-block-title, #sampler_priority_block_ooba > .range-block-title, #sampler_priority_block_aphrodite > .range-block-title', order);

    for (const link of generation.querySelectorAll('#grammar_block h4 a, #grammar_block_ooba h4 a')) {
        const label = inRussian ? 'Документация по грамматике на GitHub' : 'Grammar documentation on GitHub';
        link.title = label;
        link.setAttribute('aria-label', label);
        link.querySelector('.fa-circle-question')?.classList.replace('fa-circle-question', 'fa-up-right-from-square');
    }
}

