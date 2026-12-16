import { addHelpToLabel, inRussian } from './generation-help.js';

const controls = {
    waifuMode: {
        ru: ['Режим визуальной новеллы', 'Уменьшает область переписки, чтобы за ней было видно изображение персонажа. Если у персонажа есть спрайты эмоций, их можно показывать на фоне чата.'],
        en: ['Visual Novel Mode', 'Makes the chat area shorter so character artwork can appear behind it. Character expression sprites can be displayed there when available.'],
    },
    enableZenSliders: {
        ru: ['Дзен-слайдеры', 'В «Генерации» заменяет часть числовых полей и ползунков на ползунки с готовыми шагами. Удобно, если хочется быстро выбрать значение без ручного ввода.'],
        en: ['Zen Sliders', 'Replaces some generation sliders and number fields with simpler sliders that use preset steps. Useful when you want to adjust a setting without typing an exact value.'],
    },
    enableLabMode: {
        ru: ['Режим безумца', 'Расширяет диапазон значений, которые можно вручную ввести в параметрах генерации. Сервис всё равно проверяет свои лимиты и может отклонить слишком большое значение.'],
        en: ['Mad Lab Mode', 'Widens the range of numbers you can enter manually in generation settings. Your provider still enforces its own limits and may reject out-of-range values.'],
    },
    show_swipe_num_all_messages: {
        ru: ['Номера вариантов ответа', 'Показывает счётчик вариантов у старых ответов тоже. Например, «2/3» означает, что сейчас открыт второй из трёх сохранённых вариантов.'],
        en: ['Swipe numbers for all messages', 'Shows the alternative reply counter on older messages too. For example, “2/3” means you are viewing the second of three saved replies.'],
    },
    hotswapEnabled: {
        ru: ['Быстрое переключение персонажей', 'Добавляет в раздел персонажей кнопки быстрого выбора ботов из избранного.'],
        en: ['Character hotswap', 'Adds shortcuts to favorited characters in the character management panel.'],
    },
    zoomed_avatar_magnification: {
        ru: ['Увеличение аватара при наведении', 'Сначала открой аватар из сообщения в чате. Затем наведи курсор на увеличенное изображение, чтобы рассмотреть его ближе.'],
        en: ['Avatar hover magnification', 'Open an avatar from a chat message, then hover over the enlarged image to see it in more detail.'],
    },
    bogus_folders: {
        ru: ['Ярлыки как папки', 'Показывает в библиотеке папки на основе ярлыков. В управлении ярлыками нужно отдельно отметить, какие из них должны стать папками.'],
        en: ['Tags as folders', 'Shows folders based on character tags. In tag management, mark each tag that should act as a folder.'],
    },
    aux_field: {
        ru: ['Подпись в списке персонажей', 'Выбирает, что показывать под именем персонажа в библиотеке — автора или версию карточки. Подпись появится, если это поле заполнено.'],
        en: ['Character list subheader', 'Chooses whether to show the author or card version under the character’s name in the library, when the selected field is filled in.'],
    },
    tag_import_setting: {
        ru: ['Импорт ярлыков из карточки', 'Определяет, какие ярлыки добавлять вместе с новой карточкой. «Существующие» берёт только ярлыки, которые уже есть в библиотеке. «Спросить» позволяет выбрать при импорте.'],
        en: ['Import card tags', 'Controls which tags are added when importing a character. “Existing” only uses tags already in your library. “Ask” lets you choose during import.'],
    },
    fuzzy_search_checkbox: {
        ru: ['Расширенный поиск персонажей', 'Ищет по полям карточки и допускает неточное совпадение. Помогает найти персонажа, если помнишь часть описания или сомневаешься в написании имени.'],
        en: ['Advanced character search', 'Searches character card fields using approximate matches. Useful if you remember part of a description or are unsure how the name is spelled.'],
    },
    prefer_character_prompt: {
        ru: ['Системный промпт из карточки', 'Если автор указал системный промпт в карточке, Tavern будет использовать его вместо общего. Этот текст задаёт модели правила поведения и стиль ответа.'],
        en: ['Prefer character card prompt', 'Uses the card’s system prompt in place of your global one when the card provides it. This text sets behavior and style for the model.'],
    },
    prefer_character_jailbreak: {
        ru: ['Инструкции из карточки после истории', 'Если в карточке есть дополнительные инструкции после истории чата, Tavern предпочтёт их общим. Например, автор может попросить модель заканчивать каждую реплику вопросом.'],
        en: ['Prefer character card instructions', 'Uses the card’s post-history instructions in place of your global ones when available. For example, a card can ask the model to end each reply with a question.'],
    },
    never_resize_avatars: {
        ru: ['Не обрезать и не уменьшать аватары', 'Сохраняет исходный размер загружаемого аватара. При включении Tavern пропускает окно обрезки изображения.'],
        en: ['Never resize avatars', 'Keeps uploaded avatars at their original dimensions and skips the image crop dialog.'],
    },
    spoiler_free_mode: {
        ru: ['Режим без спойлеров', 'Сворачивает описание персонажа и первое сообщение в редакторе карточки. Так можно открыть карточку, не прочитав заранее детали сюжета.'],
        en: ['Spoiler-free mode', 'Hides the description and first message in the character editor so you can open a card without reading story details in advance.'],
    },
    smooth_streaming: {
        ru: ['Плавное появление текста', 'Показывает поступающий ответ небольшими порциями, чтобы он появлялся равномерно. Ползунок ниже задаёт скорость показа.'],
        en: ['Smooth streaming', 'Reveals an incoming reply in small pieces so it appears more evenly. The slider below controls how quickly the text is displayed.'],
    },
    relaxed_api_urls: {
        ru: ['Свободный формат адреса KoboldAI', 'Сохраняет путь, который ты указал в адресе KoboldAI. Обычно Tavern заменяет его на /api. Это пригодится, если у сервера другой путь для подключения.'],
        en: ['Relaxed KoboldAI API URLs', 'Keeps the path you enter for KoboldAI. Tavern normally replaces it with /api. Useful when your server uses a different connection path.'],
    },
    world_import_dialog: {
        ru: ['Окно импорта лорбука', 'Предлагает импортировать лорбук, если он встроен в новую карточку персонажа. При выключении этой настройки Tavern показывает краткое уведомление.'],
        en: ['Lorebook import dialog', 'Offers to import a lorebook when it is embedded in a new character card. When this is off, Tavern shows a short notification.'],
    },
    movingUImode: {
        ru: ['Перемещаемые панели', 'На компьютере позволяет менять положение и размер некоторых панелей. На телефоне перетаскивание недоступно.'],
        en: ['Movable UI panels', 'Lets you rearrange and resize supported panels on desktop. Dragging is unavailable on phones.'],
    },
    enable_md_hotkeys: {
        ru: ['Горячие клавиши Markdown', 'Добавляет сочетания клавиш для оформления текста. Например, можно обернуть выделенные слова в знаки для жирного начертания.'],
        en: ['Markdown hotkeys', 'Adds keyboard shortcuts for text formatting. For example, you can wrap selected text in Markdown markers that make it bold.'],
    },
    example_messages_behavior: {
        ru: ['Примеры реплик из карточки', 'Примеры показывают модели, как говорит персонаж. При постепенном вытеснении Tavern убирает примеры по мере заполнения контекста. Ещё их можно включать всегда или пропускать.'],
        en: ['Example messages', 'Examples show the model how a character speaks. Gradual push-out drops examples as the context fills up. You can also keep or skip them entirely.'],
    },
    quick_impersonate: {
        ru: ['Написать реплику за меня', 'Показывает кнопку, которая просит модель предложить одну реплику от лица твоей персоны.'],
        en: ['Quick impersonate', 'Shows a button that asks the model to draft one message in your persona’s voice.'],
    },
    'swipes-checkbox': {
        ru: ['Варианты ответа', 'Добавляет стрелки у последнего ответа. С их помощью можно получить новый вариант и вернуться к предыдущим.'],
        en: ['Swipes', 'Adds arrows to the latest reply. Use them to generate an alternative and navigate between saved versions.'],
    },
    auto_fix_generated_markdown: {
        ru: ['Автоисправление Markdown', 'Пытается исправить разметку, которую модель оставила незаконченной. Например, помогает, если курсив начался со звёздочки, а второй звёздочки в ответе нет.'],
        en: ['Auto-fix Markdown', 'Tries to repair incomplete formatting from the model, for example when a reply opens italics with an asterisk and omits the closing one.'],
    },
    forbid_external_media: {
        ru: ['Запрет внешних изображений и медиа', 'Отключает подгрузку вложенных медиа по ссылкам на другие сайты. Например, ответ чата не загрузит картинку, которую модель вставила с чужого сайта.'],
        en: ['Forbid external media', 'Prevents chat messages from loading embedded media from other sites, such as an image a model links to on a third-party website.'],
    },
    encode_tags: {
        ru: ['HTML-теги в ответах', 'Позволяет Tavern отображать поддерживаемую HTML-разметку в сообщениях. Например, некоторые авторы карточек используют её для оформления приветствия.'],
        en: ['HTML tags in responses', 'Lets Tavern render supported HTML markup in messages. Some card authors use it to style greetings.'],
    },
    experimental_macro_engine: {
        ru: ['Экспериментальная обработка макросов', 'Переключает механизм подстановок вроде {{char}}, который вставляет имя персонажа. Новый механизм умеет обрабатывать вложенные макросы, но старые шаблоны стоит проверить.'],
        en: ['Experimental macro engine', 'Switches how placeholders such as {{char}} are resolved. The experimental engine handles nested macros, so check any older templates you rely on.'],
    },
    disable_group_trimming: {
        ru: ['Обрезка реплик в группе', 'При включении ответ одного бота может сохранить строки, которые он написал от лица других участников. Если хочешь, чтобы боты говорили каждый за себя, оставь настройку выключенной.'],
        en: ['Relax message trimming in groups', 'Lets a bot’s reply keep lines it wrote for other participants. Leave this off if each bot should speak only for itself.'],
    },
    console_log_prompts: {
        ru: ['Записывать промпты в консоль', 'Выводит текст запросов к модели в консоль браузера. Помогает проверить, какие инструкции, сведения о персонаже и реплики Tavern собрала в запрос.'],
        en: ['Log prompts to console', 'Logs model requests in the browser console. Use it to inspect the instructions, character details, and conversation text assembled for a request.'],
    },
    request_token_probabilities: {
        ru: ['Вероятности токенов', 'Запрашивает у сервиса оценки, с которыми модель выбирала части ответа. Они нужны для просмотра вариантов продолжения и доступны только у некоторых подключений.'],
        en: ['Request token probabilities', 'Asks the provider for the scores the model assigned to pieces of a reply. Use them to inspect possible alternatives on supported connections.'],
    },
    pin_styles: {
        ru: ['Закрепить стили приветствия', 'Сохраняет оформление из первого сообщения карточки, даже когда начало длинного чата выгружено с экрана.'],
        en: ['Pin greeting message styles', 'Keeps styling from the greeting active even when the beginning of a long chat is unloaded from the screen.'],
    },
    auto_swipe: {
        ru: ['Автоматическая смена ответа', 'Запрашивает другой вариант, если ответ слишком короткий или содержит заданные слова. Условия задаются ниже.'],
        en: ['Auto-swipe', 'Requests another reply when the current one is too short or contains specified words. Set the conditions below.'],
    },
    auto_continue_enabled: {
        ru: ['Автопродолжение', 'Может дописать ответ дополнительным запросом к модели. Параметр «Целевая длина» задаёт ориентир в токенах.'],
        en: ['Auto-continue', 'Can make another request to the model to extend a reply. The target length is a guideline measured in tokens.'],
    },
    stscript_autocomplete_showInAllMacroFields: {
        ru: ['Подсказки во всех полях с макросами', 'Автоматически предлагает подстановки вроде {{char}} во всех полях, где макросы поддерживаются. Иначе список доступен в расширенном редакторе или по Ctrl+Пробел.'],
        en: ['Autocomplete in all macro fields', 'Suggests placeholders such as {{char}} in every field that supports macros. Otherwise, use the expanded editor or press Ctrl+Space.'],
    },
    stscript_parser_flag_strict_escaping: {
        ru: ['Строгое экранирование в STscript', 'Позволяет поставить обратную косую черту перед разделителем или ещё одной косой чертой, чтобы STscript прочитал этот знак как часть обычного текста.'],
        en: ['Strict escaping in STscript', 'Lets you put a backslash before separators or another backslash so STscript treats that character as literal text.'],
    },
    stscript_parser_flag_replace_getvar: {
        ru: ['Буквальные значения переменных в STscript', 'Если в переменной записан текст вроде {{newline}}, команды {{getvar::}} и {{getglobalvar::}} вернут его как текст, без повторной подстановки макроса.'],
        en: ['Literal STscript variable values', 'If a variable contains text such as {{newline}}, {{getvar::}} and {{getglobalvar::}} return it as text without evaluating it as a macro.'],
    },
};

const settings = document.getElementById('user-settings-block');

for (const [key, descriptions] of Object.entries(controls)) {
    const control = settings?.querySelector('#' + key);
    const label = control?.labels?.[0] ?? control?.closest('label');
    if (!label) continue;

    const copy = descriptions[inRussian ? 'ru' : 'en'];
    if (label.getAttribute('data-i18n')?.startsWith('[title]')) {
        label.setAttribute('data-i18n', '');
    }
    label.title = copy[1];

    const oldIcon = label.querySelector('.fa-circle-exclamation');
    if (oldIcon?.classList.contains('tags_view')) {
        // Keep the existing shortcut to tag management available next to the help.
        oldIcon.classList.replace('fa-circle-exclamation', 'fa-folder-open');
        oldIcon.setAttribute('data-i18n', '');
        oldIcon.title = inRussian ? 'Управление ярлыками' : 'Manage tags';
        addHelpToLabel(label, copy);
    } else {
        addHelpToLabel(label, copy, oldIcon);
    }
}

for (const [id, ru, en] of [
    ['chat_truncation',
        ['Сообщений при открытии чата', 'Настраивает, сколько последних сообщений отображается сначала. Более старые можно подгрузить по мере прокрутки вверх. История остаётся сохранённой.'],
        ['Messages to load', 'Sets how many recent messages are displayed at first. Older messages can be loaded as you scroll upward. The saved history is kept.']],
    ['streaming_fps',
        ['Частота обновления текста', 'Как часто Tavern обновляет видимый текст, пока модель пишет ответ. Параметр влияет на показ текста в чате.'],
        ['Streaming update rate', 'Controls how often Tavern refreshes visible text while the model is writing. It affects how text is displayed in chat.']],
]) {
    const input = settings?.querySelector('#' + id);
    const heading = input?.parentElement.querySelector(':scope > small');
    const icon = heading?.querySelector('.fa-circle-info');
    if (icon) addHelpToLabel(heading, inRussian ? ru : en, icon);
}

for (const id of ['chat_width_slider', 'font_scale', 'blur_strength', 'shadow_width']) {
    settings?.querySelector('#' + id)?.parentElement.querySelector(':scope > small .fa-circle-info')?.remove();
}
