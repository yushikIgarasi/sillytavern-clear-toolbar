// Russian guide. Each scene owns its text, choices and optional Tavern control.
export const russianGuide = {
  "invite": {
    "title": "Силли",
    "text": "Привет! Я Силли, здешний кот. В Таверне можно переписываться с персонажами и вместе с ними придумывать истории. Хочешь, покажу, как всё устроено?",
    "choices": [
      [
        "Да, давай с самого начала",
        "start"
      ],
      [
        "У меня вопрос",
        "topics"
      ],
      [
        "Спасибо, я пока осмотрюсь",
        "decline"
      ]
    ],
    "face": "welcome"
  },
  "decline": {
    "title": "Я за стойкой",
    "text": "Ладно, я за стойкой. Если понадоблюсь, открой шестерёнку вверху. Под выбором языка ищи кнопку с лапкой. Хочешь, покажу, как она называется?",
    "choices": [
      [
        "Покажи кнопку",
        "where"
      ],
      [
        "Хочу задать вопрос",
        "topics"
      ],
      [
        "Закрыть",
        "@close"
      ]
    ],
    "face": "welcome"
  },
  "where": {
    "title": "Как меня позвать",
    "text": "Запомни лапку и надпись «Запустить помощника Силли». Нажмёшь её в настройках, и я вернусь. А пока можешь спокойно осмотреться.",
    "choices": [
      [
        "К списку тем",
        "@done"
      ],
      [
        "Закрыть",
        "@close"
      ]
    ],
    "panel": "user-settings-block",
    "target": "#clear-silly-guide-launch"
  },
  "topics": {
    "title": "Чем помочь?",
    "text": "Давай разберёмся вместе. Что ты хочешь сделать?",
    "choices": [
      [
        "Как начать разговор?",
        "start"
      ],
      [
        "Подключить ИИ",
        "ready"
      ],
      [
        "Разобраться с файлом",
        "file",
        "file-import"
      ],
      [
        "Выбрать и установить пресет",
        "preset",
        "sliders"
      ],
      [
        "Открыть библиотеку персонажей",
        "people",
        "comments"
      ],
      [
        "Понять, что пошло не так",
        "trouble",
        "wrench"
      ],
      [
        "Осмотреть Таверну",
        "tour",
        "compass"
      ],
      [
        "Как вернуться завтра?",
        "launch",
        "power-off"
      ],
      [
        "Гайды и полезные ссылки",
        "resources"
      ],
      [
        "Закрыть",
        "@close"
      ]
    ],
    "face": "welcome"
  },
  "start": {
    "title": "Первый разговор",
    "text": "Представь, что ты весь день плутаешь по лесу и под вечер наконец выходишь к придорожной таверне. За стойкой хозяйка, Грета.\n\nТы спрашиваешь, есть ли комната на ночь. А она тебе в ответ…\n\n— Есть одна. Только если сундук у кровати попросит есть, не корми. Я его уже кормила.\n\nВот так здесь и играют. Ты пишешь за себя, а за Грету отвечает ИИ. Давай подключим ИИ к Таверне.",
    "choices": [
      [
        "С чего начать?",
        "ready"
      ],
      [
        "Сначала покажи, где что",
        "orientation"
      ],
      [
        "А кто такая Грета?",
        "who"
      ],
      [
        "Я уже подключился",
        "check",
        "check"
      ]
    ]
  },
  "who": {
    "title": "А кто такая Грета?",
    "text": "Грету я только что придумал. А вот сундуку я бы и правда не доверял.\n\nЕсли хочешь, создадим для неё карточку. Туда запишем, кто она, как разговаривает и с чего началась ваша встреча. Таверна передаст всё это ИИ вместе с твоим сообщением, а он придумает ответ за Грету.",
    "choices": [
      [
        "Давай подключим ИИ",
        "ready"
      ],
      [
        "Хочу сначала создать Грету",
        "create"
      ],
      [
        "А кого ещё можно выбрать?",
        "people"
      ]
    ]
  },
  "ready": {
    "title": "Подключение",
    "text": "Давай выясним, откуда Таверна будет получать ответы. Если у тебя пока есть только сама Таверна, выбирай первый пункт. Если уже что-то подготовлено, начнём прямо с этого места.",
    "choices": [
      [
        "У меня пока только Таверна",
        "free"
      ],
      [
        "У меня есть аккаунт или ключ",
        "service"
      ],
      [
        "Мне дали адрес сервера",
        "address"
      ],
      [
        "Модель уже запускается на моём компьютере",
        "local"
      ],
      [
        "У меня файл или инструкция",
        "file"
      ],
      [
        "Что такое модель?",
        "whatModel"
      ],
      [
        "Я уже подключился, проверить связь",
        "check"
      ]
    ]
  },
  "whatModel": {
    "title": "Модель и персонаж",
    "text": "Модель — это ИИ, который пишет реплики персонажа. Его можно запустить на своём компьютере или пользоваться моделью через интернет. Во втором случае твои сообщения получит выбранный сервис.",
    "choices": [
      [
        "Сравнить способы запуска",
        "free"
      ],
      [
        "Выбрать подключение",
        "ready"
      ]
    ]
  },
  "free": {
    "title": "Как будем играть?",
    "text": "Для первой встречи с Гретой можно обойтись без оплаты. Если хочется выбирать из большего числа моделей, покажу и платные варианты. У тебя уже есть предпочтение?",
    "choices": [
      [
        "Хочу ролить бесплатно",
        "zero"
      ],
      [
        "Хочу ролить платно",
        "paid"
      ],
      [
        "Хочу запустить ИИ у себя",
        "localStart"
      ],
      [
        "Я с телефона",
        "mobileStart"
      ],
      [
        "Мне нужен Gemini",
        "googleStart"
      ]
    ]
  },
  "service": {
    "title": "Какой у тебя сервис?",
    "text": "На каком сайте у тебя аккаунт? Мне хватит названия. Если у тебя есть ключ, я покажу, куда его вставить. Сам ключ держи в секрете.",
    "choices": [
      [
        "OpenRouter",
        "router"
      ],
      [
        "Gemini",
        "gemini"
      ],
      [
        "OpenAI",
        "openai"
      ],
      [
        "NovelAI",
        "novel"
      ],
      [
        "AI Horde",
        "horde"
      ],
      [
        "Другой сервис",
        "other"
      ],
      [
        "Есть ещё адрес",
        "address"
      ],
      [
        "Что за ключ?",
        "keyInfo"
      ],
      [
        "Есть только аккаунт, что дальше?",
        "account"
      ]
    ]
  },
  "keyInfo": {
    "title": "Что такое API?",
    "text": "Когда ты пишешь герою «Привет», Таверна передаёт твою реплику сервису и получает от него ответ. Такой способ связи называется API. Ключ даёт доступ к сервису от твоего имени. Храни его как пароль.",
    "choices": [
      [
        "Я знаю свой сервис",
        "service"
      ],
      [
        "Хочу попробовать без регистрации",
        "guest"
      ],
      [
        "Что такое модель?",
        "whatModel"
      ]
    ]
  },
  "address": {
    "title": "Какой тип подключения?",
    "text": "Посмотри, что написано рядом со ссылкой. Нам нужен адрес, по которому Таверна сможет отправлять сообщения. Обычно его подписывают «Base URL» или «API URL». Какой вариант указан в инструкции?",
    "choices": [
      [
        "Chat Completion",
        "custom"
      ],
      [
        "Text Completion",
        "text"
      ],
      [
        "Знаю программу",
        "local"
      ],
      [
        "В чём разница?",
        "difference"
      ],
      [
        "Reverse Proxy",
        "proxy"
      ],
      [
        "У меня просто ссылка",
        "urlHelp"
      ]
    ]
  },
  "difference": {
    "title": "Чат или текст",
    "text": "В режиме Chat Completion Таверна передаёт реплики по отдельности, с именами ролей. В Text Completion она собирает их в один текст, а модель его продолжает. Для начала выбери вариант, который указал автор инструкции.",
    "choices": [
      [
        "Chat Completion",
        "custom"
      ],
      [
        "Text Completion",
        "text"
      ],
      [
        "К сервисам",
        "service"
      ]
    ]
  },
  "proxy": {
    "title": "Чужой сервер",
    "text": "Посредник, указанный в Reverse Proxy, сможет получать текст переписки. Если ты не знаешь, кто им управляет, лучше подключиться прямо к сервису. Показать как?",
    "choices": [
      [
        "Напрямую к сервису",
        "service"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ]
  },
  "horde": {
    "title": "AI Horde",
    "text": "Открой «Подключение» — это розетка вверху. В списке «API» выбери AI Horde. Так Таверна узнает, куда отправить твою реплику.",
    "choices": [
      [
        "Выбран AI Horde",
        "hordeKey"
      ],
      [
        "Не вижу нужного пункта",
        "routeHelp"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#main_api",
    "route": {
      "type": "koboldhorde",
      "source": null
    }
  },
  "hordeKey": {
    "title": "Ключ AI Horde",
    "text": "Под списком найди поле «API-ключ». Это пропуск в сервис. У AI Horde есть гостевой — десять нулей. Скопируй 0000000000 и вставь в это поле. Если у тебя есть личный ключ Horde, подойдёт и он.",
    "choices": [
      [
        "Ключ на месте",
        "hordeSave"
      ],
      [
        "Как получить свой?",
        "hordeAccount"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#horde_api_key",
    "requiresRoute": "horde"
  },
  "hordeAccount": {
    "title": "Аккаунт AI Horde",
    "text": "Открой сайт AI Horde и зарегистрируйся. Когда сайт покажет твой ключ, сохрани его в надёжном месте. Потом возвращайся сюда, я подожду.",
    "choices": [
      [
        "Вернуться к полю ключа",
        "hordeKey"
      ]
    ],
    "link": [
      "Сайт AI Horde",
      "https://aihorde.net/"
    ]
  },
  "hordeSave": {
    "title": "Сохранить ключ",
    "text": "Теперь нажми маленькую розетку справа от поля с ключом. Под списком моделей появится статус подключения. Что там написано?",
    "choices": [
      [
        "Открыть список моделей",
        "hordeModels"
      ],
      [
        "Нет соединения",
        "hordeOffline"
      ],
      [
        "Появилась ошибка",
        "trouble"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#horde_api_key_button",
    "requiresRoute": "horde"
  },
  "hordeOffline": {
    "title": "Подключение к Horde",
    "text": "Давай сверим, что в списке «API» стоит AI Horde. Если входишь как гость, проверь, что в поле ровно десять нулей без пробелов. Ещё раз нажми розетку рядом с полем.",
    "choices": [
      [
        "Получилось",
        "hordeModels"
      ],
      [
        "Всё ещё нет связи",
        "offline"
      ],
      [
        "Выбрать другой сервис",
        "service"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#horde_api_key_button",
    "requiresRoute": "horde"
  },
  "hordeModels": {
    "title": "Модели Horde",
    "text": "Открой список «Модели» и выбери хотя бы одну. Можно отметить несколько, чтобы запрос приняла та, которая освободится раньше.",
    "choices": [
      [
        "Выбрал, можно продолжать",
        "@chat"
      ],
      [
        "Доступна только одна",
        "one"
      ],
      [
        "Список пуст",
        "emptyHorde"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#horde_model",
    "requiresRoute": "horde"
  },
  "one": {
    "title": "Одна модель",
    "text": "Выбери доступную модель в списке. Если она занята, ответа придётся подождать.",
    "choices": [
      [
        "Модель выбрана",
        "@chat"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#horde_model",
    "requiresRoute": "horde"
  },
  "router": {
    "title": "OpenRouter",
    "text": "OpenRouter даёт доступ к разным моделям через один аккаунт. Для обычной переписки выбери Chat Completion. Если у тебя есть инструкция, где указан Text Completion, выбери его.",
    "choices": [
      [
        "Chat Completion",
        "routerChat"
      ],
      [
        "Text Completion",
        "routerText"
      ]
    ]
  },
  "routerChat": {
    "title": "OpenRouter",
    "text": "Открой розетку вверху. В списке «API» выбери Chat Completion. Ниже появится список источников. Найди в нём OpenRouter.",
    "choices": [
      [
        "Вижу OpenRouter",
        "routerLogin"
      ],
      [
        "Не вижу нужного пункта",
        "routeHelp"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#main_api",
    "route": {
      "type": "openai",
      "source": "openrouter"
    }
  },
  "routerText": {
    "title": "OpenRouter",
    "text": "У розетки в списке «API» выбери Text Completion. Под ним откроется ещё один список. Там нам нужен OpenRouter.",
    "choices": [
      [
        "Выбрал OpenRouter",
        "routerLogin"
      ],
      [
        "Не вижу нужного пункта",
        "routeHelp"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#main_api",
    "route": {
      "type": "textgenerationwebui",
      "source": "openrouter"
    }
  },
  "routerLogin": {
    "title": "Вход в OpenRouter",
    "text": "Вижу, с выбором сервиса разобрались. Теперь нажми «Авторизоваться». Откроется OpenRouter, где можно войти и разрешить Таверне доступ. Если ключ у тебя уже есть, покажу, куда его вставить.",
    "choices": [
      [
        "Я вернулся после входа",
        "routerModel"
      ],
      [
        "Хочу ввести ключ вручную",
        "routerKey"
      ],
      [
        "Не получается войти",
        "routerHelp"
      ]
    ],
    "panel": "rm_api_block",
    "target": ".openrouter_authorize",
    "link": [
      "Ключи OpenRouter",
      "https://openrouter.ai/settings/keys"
    ]
  },
  "routerKey": {
    "title": "Ключ OpenRouter",
    "text": "Скопируй ключ из своего кабинета OpenRouter и вставь в поле «API-ключ» в Таверне. Если ключа ещё нет, открой «Создать ключ» и вернись сюда, когда он будет готов.",
    "choices": [
      [
        "Ключ на месте",
        "routerModel"
      ],
      [
        "Не получается создать ключ",
        "keyHelp"
      ]
    ],
    "panel": "rm_api_block",
    "target": ".api_key_openrouter",
    "link": [
      "Создать ключ",
      "https://openrouter.ai/settings/keys"
    ]
  },
  "routerModel": {
    "title": "Выбор модели",
    "text": "Нажми «Подключиться» и открой список моделей OpenRouter. Для бесплатной пробы поищи :free в конце названия и проверь условия. Выбери одну из доступных моделей.",
    "choices": [
      [
        "Модель выбрана",
        "check"
      ],
      [
        "Список пуст",
        "emptyService"
      ],
      [
        "Нет соединения",
        "offline"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#model_openrouter_select, #openrouter_model",
    "link": [
      "Модели OpenRouter",
      "https://openrouter.ai/models"
    ]
  },
  "gemini": {
    "title": "Gemini",
    "text": "У Google есть несколько способов подключить Gemini. У тебя открыт Google AI Studio или проект в Google Cloud с Vertex AI? Если пока пользуешься только чатом Gemini, начнём с AI Studio.",
    "choices": [
      [
        "Есть только аккаунт Google",
        "googleStart"
      ],
      [
        "Google AI Studio",
        "studio"
      ],
      [
        "Google Vertex AI",
        "vertex"
      ]
    ]
  },
  "studio": {
    "title": "Google AI Studio",
    "text": "Нажми на розетку вверху и выбери Chat Completion в списке «API». Во втором списке найди Google AI Studio. Так Таверна узнает, куда отправлять сообщения.",
    "choices": [
      [
        "Дальше",
        "studioKey"
      ],
      [
        "Не вижу нужного пункта",
        "routeHelp"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#main_api",
    "route": {
      "type": "openai",
      "source": "makersuite"
    },
    "link": [
      "Подключение Gemini · пост в Telegram",
      "https://t.me/glypa_taverna/24"
    ]
  },
  "studioKey": {
    "title": "Ключ Gemini",
    "text": "Вставь скопированный ключ в поле ключа Google AI Studio под розеткой. Если здесь уже сохранён ключ, повторно вводить его не нужно. Дальше выберем модель и проверим её коротким запросом.",
    "choices": [
      [
        "К выбору модели",
        "model"
      ],
      [
        "Где взять ключ?",
        "googleStart"
      ],
      [
        "Не вижу поля",
        "keyHelp"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#api_key_makersuite",
    "link": [
      "Ключи Google AI Studio",
      "https://aistudio.google.com/apikey"
    ]
  },
  "vertex": {
    "title": "Google Vertex AI",
    "text": "Открой розетку и выбери Chat Completion. В списке источников найди Google Vertex AI. Дальше я помогу выбрать способ входа.",
    "choices": [
      [
        "Дальше",
        "vertexMode"
      ],
      [
        "Не вижу нужного пункта",
        "routeHelp"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#main_api",
    "route": {
      "type": "openai",
      "source": "vertexai"
    }
  },
  "vertexMode": {
    "title": "Как войти в Vertex AI?",
    "text": "В поле Authentication Mode укажи, как ты получил доступ к проекту. Для ключа Express выбери Express Mode. Если у тебя файл JSON с данными сервисного аккаунта, пойдём вторым путём.",
    "choices": [
      [
        "Express Mode",
        "express"
      ],
      [
        "Сервисный аккаунт",
        "vertexFull"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#vertexai_auth_mode"
  },
  "express": {
    "title": "Express Mode",
    "text": "Вставь свой ключ Vertex в поле API-ключа. Если Таверна просит Project ID, скопируй его из настроек того проекта, для которого выдан ключ.",
    "choices": [
      [
        "Дальше",
        "region"
      ],
      [
        "У меня нет этих данных",
        "missing"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#api_key_vertexai, #vertexai_auth_mode"
  },
  "vertexFull": {
    "title": "Сервисный аккаунт",
    "text": "Выбери Full Version. Открой JSON сервисного аккаунта и скопируй его содержимое в поле для сервисного аккаунта в доверенной Таверне. Внутри есть секретный ключ, так что держи файл при себе.",
    "choices": [
      [
        "Дальше",
        "region"
      ],
      [
        "У меня нет этих данных",
        "missing"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#vertexai_service_account_json, #vertexai_auth_mode"
  },
  "region": {
    "title": "Регион Vertex AI",
    "text": "Осталось выбрать регион. Загляни в настройки проекта и найди тот же регион в списке Таверны. От него зависит, какие модели ты сможешь выбрать.",
    "choices": [
      [
        "Дальше",
        "model"
      ],
      [
        "У меня нет этих данных",
        "missing"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#vertexai_region"
  },
  "openai": {
    "title": "OpenAI",
    "text": "Вверху нажми на розетку. Сначала выбери Chat Completion в списке «API», затем OpenAI в списке источников.",
    "choices": [
      [
        "Дальше",
        "openaiKey"
      ],
      [
        "Не вижу нужного пункта",
        "routeHelp"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#main_api",
    "route": {
      "type": "openai",
      "source": "openai"
    }
  },
  "openaiKey": {
    "title": "Ключ OpenAI",
    "text": "На платформе OpenAI открой API Keys и выбери свой проект. Создай ключ и вставь его в поле OpenAI в Таверне. Прежде чем отправлять сообщение, проверь, как оплачиваются запросы в этом проекте.",
    "choices": [
      [
        "Выбрать модель",
        "model"
      ],
      [
        "Есть ChatGPT Plus",
        "plus"
      ],
      [
        "Не получается",
        "keyHelp"
      ],
      [
        "У меня нет этих данных",
        "missing"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#api_key_openai",
    "link": [
      "Ключи OpenAI",
      "https://platform.openai.com/api-keys"
    ]
  },
  "plus": {
    "title": "Подписка ChatGPT",
    "text": "Понимаю, ты уже платишь за ChatGPT. У Таверны другой способ доступа к OpenAI, через API. Его оплачивают отдельно. Хочешь вернуться к ключу или попробовать бесплатный вариант?",
    "choices": [
      [
        "Вернуться к ключу",
        "openaiKey"
      ],
      [
        "Попробовать Horde",
        "guest"
      ]
    ],
    "link": [
      "Подробнее об оплате",
      "https://help.openai.com/en/articles/9039756"
    ]
  },
  "novel": {
    "title": "NovelAI",
    "text": "Открой розетку и выбери NovelAI в списке «API». Рядом появится поле для ключа. Покажу, где его найти.",
    "choices": [
      [
        "Дальше",
        "novelKey"
      ],
      [
        "Не вижу нужного пункта",
        "routeHelp"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#main_api",
    "route": {
      "type": "novel",
      "source": null
    }
  },
  "novelKey": {
    "title": "Токен NovelAI",
    "text": "В NovelAI нажми шестерёнку, открой Account и выбери Get Persistent API Token. Скопируй полученный код в поле «API-ключ для NovelAI» в Таверне.",
    "choices": [
      [
        "Выбрать модель",
        "model"
      ],
      [
        "Not eligible",
        "novelLimit"
      ],
      [
        "У меня нет этих данных",
        "missing"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#api_key_novel",
    "link": [
      "Сайт NovelAI",
      "https://novelai.net/"
    ]
  },
  "novelLimit": {
    "title": "Модель недоступна",
    "text": "Похоже, аккаунту сейчас недоступна эта модель. Посмотри, какие модели входят в твой тариф и остались ли пробные запросы. Попробуем выбрать другую?",
    "choices": [
      [
        "Выбрать другую",
        "model"
      ],
      [
        "Не получается",
        "modelsHelp"
      ]
    ]
  },
  "other": {
    "title": "Другой сервис",
    "text": "Здесь важно, кто выдал ключ. Скажем, если ты хочешь поговорить с Claude, а ключ получил на OpenRouter, выбирай OpenRouter. Какой у тебя сервис?",
    "choices": [
      [
        "Сервис из списка",
        "listed"
      ],
      [
        "Azure OpenAI",
        "azure"
      ],
      [
        "Cloudflare",
        "cloud"
      ],
      [
        "OpenRouter",
        "router"
      ],
      [
        "Нет в списке",
        "address"
      ]
    ]
  },
  "listed": {
    "title": "Выбери источник",
    "text": "Выбери Chat Completion в списке «API» под розеткой. Затем найди во втором списке название сайта, который выдал тебе ключ.",
    "choices": [
      [
        "Дальше",
        "serviceKey"
      ],
      [
        "Не вижу нужного пункта",
        "routeHelp"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#main_api",
    "route": {
      "type": "openai",
      "source": "*"
    }
  },
  "serviceKey": {
    "title": "Ключ сервиса",
    "text": "Скопируй ключ из кабинета сервиса в его поле в Таверне и нажми «Подключиться». Когда появится список моделей, выберем одну для первой беседы.",
    "choices": [
      [
        "К моделям",
        "model"
      ],
      [
        "Не получается",
        "keyHelp"
      ],
      [
        "У меня нет этих данных",
        "missing"
      ]
    ],
    "panel": "rm_api_block",
    "target": "input[id^=\"api_key_\"], #horde_api_key"
  },
  "azure": {
    "title": "Azure OpenAI",
    "text": "В настройках под розеткой выбери Chat Completion, а затем Azure OpenAI. Открой рядом страницу своего ресурса Azure, она сейчас пригодится.",
    "choices": [
      [
        "Дальше",
        "azureData"
      ],
      [
        "Не вижу нужного пункта",
        "routeHelp"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#main_api",
    "route": {
      "type": "openai",
      "source": "azure_openai"
    }
  },
  "azureData": {
    "title": "Ресурс Azure",
    "text": "Перенеси из Azure адрес ресурса, ключ и имя развёртывания. Последнее ищи под надписью Deployment name. Оно может отличаться от названия самой модели.",
    "choices": [
      [
        "К проверке",
        "connect"
      ],
      [
        "Не получается",
        "keyHelp"
      ],
      [
        "У меня нет этих данных",
        "missing"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#azure_base_url"
  },
  "cloud": {
    "title": "Cloudflare Workers AI",
    "text": "Открой розетку. Выбери Chat Completion и найди в списке источников Cloudflare Workers AI. Теперь понадобятся данные твоего аккаунта Cloudflare.",
    "choices": [
      [
        "Дальше",
        "cloudData"
      ],
      [
        "Не вижу нужного пункта",
        "routeHelp"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#main_api",
    "route": {
      "type": "openai",
      "source": "workers_ai"
    }
  },
  "cloudData": {
    "title": "Аккаунт Cloudflare",
    "text": "Загляни в кабинет Cloudflare. Скопируй оттуда Account ID и ключ для этого же аккаунта в соответствующие поля Таверны.",
    "choices": [
      [
        "Дальше",
        "model"
      ],
      [
        "У меня нет этих данных",
        "missing"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#api_key_workers_ai"
  },
  "custom": {
    "title": "Свой адрес",
    "text": "Нажми на розетку, выбери Chat Completion и найди в источниках пункт Custom. Так мы сможем вписать адрес вручную.",
    "choices": [
      [
        "Дальше",
        "base"
      ],
      [
        "Не вижу нужного пункта",
        "routeHelp"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#main_api",
    "route": {
      "type": "openai",
      "source": "custom"
    }
  },
  "base": {
    "title": "Адрес API",
    "text": "Скопируй в поле адреса строку из инструкции с пометкой Base URL. Если в конце стоит /v1, сохрани эту часть. Когда дана только ссылка на /chat/completions, уточни базовый адрес у автора инструкции.",
    "choices": [
      [
        "Дальше",
        "customKey"
      ],
      [
        "Не получается",
        "urlProblem"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#custom_api_url_text"
  },
  "customKey": {
    "title": "Доступ к серверу",
    "text": "Проверь, кому принадлежит этот адрес. Туда будет уходить переписка. Если сервер просит ключ, используй ключ, который тебе выдали именно для него.",
    "choices": [
      [
        "Адрес и доступ готовы",
        "customModel"
      ],
      [
        "Я запутался",
        "keyHelp"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#api_key_custom"
  },
  "customModel": {
    "title": "Своя модель",
    "text": "Нажми «Подключиться». Если сервер прислал список моделей, выбери одну из них. Иногда нужно вручную вписать Model ID. Это точное название модели из инструкции.",
    "choices": [
      [
        "К проверке",
        "check"
      ],
      [
        "Не получается",
        "modelsHelp"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#custom_model_id, #model_custom_select, #api_button_openai"
  },
  "local": {
    "title": "Модель на компьютере",
    "text": "Какая программа у тебя открыта? Выбери её, и я подскажу, что поставить под розеткой в Таверне.",
    "choices": [
      [
        "Пока скачал только файл .gguf",
        "gguf"
      ],
      [
        "KoboldCpp",
        "cpp"
      ],
      [
        "KoboldAI Classic",
        "classic"
      ],
      [
        "Ollama",
        "ollama"
      ],
      [
        "LM Studio",
        "lm"
      ],
      [
        "Другая",
        "text"
      ],
      [
        "Я с телефона",
        "phone"
      ],
      [
        "Пока ничего не установлено",
        "localStart"
      ]
    ]
  },
  "gguf": {
    "title": "Первый запуск GGUF",
    "text": "В файле GGUF хранится сама модель. Открой его, например, в KoboldCpp и запусти модель. Когда программа закончит загрузку, она покажет адрес, по которому к ней можно подключиться.",
    "choices": [
      [
        "Адрес есть",
        "cpp"
      ],
      [
        "К программам",
        "local"
      ],
      [
        "У меня нет программы для запуска",
        "useGGUF"
      ]
    ],
    "link": [
      "Гайд по локальным моделям",
      "https://docs.sillytavern.app/usage/how-to-use-a-self-hosted-model/"
    ]
  },
  "cpp": {
    "title": "KoboldCpp",
    "text": "В разделе с розеткой выбери Text Completion, а во втором списке KoboldCpp. Держи под рукой окно, где запущена модель.",
    "choices": [
      [
        "Дальше",
        "cppUrl"
      ],
      [
        "Не вижу нужного пункта",
        "routeHelp"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#main_api",
    "route": {
      "type": "textgenerationwebui",
      "source": "koboldcpp"
    }
  },
  "cppUrl": {
    "title": "Адрес KoboldCpp",
    "text": "Скопируй адрес из окна KoboldCpp в подсвеченное поле. Если Таверна работает на том же компьютере, адрес может выглядеть так — http://127.0.0.1:5001. У тебя цифры могут отличаться.",
    "choices": [
      [
        "Дальше",
        "connect"
      ],
      [
        "Где взять адрес?",
        "urlProblem"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#koboldcpp_api_url_text"
  },
  "classic": {
    "title": "KoboldAI Classic",
    "text": "Под розеткой открой список «API» и выбери KoboldAI Classic. Дальше понадобится адрес из программы, где работает модель.",
    "choices": [
      [
        "Дальше",
        "classicUrl"
      ],
      [
        "Не вижу нужного пункта",
        "routeHelp"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#main_api",
    "route": {
      "type": "kobold",
      "source": null
    }
  },
  "classicUrl": {
    "title": "Адрес KoboldAI",
    "text": "В окне KoboldAI найди адрес API и вставь его в поле «URL-адрес API». Оставь программу открытой, пока мы переписываемся с героем.",
    "choices": [
      [
        "Дальше",
        "connect"
      ],
      [
        "Где взять адрес?",
        "urlProblem"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#api_url_text"
  },
  "ollama": {
    "title": "Ollama",
    "text": "В списке «API» под розеткой выбери Text Completion, а ниже Ollama. Сейчас укажем Таверне, где искать твои модели.",
    "choices": [
      [
        "Дальше",
        "ollamaUrl"
      ],
      [
        "Не вижу нужного пункта",
        "routeHelp"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#main_api",
    "route": {
      "type": "textgenerationwebui",
      "source": "ollama"
    }
  },
  "ollamaUrl": {
    "title": "Сервер Ollama",
    "text": "Убедись, что Ollama запущена и ты уже скачал хотя бы одну модель. Вставь адрес сервера Ollama и нажми «Подключиться». Что получилось?",
    "choices": [
      [
        "Выбрать модель",
        "model"
      ],
      [
        "Не получается",
        "urlProblem"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#ollama_api_url_text"
  },
  "lm": {
    "title": "LM Studio",
    "text": "Запусти сервер в LM Studio и скопируй адрес, который он покажет. Для первого разговора можешь выбрать Chat Completion. Если в инструкции указан Text Completion, выбери его.",
    "choices": [
      [
        "Chat Completion — показать адрес и поля",
        "lmAddress"
      ],
      [
        "Text Completion",
        "generic"
      ],
      [
        "Как запустить сервер?",
        "startServer"
      ],
      [
        "У меня ещё нет модели",
        "discover"
      ]
    ]
  },
  "phone": {
    "title": "Где запущена Таверна?",
    "text": "Ты можешь читать чат на телефоне, пока сама Таверна работает на компьютере. Адрес модели должен открываться с того устройства, где запущена Таверна. У тебя уже есть этот адрес?",
    "choices": [
      [
        "К программам",
        "local"
      ],
      [
        "У меня есть URL",
        "address"
      ],
      [
        "У меня только телефон",
        "mobileStart"
      ]
    ]
  },
  "generic": {
    "title": "Generic",
    "text": "В списке «API» выбери Text Completion. В следующем списке укажи Generic. Появится поле, куда можно вставить адрес сервера.",
    "choices": [
      [
        "Дальше",
        "server"
      ],
      [
        "Не вижу нужного пункта",
        "routeHelp"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#main_api",
    "route": {
      "type": "textgenerationwebui",
      "source": "generic"
    }
  },
  "text": {
    "title": "Text Completion",
    "text": "Под розеткой выбери Text Completion. Открой второй список и найди название программы или сервиса из своей инструкции.",
    "choices": [
      [
        "Дальше",
        "textOptions"
      ],
      [
        "Не вижу нужного пункта",
        "routeHelp"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#main_api",
    "route": {
      "type": "textgenerationwebui",
      "source": "*"
    }
  },
  "textOptions": {
    "title": "Что дал сервис?",
    "text": "Посмотрим, что у тебя под рукой. Длинная строка с http в начале обычно ведёт на сервер. Если тебе выдали секретный код для входа, это ключ. Что у тебя есть?",
    "choices": [
      [
        "Адрес сервера",
        "server"
      ],
      [
        "Ключ сервиса",
        "serviceKey"
      ],
      [
        "Нужен шаблон",
        "templates"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#textgen_type"
  },
  "server": {
    "title": "Сервер модели",
    "text": "Вставь адрес из программы или инструкции в поле URL. Если сервер запущен у тебя, оставь его окно открытым до конца разговора. Теперь попробуем подключиться.",
    "choices": [
      [
        "К проверке",
        "connect"
      ],
      [
        "Не получается",
        "urlProblem"
      ]
    ],
    "panel": "rm_api_block",
    "target": "input[data-server-history], #generic_api_url_text"
  },
  "model": {
    "title": "Выбор модели",
    "text": "Открой список моделей. Для начала хватит одной, доступной твоему аккаунту. Если список пока пуст, нажми «Подключиться» и открой его ещё раз.",
    "choices": [
      [
        "Выбрал модель",
        "connect"
      ],
      [
        "Список по-прежнему пуст",
        "empty"
      ]
    ],
    "panel": "rm_api_block",
    "target": "select[id^=\"model_\"], #horde_model, #openrouter_model, #ollama_model, #custom_model_id, select[id$=\"_model\"]"
  },
  "connect": {
    "title": "Проверим связь",
    "text": "Посмотри, что написано под кнопкой «Подключиться». Если ты ещё её не нажимал, нажми сейчас и дождись, пока надпись изменится.",
    "choices": [
      [
        "Посмотреть результат",
        "check"
      ],
      [
        "Появилась ошибка",
        "trouble"
      ]
    ],
    "panel": "rm_api_block",
    "target": ".api_button, #horde_api_key_button",
    "face": "checking"
  },
  "check": {
    "title": "Что со связью?",
    "text": "Под розеткой, рядом с кнопкой подключения, есть надпись о состоянии связи. Что там сейчас?",
    "choices": [
      [
        "Есть соединение",
        "online"
      ],
      [
        "Сохранился только ключ",
        "test"
      ],
      [
        "Персонаж уже ответил",
        "end"
      ],
      [
        "Нет соединения",
        "offline"
      ],
      [
        "Я ещё не подключался",
        "ready"
      ]
    ],
    "panel": "rm_api_block",
    "target": ".api_button, #horde_api_key_button",
    "face": "checking"
  },
  "online": {
    "title": "Связь есть!",
    "text": "Таверна видит подключение. Давай проверим, приходит ли ответ. Потом можно выбрать стиль переписки и заглянуть к Грете.",
    "choices": [
      [
        "Проверить ответ",
        "test"
      ],
      [
        "Выбрать пресет",
        "preset"
      ],
      [
        "Сразу к персонажам",
        "people"
      ],
      [
        "Нет соединения",
        "offline"
      ]
    ],
    "face": "happy"
  },
  "test": {
    "title": "Пробное сообщение",
    "text": "Нажми «Тестовое сообщение» под розеткой. Таверна отправит короткий запрос. На платной модели он может стоить денег. Дождись уведомления о результате. В разговоре с персонажем этот тест не появится.",
    "choices": [
      [
        "Тест прошёл",
        "tested"
      ],
      [
        "Нет кнопки теста",
        "@chat"
      ],
      [
        "Появилась ошибка",
        "trouble"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#test_api_button",
    "face": "checking"
  },
  "file": {
    "title": "Что за файл?",
    "text": "Давай посмотрим, что тебе прислали. Обычно автор пишет рядом со ссылкой, для чего нужен файл. Узнаёшь что-нибудь из списка?",
    "choices": [
      [
        "Пресет не загружается",
        "badPreset"
      ],
      [
        "Файл не виден при выборе",
        "pickFile"
      ],
      [
        "Пресет",
        "preset",
        "sliders"
      ],
      [
        "Шаблон",
        "templates",
        "scroll"
      ],
      [
        "Карточка персонажа",
        "import",
        "address-card"
      ],
      [
        "Лорбук",
        "lore",
        "book-open"
      ],
      [
        "Профиль подключения",
        "profile",
        "plug"
      ],
      [
        "Архив с несколькими файлами",
        "pack",
        "file-zipper"
      ],
      [
        "Вижу только имя файла",
        "unknown"
      ],
      [
        "У меня только инструкция",
        "guide"
      ],
      [
        "Файл заканчивается на .gguf",
        "gguf"
      ]
    ]
  },
  "unknown": {
    "title": "Подсказка в описании",
    "text": "По одному расширению .json легко ошибиться. Поищи в описании загрузки слова Character Card для персонажа, World Info для лорбука или Preset для настроек ответа. Если описания нет, можно пока выбрать героя из библиотеки.",
    "choices": [
      [
        "К файлам",
        "file"
      ],
      [
        "К персонажам",
        "people"
      ]
    ]
  },
  "preset": {
    "title": "Зачем нужен пресет?",
    "text": "Для первого разговора хватит стандартных настроек. Если хочешь попробовать авторский пресет, сначала посмотри, для какой модели он сделан. Даже две версии одного пресета могут дать одной и той же Грете совершенно разный характер.",
    "choices": [
      [
        "Оставить стандартный",
        "@chat"
      ],
      [
        "Подбери мне пресет",
        "styles"
      ],
      [
        "Где взять пресет?",
        "presetFind"
      ],
      [
        "Есть файл JSON",
        "presetType"
      ],
      [
        "Есть архив с файлами",
        "pack"
      ],
      [
        "Чем пресет отличается от шаблона?",
        "presetVsTemplate"
      ]
    ]
  },
  "presetType": {
    "title": "Для какой модели?",
    "text": "Посмотри, для какой модели и какого типа API автор сделал пресет. Сравни тип с тем, что выбрано под розеткой. Даже у одного сервиса для Chat Completion и Text Completion могут понадобиться разные файлы.",
    "choices": [
      [
        "Тип подходит",
        "backup"
      ],
      [
        "Выбрать другое подключение",
        "ready"
      ],
      [
        "Не знаю тип",
        "identifyPreset"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#main_api"
  },
  "backup": {
    "title": "Сохраним прежний вариант",
    "text": "На всякий случай запомни название выбранного пресета. Если ты уже что-то в нём менял, нажми «Экспорт» и сохрани копию. Так будет куда вернуться.",
    "choices": [
      [
        "Можно загружать",
        "presetImport"
      ]
    ],
    "panel": "left-nav-panel",
    "target": "select[id^=\"settings_preset\"]"
  },
  "presetImport": {
    "title": "Импорт пресета",
    "text": "В разделе со значком ползунков найди значок импорта рядом с пресетами. Нажми «Импортировать пресет» и выбери скачанный файл. Если Таверна предлагает заменить одноимённый пресет, проверь, есть ли у тебя копия старого.",
    "choices": [
      [
        "Импорт прошёл",
        "afterImport"
      ],
      [
        "Файл не принимается",
        "badPreset"
      ]
    ],
    "panel": "left-nav-panel",
    "target": "#import_oai_preset, [data-preset-manager-import]"
  },
  "afterImport": {
    "title": "Проверим название",
    "text": "Проверь название в списке над ползунками. Совпадает с тем, что ты скачал? Иногда автор ещё просит включить отдельные блоки или добавить лорбук. Если таких указаний нет, можно выбирать героя.",
    "choices": [
      [
        "Есть ещё шаги",
        "pack"
      ],
      [
        "Дальше в чат",
        "@chat"
      ],
      [
        "Инструкции нет",
        "noGuide"
      ],
      [
        "Как сравнить версии?",
        "comparePresets"
      ]
    ],
    "panel": "left-nav-panel",
    "target": "select[id^=\"settings_preset\"]"
  },
  "badPreset": {
    "title": "Проверим файл",
    "text": "Файл не загрузился. Посмотри, как его назвал автор. Пресет ответа загружают под ползунками, шаблоны Context и Instruct — под свитком. Если скачался архив ZIP, распакуй его и выбери нужный файл внутри.",
    "choices": [
      [
        "Файл не виден при выборе",
        "pickFile"
      ],
      [
        "К типу API",
        "presetType"
      ],
      [
        "Разобрать архив",
        "pack"
      ],
      [
        "Как проверить файл?",
        "identifyPreset"
      ]
    ]
  },
  "templates": {
    "title": "Шаблоны",
    "text": "Шаблон задаёт, как Таверна соберёт историю и инструкции перед отправкой модели. Сверься с названием в описании файла. Какое из этих ты видишь?",
    "choices": [
      [
        "Context Template",
        "contextFile"
      ],
      [
        "Instruct",
        "instructFile"
      ],
      [
        "System Prompt",
        "systemFile"
      ],
      [
        "У меня Chat Completion",
        "blocks"
      ],
      [
        "Не знаю, какой шаблон",
        "unknown"
      ]
    ]
  },
  "contextFile": {
    "title": "Шаблон контекста",
    "text": "В «Шаблонах» нажми кнопку импорта вверху и выбери файл. Перед подтверждением проверь, что в списке есть Context Template. Он задаёт порядок частей истории.",
    "choices": [
      [
        "К списку",
        "context"
      ],
      [
        "Пункт недоступен",
        "templateHelp"
      ]
    ],
    "panel": "AdvancedFormatting",
    "target": "#af_master_import"
  },
  "context": {
    "title": "Шаблон контекста",
    "text": "Найди в списке шаблонов контекста название, которое только что появилось, и выбери его. Что ещё осталось в инструкции?",
    "choices": [
      [
        "К комплекту",
        "pack"
      ],
      [
        "К чату",
        "@chat"
      ],
      [
        "Менеджер промптов",
        "blocks"
      ]
    ],
    "panel": "AdvancedFormatting",
    "target": "#context_presets"
  },
  "instructFile": {
    "title": "Режим Instruct",
    "text": "Открой импорт вверху «Шаблонов» и выбери файл Instruct. Этот шаблон помогает модели различать твои реплики и ответы героя.",
    "choices": [
      [
        "К списку",
        "instruct"
      ],
      [
        "Пункт недоступен",
        "templateHelp"
      ]
    ],
    "panel": "AdvancedFormatting",
    "target": "#af_master_import"
  },
  "instruct": {
    "title": "Режим Instruct",
    "text": "Выбери добавленный шаблон Instruct. Если автор просит включить сам режим Instruct, проверь и переключатель рядом со списком.",
    "choices": [
      [
        "К комплекту",
        "pack"
      ],
      [
        "К чату",
        "@chat"
      ],
      [
        "Менеджер промптов",
        "blocks"
      ]
    ],
    "panel": "AdvancedFormatting",
    "target": "#instruct_presets"
  },
  "systemFile": {
    "title": "Системный промпт",
    "text": "Системный промпт — это общая инструкция модели. Если у тебя файл System Prompt, загрузи его через импорт вверху «Шаблонов». Если автор дал текст для Chat Completion, перейди к менеджеру промптов.",
    "choices": [
      [
        "Файл загрузился",
        "system"
      ],
      [
        "Открыть менеджер промптов",
        "templateHelp"
      ]
    ],
    "panel": "AdvancedFormatting",
    "target": "#af_master_import"
  },
  "system": {
    "title": "Системный промпт",
    "text": "Выбери в списке название загруженной инструкции. Если ты собираешь комплект по гайду, посмотрим, какой шаг там следующий.",
    "choices": [
      [
        "К комплекту",
        "pack"
      ],
      [
        "К чату",
        "@chat"
      ],
      [
        "Менеджер промптов",
        "blocks"
      ]
    ],
    "panel": "AdvancedFormatting",
    "target": "#sysprompt_select"
  },
  "pack": {
    "title": "Авторский комплект",
    "text": "Давай разберём комплект по порядку. Распакуй архив в отдельную папку и открой инструкцию автора. С какого пункта продолжим?",
    "choices": [
      [
        "Пресет",
        "presetType"
      ],
      [
        "Шаблон",
        "templates"
      ],
      [
        "Лорбук",
        "lore"
      ],
      [
        "Переключатели",
        "blocks"
      ],
      [
        "Расширение",
        "extensions"
      ],
      [
        "Нет инструкции",
        "noGuide"
      ],
      [
        "Всё установлено",
        "@chat"
      ],
      [
        "Как распаковать архив?",
        "unzip"
      ]
    ]
  },
  "blocks": {
    "title": "Менеджер промптов",
    "text": "В настройках генерации для Chat Completion найди блок с названием из инструкции. Когда автор просит выбрать один вариант, это обычно относится к соседним вариантам в этой группе. Остальные пока оставь как есть.",
    "choices": [
      [
        "Дальше по гайду",
        "pack"
      ],
      [
        "К чату",
        "@chat"
      ],
      [
        "Нет такого блока",
        "templateHelp"
      ]
    ],
    "panel": "left-nav-panel",
    "target": "#completion_prompt_manager",
    "link": [
      "Как устроен менеджер промптов",
      "https://docs.sillytavern.app/usage/prompts/prompt-manager/"
    ]
  },
  "noGuide": {
    "title": "Проверим без изменений",
    "text": "Если пресет уже загружен, оставь переключатели как есть и попробуй его в новом чате. Если ещё не знаешь, что за файл перед тобой, давай сначала проверим его назначение.",
    "choices": [
      [
        "Попробовать в чате",
        "@chat"
      ],
      [
        "Как сохранить прежние настройки?",
        "backup"
      ],
      [
        "Что за файл?",
        "unknown"
      ]
    ]
  },
  "profile": {
    "title": "Профиль подключения",
    "text": "Профиль позволяет быстро переключаться между подключениями. Выбери его и посмотри, какие адрес, модель и пресет теперь стоят в полях. Если списка профилей нет, заглянем в расширения.",
    "choices": [
      [
        "Нужен пресет",
        "presetType"
      ],
      [
        "Проверить связь",
        "check"
      ],
      [
        "Расширения",
        "extensions"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#connection_profiles"
  },
  "people": {
    "title": "С кем поговорим?",
    "text": "Открой «Персонажи» вверху справа. Это твоя библиотека. Можешь выбрать героя из списка, загрузить готовую карточку или создать свою. Если захочешь сыграть сцену с Гретой и голодным сундуком, я помогу заполнить её карточку.",
    "choices": [
      [
        "Посмотрим библиотеку",
        "pick"
      ],
      [
        "Где найти персонажей?",
        "catalog"
      ],
      [
        "У меня есть карточка",
        "import"
      ],
      [
        "Создать Грету или своего героя",
        "create"
      ],
      [
        "А за кого играю я?",
        "persona"
      ],
      [
        "Как задать манеру речи?",
        "voice"
      ]
    ],
    "panel": "right-nav-panel"
  },
  "pick": {
    "title": "Выбери героя",
    "text": "В библиотеке нажми на портрет героя. В чате должно появиться его имя. Если вместо библиотеки видишь карточку уже сохранённого героя, открой список кнопкой «Библиотека».",
    "choices": [
      [
        "Чат открылся",
        "send"
      ],
      [
        "Хочу загрузить карточку",
        "import"
      ],
      [
        "Создать Грету или своего героя",
        "create"
      ],
      [
        "Библиотека пустая",
        "noCards"
      ]
    ],
    "panel": "right-nav-panel",
    "target": "#rm_print_characters_block .character_select .avatar"
  },
  "import": {
    "title": "Импорт персонажа",
    "text": "В карточке обычно есть портрет, характер героя и начало истории. Открой «Добавить» в библиотеке. Ты уже скачал карточку или у тебя пока только ссылка?",
    "choices": [
      [
        "Есть файл",
        "cardFile"
      ],
      [
        "Есть ссылка",
        "cardURL"
      ],
      [
        "Загрузилась только картинка",
        "png"
      ],
      [
        "Где взять карточку?",
        "catalog"
      ]
    ],
    "panel": "right-nav-panel",
    "target": "[aria-controls=\"clear-library-add-panel\"]"
  },
  "cardFile": {
    "title": "Карточка из файла",
    "text": "Нажми «Импорт из файла» и выбери оригинал карточки. Подойдёт JSON или PNG с данными героя. Да, целая история иногда помещается в картинке.",
    "choices": [
      [
        "Герой появился",
        "pick"
      ],
      [
        "Таверна видит только картинку",
        "png"
      ]
    ],
    "panel": "right-nav-panel",
    "target": "#clear-library-add-panel .fa-file-import"
  },
  "cardURL": {
    "title": "Карточка по ссылке",
    "text": "Выбери «Импорт по ссылке» и вставь адрес карточки. Если сайт не поддерживается, скачай карточку с него и попробуем загрузить её из файла.",
    "choices": [
      [
        "Найти героя",
        "pick"
      ],
      [
        "Из файла",
        "cardFile"
      ]
    ],
    "panel": "right-nav-panel",
    "target": "#clear-library-add-panel .fa-cloud-arrow-down"
  },
  "png": {
    "title": "Портрет без данных",
    "text": "Похоже, до нас добрался только портрет. Если картинку прислали в мессенджере, попроси отправить оригинал как файл. Или давай придумаем персонажа сами.",
    "choices": [
      [
        "Ещё раз",
        "cardFile"
      ],
      [
        "Создать героя",
        "create"
      ]
    ]
  },
  "create": {
    "title": "Новая карточка",
    "text": "В библиотеке открой «Добавить» и выбери «Добавить персонажа». Появится пустая карточка с аватаркой. Пока её заполняем, подключение к ИИ не понадобится.",
    "choices": [
      [
        "Где вписать имя?",
        "heroName"
      ],
      [
        "Не вижу «Добавить»",
        "findAdd"
      ]
    ],
    "panel": "right-nav-panel",
    "target": "#clear-library-add-panel .fa-user-plus"
  },
  "describe": {
    "title": "Описание персонажа",
    "text": "Под заметками автора найди «Описание» (Description). Напиши, кто твой герой и как он ведёт себя с людьми. Вот что я бы вписал про Грету.\n\nГрета держит таверну «У старого дуба» на лесном тракте. С порога замечает, кто промок, а кто голоден. О странностях таверны говорит так буднично, будто перечисляет, что сегодня на ужин.",
    "choices": [
      [
        "Перейти к первому сообщению",
        "greeting"
      ],
      [
        "Где поле описания?",
        "findDescription"
      ],
      [
        "Как придумать своего героя?",
        "buildHero"
      ]
    ],
    "panel": "right-nav-panel",
    "target": "#description_textarea",
    "link": [
      "Короткий гайд по карточкам",
      "https://t.me/glypa_taverna/54"
    ]
  },
  "greeting": {
    "title": "Первое сообщение",
    "text": "Под описанием в поле «Первое сообщение» (First message) впиши начало вашей встречи. Эту реплику ты увидишь, когда откроешь чат. Для Греты предлагаю такую.\n\nГрета снимает с крючка последний ключ.\n— Комната на ночь? Есть одна. Только если сундук у кровати попросит есть, не корми. Я его уже кормила.",
    "choices": [
      [
        "Как сохранить карточку?",
        "saveHero"
      ],
      [
        "Где первое сообщение?",
        "findGreeting"
      ],
      [
        "Как задать манеру речи?",
        "voiceIntro"
      ]
    ],
    "panel": "right-nav-panel",
    "target": "#firstmessage_textarea"
  },
  "send": {
    "title": "Твоя очередь",
    "text": "Первая реплика часто уже есть в карточке. Сейчас проверим, как герой ответит именно тебе. Напиши ему пару слов внизу и нажми на самолётик справа. Я подожду здесь.",
    "choices": [
      [
        "Мне ответили!",
        "end"
      ],
      [
        "Что можно написать?",
        "example"
      ],
      [
        "Я всё ещё жду",
        "slow"
      ],
      [
        "Ответ какой-то странный",
        "quality"
      ],
      [
        "Как проверить подключение?",
        "check"
      ]
    ],
    "panel": "chat",
    "target": "#send_textarea"
  },
  "example": {
    "title": "Зацепись за деталь",
    "text": "Я бы спросил Грету про самое важное.\n\n— А чем вы его кормили? И где, кстати, предыдущий постоялец?\n\nЕсли у тебя другой собеседник, спроси о чём-нибудь из его приветствия. Или начни с простого «Привет! Чем ты сейчас занимаешься?». Напиши свою реплику внизу и нажми на самолётик.",
    "choices": [
      [
        "Пришёл ответ",
        "end"
      ],
      [
        "Всё ещё жду",
        "slow"
      ],
      [
        "Герой ответил странно",
        "quality"
      ]
    ],
    "panel": "chat",
    "target": "#send_textarea"
  },
  "end": {
    "title": "Получилось!",
    "text": "О, тебе ответили! Теперь ты знаешь, как начать разговор. Осталось разобраться, кем тебя видит собеседник, как напомнить ему важные детали и где потом найти этот чат. Пройдёмся вместе?",
    "choices": [
      [
        "Как представиться герою?",
        "persona"
      ],
      [
        "Сразу к памяти и лорбукам",
        "memory"
      ],
      [
        "Как потом найти этот чат?",
        "history"
      ],
      [
        "Завершить обучение",
        "finish"
      ],
      [
        "У меня другой вопрос",
        "topics"
      ],
      [
        "Закрыть",
        "@close"
      ]
    ],
    "face": "happy"
  },
  "persona": {
    "title": "Моя персона",
    "text": "Персона — это твоя роль в разговоре. Можно просто указать имя, которым тебя будет звать собеседник. Нажми на маски вверху, открой «Моя персона» и выбери «Изменить».",
    "choices": [
      [
        "Открыл, что дальше?",
        "identity"
      ]
    ],
    "panel": "PersonaManagement",
    "target": ".clear-persona-active-row button"
  },
  "identity": {
    "title": "Твоя роль",
    "text": "Карандаш рядом с именем поможет его поменять, а камера — выбрать портрет. В описании напиши, что собеседнику стоит о тебе знать. Например, «Я странствующий плотник. Впервые слышу, чтобы мебель просила ужин».",
    "choices": [
      [
        "Как выбрать эту роль для чата?",
        "scope"
      ]
    ],
    "panel": "PersonaManagement",
    "target": "#persona_description"
  },
  "scope": {
    "title": "Где использовать",
    "text": "Выбери «В этом чате», если эта роль нужна для одной истории. «С этим персонажем» закрепит её за собеседником. «В новых чатах» сделает её твоей обычной ролью.",
    "choices": [
      [
        "К переписке",
        "send"
      ],
      [
        "Как сохранить детали истории?",
        "memory"
      ],
      [
        "К персонажам",
        "people"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "panel": "PersonaManagement",
    "target": ".clear-persona-scope"
  },
  "lore": {
    "title": "Лорбук",
    "text": "Лорбук — это справочник твоей истории. Можно завести запись про сундук. Когда он появится в разговоре, Таверна сможет напомнить ИИ, что сундук любит пирожки с капустой и в газете всегда первым делом ищет расписание почтовых карет.",
    "choices": [
      [
        "Как добавить книгу?",
        "getLore"
      ],
      [
        "Книга уже есть",
        "bind"
      ],
      [
        "Запись не срабатывает",
        "loreIssue"
      ]
    ],
    "panel": "WorldInfo",
    "target": "#world_editor_select",
    "link": [
      "Как создать лорбук · гайд с картинками",
      "https://telegra.ph/Vvedenie-v-lorbuki-07-24"
    ]
  },
  "bind": {
    "title": "Где нужна книга?",
    "text": "Эта книга нужна только для нынешней истории, для всех разговоров с одним героем или сразу для всей Таверны?",
    "choices": [
      [
        "Один чат",
        "loreChat"
      ],
      [
        "Один герой",
        "loreHero"
      ],
      [
        "Все чаты",
        "loreAll"
      ]
    ]
  },
  "loreChat": {
    "title": "Лорбук чата",
    "text": "Открой карточку героя, с которым идёт этот разговор. Нажми «Лорбук чата» и выбери книгу. Так ты сможешь начать с тем же героем другую историю со своими правилами.",
    "choices": [
      [
        "К списку тем",
        "@done"
      ],
      [
        "К комплекту",
        "pack"
      ],
      [
        "Не срабатывает",
        "loreIssue"
      ]
    ],
    "panel": "right-nav-panel",
    "target": ".chat_lorebook_button"
  },
  "loreHero": {
    "title": "Лорбук персонажа",
    "text": "В карточке героя нажми «Лорбук персонажа» и выбери нужную книгу. Тогда её записи будут доступны в разных чатах с ним.",
    "choices": [
      [
        "К списку тем",
        "@done"
      ],
      [
        "К комплекту",
        "pack"
      ],
      [
        "Не срабатывает",
        "loreIssue"
      ]
    ],
    "panel": "right-nav-panel",
    "target": "#world_button"
  },
  "loreAll": {
    "title": "Для всех чатов",
    "text": "В «Лорбуках» добавь книгу в список активных. Тогда про говорящий сундук может узнать даже герой из другой истории. Если сундук нужен только Грете, привяжи книгу к её карточке.",
    "choices": [
      [
        "К списку тем",
        "@done"
      ],
      [
        "К комплекту",
        "pack"
      ],
      [
        "Не срабатывает",
        "loreIssue"
      ]
    ],
    "panel": "WorldInfo",
    "target": "#world_info"
  },
  "loreIssue": {
    "title": "Проверим запись",
    "text": "Проверь, что книга привязана к этому разговору, запись включена, а в последних сообщениях встречается ключ. «Сундука» может не совпасть с «сундук». Для проверки спроси «Какую газету читает сундук?». Модель может получить подсказку и всё равно ответить по-своему.",
    "choices": [
      [
        "К списку тем",
        "@done"
      ],
      [
        "Проверить привязку",
        "bind"
      ],
      [
        "Проверить ключи",
        "entryKeys"
      ]
    ],
    "panel": "WorldInfo",
    "target": "#world_editor_select"
  },
  "trouble": {
    "title": "Что случилось?",
    "text": "Вспомни, на чём всё остановилось. Если появилось уведомление, можно выбрать номер или слова из него. Если оно уже исчезло, выбери то, что происходит сейчас.",
    "choices": [
      [
        "Ответ пустой",
        "silent"
      ],
      [
        "Ошибка с номером",
        "code"
      ],
      [
        "Где посмотреть ошибку?",
        "logHelp"
      ],
      [
        "Вижу английский текст",
        "errorWords"
      ],
      [
        "Справочник ошибок",
        "errorDoc"
      ],
      [
        "Нет соединения",
        "offline"
      ],
      [
        "Список моделей пуст",
        "empty"
      ],
      [
        "Пропал ключ",
        "hiddenKey"
      ],
      [
        "Ответа всё нет",
        "slow"
      ],
      [
        "Ответ странный",
        "quality"
      ],
      [
        "Проблема с файлом",
        "file"
      ],
      [
        "Таверна не открывается",
        "launch"
      ],
      [
        "Мне уже ответили",
        "end"
      ]
    ],
    "face": "checking",
    "recovery": true
  },
  "code": {
    "title": "Номер ошибки",
    "text": "Найди в сообщении три цифры после HTTP или слова «Ошибка». Например, для HTTP 401 нажми 401. Если цифр нет, можно разобраться по словам.",
    "choices": [
      [
        "400",
        "code400"
      ],
      [
        "401",
        "code401"
      ],
      [
        "402",
        "code402"
      ],
      [
        "403",
        "code403"
      ],
      [
        "404",
        "code404"
      ],
      [
        "405",
        "code405"
      ],
      [
        "429",
        "code429"
      ],
      [
        "500 / 502 / 503",
        "code500 / 502 / 503"
      ],
      [
        "Посмотреть справочник",
        "errorDoc"
      ],
      [
        "Вместо номера вижу слова",
        "errorWords"
      ],
      [
        "Как попросить помощи?",
        "support"
      ]
    ],
    "recovery": true
  },
  "code400": {
    "title": "Ошибка 400. Что проверить первым?",
    "text": "Сервис отклонил запрос без подробностей. Сначала проверь подключение кнопкой «Тестовое сообщение». На платной модели тест может стоить денег. Если тест проходит, вернись сюда и выбери, когда появляется ошибка.",
    "choices": [
      [
        "Показать тест",
        "test400"
      ],
      [
        "Только в длинном чате",
        "length"
      ],
      [
        "При ответе по частям",
        "streamCheck"
      ],
      [
        "После смены пресета",
        "fixPreset"
      ],
      [
        "Указано имя модели",
        "badModel"
      ],
      [
        "Указан параметр",
        "badParam"
      ],
      [
        "Ошибка ключа",
        "key400"
      ],
      [
        "Ошибка региона",
        "region400"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true
  },
  "code401": {
    "title": "Ошибка 401",
    "text": "Сервис не узнал ключ. Это секретная строка, которая даёт Таверне доступ к модели. Под розеткой проверь название сервиса. Справа от поля ключа нажми на ключик и проверь, какой ключ выбран. Затем нажми «Подключиться». Сам ключ сюда не присылай.",
    "choices": [
      [
        "Проверить соединение",
        "verifyFix"
      ],
      [
        "Как заменить ключ?",
        "fixKey"
      ],
      [
        "Где проверить ключ?",
        "hiddenKey"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "face": "checking",
    "recovery": true
  },
  "code402": {
    "title": "Ошибка 402",
    "text": "Если ожидал бесплатный ответ, не повторяй запрос. Нажми на розетку и проверь точное название модели. В OpenRouter бесплатные версии помечены :free. Если ты выбрал платную версию, открой Credits на сайте сервиса и проверь остаток средств. Пополнять баланс для смены модели не нужно.",
    "choices": [
      [
        "Выбрать другую модель",
        "fixModel"
      ],
      [
        "Проверить стоимость",
        "routerPaid"
      ],
      [
        "Продолжить бесплатно",
        "zero"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "face": "checking",
    "recovery": true,
    "link": [
      "Проверить баланс OpenRouter",
      "https://openrouter.ai/settings/credits"
    ]
  },
  "code403": {
    "title": "Ошибка 403",
    "text": "Сервис отказал в доступе. Такое бывает, когда выбранная модель недоступна твоему аккаунту. Открой сайт, где брал ключ, и проверь, есть ли у тебя доступ к этой модели. По одному номеру 403 нельзя понять точную причину.",
    "choices": [
      [
        "Проверить соединение",
        "verifyFix"
      ],
      [
        "Выбрать другую модель",
        "fixModel"
      ],
      [
        "Как проверить доступ?",
        "fixAccess"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "face": "checking",
    "recovery": true
  },
  "code404": {
    "title": "Ошибка 404",
    "text": "Сервис не нашёл нужный адрес или модель. Под розеткой заново выбери модель из списка. Если ты вставлял ссылку вручную, сверь её с адресом для подключения в инструкции автора. Ссылка на страницу обычного чата сюда не подойдёт.",
    "choices": [
      [
        "Проверить соединение",
        "verifyFix"
      ],
      [
        "Где исправить адрес?",
        "fixAddress"
      ],
      [
        "Выбрать другую модель",
        "fixModel"
      ],
      [
        "Где проверить адрес?",
        "address"
      ],
      [
        "No endpoints found",
        "noEndpoint"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "face": "checking",
    "recovery": true
  },
  "code429": {
    "title": "Ошибка 429",
    "text": "Пока не нажимай на самолётик и не проси другой вариант ответа. Дай сервису пару минут. Если в ошибке указан срок, подожди столько. Потом попробуй получить ответ один раз.\n\nЕсли снова появится 429, выбери, что у тебя происходит. По одному номеру причину не узнать.",
    "choices": [
      [
        "Подождал, всё равно 429",
        "retry429"
      ],
      [
        "Только в длинной переписке",
        "long429"
      ],
      [
        "Закончился лимит на день",
        "dayCap"
      ],
      [
        "Хочу сменить модель",
        "switch429"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "face": "checking",
    "recovery": true
  },
  "code500 / 502 / 503": {
    "title": "Ошибка 500 / 502 / 503",
    "text": "На стороне сервиса или посредника произошёл сбой. Если минуту назад всё работало, оставь настройки как есть. Подожди несколько минут и отправь одну короткую реплику. Если ошибка повторяется только с одной моделью, попробуй другую, проверив цену.",
    "choices": [
      [
        "Проверить соединение",
        "verifyFix"
      ],
      [
        "Выбрать другую модель",
        "fixModel"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "face": "checking",
    "recovery": true
  },
  "offline": {
    "title": "Нет связи",
    "text": "Открой розетку вверху и нажми «Подключиться». Дождись, пока изменится надпись под кнопкой. Если там всё ещё «Нет соединения», я помогу по тексту уведомления. Если ты ещё ничего не настраивал, начнём с выбора сервиса.",
    "choices": [
      [
        "Проверить соединение",
        "verifyFix"
      ],
      [
        "Вижу номер",
        "code"
      ],
      [
        "Ещё не подключался",
        "ready"
      ],
      [
        "Неверный URL",
        "invalid"
      ],
      [
        "Connection refused",
        "refused"
      ],
      [
        "Failed to fetch",
        "fetchIssue"
      ],
      [
        "Тайм-аут",
        "timeout"
      ],
      [
        "ECONNRESET и другие коды",
        "errorWords"
      ],
      [
        "Как попросить помощи?",
        "support"
      ]
    ],
    "recovery": true
  },
  "invalid": {
    "title": "Проверим адрес",
    "text": "Адрес сервера выглядит неполным. Открой инструкцию сервиса и найди строку Base URL или Server URL. Скопируй её целиком, включая https:// или http://, в поле адреса под розеткой. Затем нажми «Подключиться».",
    "choices": [
      [
        "Проверить соединение",
        "verifyFix"
      ],
      [
        "Где исправить адрес?",
        "fixAddress"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "face": "checking",
    "panel": "rm_api_block",
    "target": "input[data-server-history], #custom_api_url_text, #azure_base_url",
    "recovery": true
  },
  "refused": {
    "title": "Сервер недоступен",
    "text": "По этому адресу никто не принял соединение. Если запускаешь модель сам, открой программу с моделью и проверь, запущен ли сервер. Сверь адрес и цифры после двоеточия с теми, что указаны под розеткой. Если адрес дал другой человек, уточни, работает ли его сервер.",
    "choices": [
      [
        "Проверить запуск модели",
        "local"
      ],
      [
        "Проверить соединение",
        "verifyFix"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "face": "checking",
    "recovery": true
  },
  "timeout": {
    "title": "Нет ответа сервера",
    "text": "Таверна ждала ответ слишком долго. Подожди немного и попробуй короткое сообщение. Если даже оно не проходит, открой сайт сервиса на устройстве, где запущена Таверна. Если он тоже не открывается, сначала проверь интернет.",
    "choices": [
      [
        "Что указано в настройках подключения?",
        "findProvider"
      ],
      [
        "Проверить соединение",
        "verifyFix"
      ],
      [
        "Проверить прокси",
        "proxyIssue"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "face": "checking",
    "recovery": true
  },
  "empty": {
    "title": "Пустой список",
    "text": "Открой розетку и нажми «Подключиться». Некоторые сервисы присылают список моделей только после этого. Если список пуст, посмотри название в списке под «API» и выбери подходящий вариант.",
    "choices": [
      [
        "Проверить соединение",
        "verifyFix"
      ],
      [
        "AI Horde",
        "emptyHorde"
      ],
      [
        "Вижу пункт Custom",
        "emptyCustom"
      ],
      [
        "Модель на компьютере",
        "emptyLocal"
      ],
      [
        "Онлайн-сервис",
        "emptyService"
      ]
    ],
    "panel": "rm_api_block",
    "target": ".api_button, #horde_api_key_button",
    "recovery": true
  },
  "emptyHorde": {
    "title": "Нет моделей Horde",
    "text": "В AI Horde список зависит от того, какие компьютеры сейчас готовы отвечать. Под розеткой проверь соединение, немного подожди и подключись снова. Когда появятся модели, выбери хотя бы одну.",
    "choices": [
      [
        "Проверить соединение",
        "verifyFix"
      ],
      [
        "Модели появились",
        "hordeModels"
      ],
      [
        "Выбрать другой сервис",
        "service"
      ],
      [
        "Как попросить помощи?",
        "support"
      ]
    ],
    "face": "checking",
    "panel": "rm_api_block",
    "target": "#horde_refresh",
    "recovery": true,
    "requiresRoute": "horde"
  },
  "emptyCustom": {
    "title": "Ручной ввод",
    "text": "Некоторые серверы не присылают список. Найди в инструкции строку Model ID. Это точное имя модели, которое понимает сервер. Скопируй его в поле модели под розеткой без кавычек. Если имени в инструкции нет, уточни его у автора сервера.",
    "choices": [
      [
        "Проверить соединение",
        "verifyFix"
      ],
      [
        "Где исправить адрес?",
        "fixAddress"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "face": "checking",
    "panel": "rm_api_block",
    "target": "#custom_model_id",
    "recovery": true
  },
  "emptyLocal": {
    "title": "Локальная модель",
    "text": "На компьютере открой программу, в которой запускаешь ИИ. Убедись, что модель скачана, загружена и сервер запущен. Оставь программу открытой. Под розеткой в Таверне нажми «Подключиться» ещё раз.",
    "choices": [
      [
        "Проверить соединение",
        "verifyFix"
      ],
      [
        "Как запустить модель?",
        "local"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "face": "checking",
    "recovery": true
  },
  "emptyService": {
    "title": "Доступные модели",
    "text": "Убедись, что выбран тот сервис, где ты получил ключ. Проверь на его сайте, какие модели доступны твоему аккаунту. Под розеткой снова нажми «Подключиться». Если появится ошибка, запомни её номер.",
    "choices": [
      [
        "Проверить соединение",
        "verifyFix"
      ],
      [
        "Выбрать другую модель",
        "fixModel"
      ],
      [
        "Где проверить ключ?",
        "hiddenKey"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "face": "checking",
    "recovery": true
  },
  "hiddenKey": {
    "title": "Куда делся ключ?",
    "text": "После сохранения Таверна прячет ключ. Пустое поле ещё не означает, что ключ пропал. Под розеткой нажми значок ключа справа от поля. Если увидишь сохранённую запись, выбери её и нажми «Подключиться».",
    "choices": [
      [
        "Проверить соединение",
        "verifyFix"
      ],
      [
        "Как заменить ключ?",
        "fixKey"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Ключ попал в сеть",
        "leak"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "panel": "rm_api_block",
    "target": ".manage-api-keys",
    "recovery": true
  },
  "leak": {
    "title": "Защити доступ",
    "text": "Если кто-то увидел твой ключ, открой сайт, где ты его создал. В разделе API Keys найди этот ключ и отзови его кнопкой Revoke или Delete. Проверь недавние расходы. Создай новый ключ и вставь его под розеткой вместо старого.",
    "choices": [
      [
        "Проверить соединение",
        "verifyFix"
      ],
      [
        "Как заменить ключ?",
        "fixKey"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "face": "checking",
    "recovery": true
  },
  "slow": {
    "title": "Ждём ответа",
    "text": "Посмотри на место самолётика справа от строки ввода. Если там кнопка остановки, запрос ещё выполняется. Не нажимай отправку повторно. Если самолётик вернулся, а текста нет, выбери «Ответ пустой».",
    "choices": [
      [
        "Очередь Horde",
        "slowHorde"
      ],
      [
        "Локальная модель",
        "slowLocal"
      ],
      [
        "Ответ пустой",
        "silent"
      ],
      [
        "Пришёл ответ",
        "end"
      ],
      [
        "Другой сервис",
        "slowCloud"
      ]
    ],
    "recovery": true
  },
  "slowHorde": {
    "title": "Очередь Horde",
    "text": "В AI Horde сообщения ждут свободного компьютера. Повторная отправка может снова поставить тебя в очередь. Подожди. Если ожидание слишком долгое, останови запрос возле поля ввода и выбери другую доступную модель.",
    "choices": [
      [
        "Создать ответ заново",
        "retryAnswer"
      ],
      [
        "Дожидаюсь ответа",
        "slow"
      ],
      [
        "Ответ пришёл",
        "end"
      ],
      [
        "Выбрать модели",
        "hordeModels"
      ]
    ],
    "face": "checking",
    "recovery": true
  },
  "slowLocal": {
    "title": "Загрузка модели",
    "text": "Первая реплика может занять больше времени, пока компьютер загружает модель. Открой программу с моделью. Если загрузка ещё идёт, дождись её окончания. Если видишь сообщение о нехватке памяти, выбери модель меньшего размера.",
    "choices": [
      [
        "Проверить запуск модели",
        "local"
      ],
      [
        "Проверить соединение",
        "verifyFix"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "face": "checking",
    "recovery": true
  },
  "silent": {
    "title": "Пустой ответ",
    "text": "Таверна закончила ждать, но текст не появился. Сначала проверь последнее уведомление. Если там нет объяснения, попробуй короткое «Привет» в новом чате с тем же героем. Старый разговор оставь. Если новый чат работает, проверим длину истории.",
    "choices": [
      [
        "Проверить стриминг текста",
        "streamCheck"
      ],
      [
        "Создать ответ заново",
        "retryAnswer"
      ],
      [
        "Проверить стандартный пресет",
        "fixPreset"
      ],
      [
        "Есть номер ошибки",
        "code"
      ],
      [
        "Новый чат работает",
        "length"
      ],
      [
        "Есть сообщение о блокировке",
        "blockedReply"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "face": "checking",
    "recovery": true
  },
  "quality": {
    "title": "Что с ответом?",
    "text": "Ответ пришёл, но что-то пошло не так? Выбери, что именно сделал герой. Если вместо ответа появилась надпись об ошибке, можно разобрать её отдельно.",
    "choices": [
      [
        "Вижу код или пропала картинка",
        "externalMedia"
      ],
      [
        "Проверить стандартный пресет",
        "fixPreset"
      ],
      [
        "Появилась ошибка",
        "code"
      ],
      [
        "Оборвался",
        "cut"
      ],
      [
        "Context length",
        "length"
      ],
      [
        "Забывает сюжет",
        "memory"
      ],
      [
        "Пишет за меня",
        "me"
      ],
      [
        "На английском",
        "language"
      ],
      [
        "Другой вариант",
        "swipe"
      ],
      [
        "Повторяется",
        "repeat"
      ],
      [
        "Хочу короткие сообщения",
        "shortVoice"
      ],
      [
        "Ответ меня устраивает",
        "end"
      ]
    ],
    "recovery": true
  },
  "cut": {
    "title": "Ответ оборвался",
    "text": "У строки ввода нажми три полоски и выбери «Продолжить сообщение». Модель попробует дописать фразу. На платной модели это отдельный запрос. Если такое случается постоянно, проверим ограничение длины ответа.",
    "choices": [
      [
        "Показать настройку длины",
        "fixLength"
      ],
      [
        "Создать ответ заново",
        "retryAnswer"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "face": "checking",
    "recovery": true,
    "panel": "chat",
    "target": "#options_button"
  },
  "length": {
    "title": "Слишком длинный запрос",
    "text": "В один запрос не помещаются история, карточка героя, инструкции и место для ответа. Под ползунками посмотри «Контекст». Это размер текста, с которым модель может работать за раз. Попробуй короткое сообщение в новом чате. Если оно прошло, перенесём важные события из старого разговора.",
    "choices": [
      [
        "Сверить размер с моделью",
        "contextCheck"
      ],
      [
        "Сделать пересказ",
        "summaryHelp"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "face": "checking",
    "panel": "left-nav-panel",
    "target": "#max_context, #openai_max_context",
    "recovery": true
  },
  "memory": {
    "title": "Память модели",
    "text": "У модели перед глазами только часть длинной истории. Если какая-то деталь важна постоянно, запиши её в описание персонажа. Сведения, которые нужны в отдельных сценах, можно вынести в лорбук.\n\nВот я, например, отлично помню одну странность. Грета каждое утро ставила перед сундуком блюдце с пирожком и свежую газету. Зачем сундуку газета?",
    "choices": [
      [
        "К лорбукам",
        "lore"
      ],
      [
        "Как сделать пересказ?",
        "summaryHelp"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true
  },
  "me": {
    "title": "Модель пишет за тебя",
    "text": "Герой решил за тебя, что ты сделал или сказал? Нажми карандаш у его ответа, убери эти фразы и сохрани правку галочкой. В своей следующей реплике добавь «Пиши только за своего героя. Оставь мои слова и действия мне».",
    "choices": [
      [
        "Добавить правило для чата",
        "noteFix"
      ],
      [
        "Проверить стандартный пресет",
        "fixPreset"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "face": "checking",
    "recovery": true
  },
  "language": {
    "title": "Язык ответов",
    "text": "Если герой отвечает по-английски, напиши ему «Продолжай по-русски, пожалуйста». Если язык снова меняется, проверь приветствие персонажа и инструкции в пресете. Язык меню под шестерёнкой влияет только на интерфейс.",
    "choices": [
      [
        "Добавить правило для чата",
        "noteFix"
      ],
      [
        "Проверить стандартный пресет",
        "fixPreset"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "face": "checking",
    "recovery": true
  },
  "swipe": {
    "title": "Другой ответ",
    "text": "У последнего ответа нажми стрелку вправо, чтобы увидеть другой вариант. Стрелка влево вернёт предыдущий. Если готовых вариантов нет, Таверна может запросить новый ответ. На платной модели это может стоить денег.",
    "choices": [
      [
        "Создать ответ заново",
        "retryAnswer"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "face": "checking",
    "recovery": true
  },
  "repeat": {
    "title": "Повторы",
    "text": "Если герой повторяет одну фразу, нажми карандаш на последнем ответе, убери повтор и сохрани галочкой. Задай конкретный вопрос по сцене. Если повторы начались после смены пресета, верни прежний под ползунками и сравни.",
    "choices": [
      [
        "Создать ответ заново",
        "retryAnswer"
      ],
      [
        "Проверить стандартный пресет",
        "fixPreset"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "face": "checking",
    "recovery": true
  },
  "support": {
    "title": "Если не помогло",
    "text": "Если будешь просить помощи, укажи, что нажал, какой сервис и модель выбрал под розеткой и что появилось вместо ответа. Скопируй исходную ошибку из уведомления. Перед отправкой убери ключи, личные адреса и фрагменты переписки.",
    "choices": [
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Другое подключение",
        "ready"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true
  },
  "tour": {
    "title": "Осмотримся?",
    "text": "Тебя куда проводить? Могу показать, где поменять оформление, найти старую переписку или разобраться, почему персонаж отвечает именно так.",
    "choices": [
      [
        "Язык и тема",
        "ui",
        "gear"
      ],
      [
        "Ответ модели",
        "controls",
        "sliders"
      ],
      [
        "Фоны",
        "background",
        "image"
      ],
      [
        "Расширения",
        "extensions",
        "puzzle-piece"
      ],
      [
        "Старый чат",
        "history",
        "comments"
      ],
      [
        "Свою роль",
        "persona",
        "masks-theater"
      ],
      [
        "Лорбук",
        "lore",
        "book-open"
      ],
      [
        "Персонажа",
        "people",
        "address-card"
      ]
    ]
  },
  "ui": {
    "title": "Язык и оформление",
    "text": "Под шестерёнкой найди «Язык интерфейса». Там можно выбрать русский. Чуть ниже открой «Оформление», если хочется поменять тему.",
    "choices": [
      [
        "Сменить фон",
        "background"
      ],
      [
        "Язык ответов",
        "language"
      ],
      [
        "К списку тем",
        "@done"
      ],
      [
        "Как установить тему?",
        "themesGuide"
      ],
      [
        "Перейти к подключению",
        "ready"
      ]
    ],
    "panel": "user-settings-block",
    "target": "#ui_language_select"
  },
  "controls": {
    "title": "Ползунки",
    "text": "Открой «Генерацию» и нажми вопросик рядом с любым ползунком. Если захочешь поэкспериментировать, запомни прежнее значение и меняй по одной настройке. С чего начнём?",
    "choices": [
      [
        "Температура",
        "temperature"
      ],
      [
        "Токены",
        "tokens"
      ],
      [
        "Пресеты",
        "preset"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "panel": "left-nav-panel",
    "target": "select[id^=\"settings_preset\"]"
  },
  "temperature": {
    "title": "Температура",
    "text": "При низкой температуре модель чаще выбирает привычные слова. При высокой может удивить неожиданным поворотом или запутаться. Попробуй чуть сдвинуть ползунок и сравни два ответа.",
    "choices": [
      [
        "К списку тем",
        "@done"
      ]
    ],
    "panel": "left-nav-panel",
    "target": "#temp, #temp_textgenerationwebui, #temp_openai, #temp_novel"
  },
  "tokens": {
    "title": "Токены",
    "text": "Модель читает текст по кусочкам. Их называют токенами. На одно слово может уйти несколько таких кусочков. Поэтому лимит в 300 токенов может закончиться задолго до трёхсотого слова.",
    "choices": [
      [
        "К списку тем",
        "@done"
      ]
    ],
    "panel": "left-nav-panel",
    "target": "#amount_gen, #openai_max_tokens"
  },
  "background": {
    "title": "Фоны",
    "text": "В «Фонах» открой «Общие», чтобы выбрать картинку из своей коллекции. В разделе «Для чата» собраны изображения, связанные с этим разговором.",
    "choices": [
      [
        "К списку тем",
        "@done"
      ]
    ],
    "panel": "Backgrounds",
    "target": ".bg_tabs_list"
  },
  "extensions": {
    "title": "Расширения",
    "text": "Нажми на пазл вверху. Здесь живут дополнения к Таверне. Некоторые уже установлены. Например, можно показать рядом с чатом портрет Греты, который меняется вместе с её настроением. Попробуем?",
    "choices": [
      [
        "Хочу эмоции персонажа",
        "sprites"
      ],
      [
        "Ориентироваться в ветках чата",
        "timelines"
      ],
      [
        "Направить следующий ответ",
        "guided"
      ],
      [
        "Как установить расширение?",
        "installExtra"
      ],
      [
        "К авторскому набору",
        "pack"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "panel": "rm_extensions_block",
    "link": [
      "Подборка расширений с описаниями",
      "https://t.me/glypa_taverna/69"
    ]
  },
  "history": {
    "title": "Старый чат",
    "text": "Открой нужного персонажа. У поля ввода нажми на три полоски и выбери «Все чаты». Переписку можно узнать по дате.",
    "choices": [
      [
        "К персонажам",
        "people"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "panel": "chat",
    "target": "#options_button"
  },
  "launch": {
    "title": "Как вернуться завтра",
    "text": "Когда захочешь вернуться в Таверну, способ запуска будет зависеть от того, где она установлена. Как ты обычно сюда заходишь?",
    "choices": [
      [
        "Порт занят · EADDRINUSE",
        "busyPort"
      ],
      [
        "Windows",
        "win"
      ],
      [
        "Android",
        "android"
      ],
      [
        "Linux / macOS",
        "linux"
      ],
      [
        "Захожу по ссылке",
        "remote"
      ],
      [
        "Пустая страница",
        "blank"
      ],
      [
        "Не знаю, где установлена Таверна",
        "whichLaunch"
      ]
    ]
  },
  "win": {
    "title": "Windows",
    "text": "Открой папку SillyTavern и дважды щёлкни Start.bat. Если браузер сам не открылся, скопируй в него адрес из окна запуска. Оставь это окно открытым, пока общаешься.",
    "choices": [
      [
        "К списку тем",
        "@done"
      ],
      [
        "Как найти прошлый разговор?",
        "history"
      ]
    ],
    "link": [
      "Инструкции по установке",
      "https://docs.sillytavern.app/installation/"
    ]
  },
  "android": {
    "title": "Android · Termux",
    "text": "Если ставил Таверну в домашнюю папку Termux, открой Termux и введи по очереди, нажимая Enter после каждой строки.\n\ncd ~/SillyTavern\nbash start.sh\n\nДождись адреса в терминале и открой его в браузере телефона. Если папка у тебя называется иначе, подставь её имя в первую строку.",
    "choices": [
      [
        "К списку тем",
        "@done"
      ],
      [
        "Как найти прошлый разговор?",
        "history"
      ]
    ],
    "link": [
      "Инструкции по установке",
      "https://docs.sillytavern.app/installation/"
    ]
  },
  "linux": {
    "title": "Linux и macOS",
    "text": "Открой терминал в папке SillyTavern и выполни bash start.sh. Когда увидишь адрес, скопируй его в браузер. Терминал пока оставь открытым.",
    "choices": [
      [
        "К списку тем",
        "@done"
      ],
      [
        "Как найти прошлый разговор?",
        "history"
      ]
    ],
    "link": [
      "Инструкции по установке",
      "https://docs.sillytavern.app/installation/"
    ]
  },
  "remote": {
    "title": "Вход по ссылке",
    "text": "Открой свою обычную ссылку на Таверну. Если она работает на домашнем компьютере, проверь, что он включён и Таверна на нём запущена.",
    "choices": [
      [
        "К списку тем",
        "@done"
      ],
      [
        "Как найти прошлый разговор?",
        "history"
      ]
    ],
    "link": [
      "Инструкции по установке",
      "https://docs.sillytavern.app/installation/"
    ]
  },
  "blank": {
    "title": "Пустая страница",
    "text": "Давай сначала проверим адрес в браузере, включая цифры после двоеточия. Если страница открылась, а чатов нет, сверь аккаунт с тем, которым пользовался раньше.",
    "choices": [
      [
        "Порт занят · EADDRINUSE",
        "busyPort"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "link": [
      "Инструкции по установке",
      "https://docs.sillytavern.app/installation/"
    ]
  },
  "guest": {
    "title": "Как работает AI Horde",
    "text": "Здесь можно получить ответ бесплатно и без своего аккаунта. Иногда придётся подождать в очереди. Запрос попадёт на чужой компьютер, поэтому для пробы возьми выдуманную историю без личных подробностей.",
    "choices": [
      [
        "Где включить AI Horde?",
        "horde"
      ],
      [
        "Посмотреть другие способы",
        "free"
      ]
    ]
  },
  "cloudStart": {
    "title": "Онлайн-сервис",
    "text": "Покажу на примере OpenRouter. У него можно выбирать разные модели в одном аккаунте. Сообщения будут уходить через сервис поставщику модели. У каждой модели свои цены и ограничения.",
    "choices": [
      [
        "Завести аккаунт в OpenRouter",
        "register"
      ],
      [
        "У меня уже есть аккаунт",
        "router"
      ],
      [
        "Выбрать другой сервис",
        "service"
      ],
      [
        "Обойтись без регистрации",
        "guest"
      ]
    ]
  },
  "register": {
    "title": "Аккаунт OpenRouter",
    "text": "Открой сайт по ссылке ниже и нажми Sign Up. Выбери способ регистрации и заверши её на сайте. Когда увидишь свой профиль, вернись в эту вкладку. Пароль останется на сайте. Дальше я покажу, как разрешить Таверне отправлять запросы.",
    "choices": [
      [
        "Я вошёл на сайт",
        "routerChat"
      ],
      [
        "Не хочу заводить аккаунт",
        "free"
      ]
    ],
    "link": [
      "Открыть OpenRouter",
      "https://openrouter.ai/"
    ]
  },
  "mobileStart": {
    "title": "Если ты с телефона",
    "text": "Для подключения через интернет телефона достаточно. А для запуска модели по моей инструкции понадобится компьютер. Ты открываешь Таверну по ссылке с компьютера или пользуешься только телефоном?",
    "choices": [
      [
        "Сравнить варианты без оплаты",
        "zero"
      ],
      [
        "Сравнить платные варианты",
        "paid"
      ],
      [
        "Только телефон, хочу без регистрации",
        "guest"
      ],
      [
        "Хочу подключить сервис",
        "cloudStart"
      ],
      [
        "Таверна работает на моём компьютере",
        "localStart"
      ],
      [
        "Есть адрес модели",
        "address"
      ]
    ]
  },
  "localStart": {
    "title": "ИИ на твоём компьютере",
    "text": "Сначала установим программу, которая умеет запускать ИИ. Я покажу на примере LM Studio. Внутри неё скачаем саму модель и проверим, как она отвечает. И только потом вернёмся к розетке в Таверне. Сейчас ты за компьютером, на котором запущена Таверна?",
    "choices": [
      [
        "Да, что скачать?",
        "installLM"
      ],
      [
        "LM Studio уже установлена",
        "discover"
      ],
      [
        "Модель уже отвечает",
        "local"
      ],
      [
        "Таверна работает в другом месте",
        "separate"
      ]
    ]
  },
  "separate": {
    "title": "Где работает Таверна?",
    "text": "Если ты заходишь на чужой сайт с Таверной, он не увидит программу на твоём компьютере по её местному адресу. Спроси у владельца, какие подключения доступны. Если у тебя есть своя Таверна на компьютере, открой её там же, где будешь запускать модель.",
    "choices": [
      [
        "Открыл свою копию на компьютере",
        "installLM"
      ],
      [
        "Подключиться через интернет",
        "cloudStart"
      ],
      [
        "У меня есть адрес от владельца",
        "address"
      ]
    ]
  },
  "installLM": {
    "title": "Установка LM Studio",
    "text": "Открой страницу загрузки. Выбери Windows, macOS или Linux под свой компьютер. Скачай программу, открой скачанный файл и следуй подсказкам установки. Когда запустишь LM Studio, можешь оставить Таверну открытой рядом.",
    "choices": [
      [
        "Программа открылась",
        "discover"
      ],
      [
        "Мне уже предлагают скачать модель",
        "chooseLM"
      ],
      [
        "Подойдёт ли мой компьютер?",
        "hardware"
      ]
    ],
    "link": [
      "Скачать LM Studio",
      "https://lmstudio.ai/download"
    ]
  },
  "hardware": {
    "title": "Хватит ли памяти?",
    "text": "Сначала сверь свою систему с требованиями по ссылке. Для файла нужно место на диске, а для работы модели нужна ещё и свободная оперативная память. Если программа предупреждает, что модель не поместится, выбери вариант поменьше.",
    "choices": [
      [
        "Вернуться к установке",
        "installLM"
      ],
      [
        "Выбрать небольшую модель",
        "chooseLM"
      ],
      [
        "Лучше через интернет",
        "free"
      ]
    ],
    "link": [
      "Требования LM Studio",
      "https://lmstudio.ai/docs/app/system-requirements"
    ]
  },
  "discover": {
    "title": "Где взять модель",
    "text": "В LM Studio открой Discover — значок лупы. Можно нажать Ctrl + 2, на Mac — ⌘ + 2. Это каталог моделей. Введи в поиск Qwen2.5-1.5B-Instruct. Для первой проверки я выбрал небольшую модель, которая умеет вести диалог.",
    "choices": [
      [
        "Есть несколько вариантов",
        "chooseLM"
      ],
      [
        "Поиск ничего не нашёл",
        "findLM"
      ],
      [
        "Модель уже скачана",
        "loadLM"
      ]
    ],
    "link": [
      "Как устроен каталог",
      "https://lmstudio.ai/docs/app/basics/download-model"
    ]
  },
  "findLM": {
    "title": "Если поиск пуст",
    "text": "Проверь интернет и попробуй короткий запрос Qwen. Поищи в названии Instruct — такую модель учили отвечать на просьбы. Для проверки подойдёт и другая небольшая модель для чата из рекомендаций программы.",
    "choices": [
      [
        "Нашёл вариант",
        "chooseLM"
      ],
      [
        "Попробовать через интернет",
        "free"
      ]
    ]
  },
  "chooseLM": {
    "title": "Какой файл скачать",
    "text": "Открой модель в каталоге. Если есть выбор, возьми GGUF — это формат файла с моделью. Для начала оставь предложенный программой вариант, если хватает памяти. Посмотри размер рядом с Download, нажми эту кнопку и дождись окончания загрузки. Программа сама сохранит файл.",
    "choices": [
      [
        "Загрузка закончилась",
        "loadLM"
      ],
      [
        "Хочу найти другую модель",
        "discover"
      ],
      [
        "Не хватает памяти",
        "hardware"
      ]
    ]
  },
  "loadLM": {
    "title": "Проверим модель в LM Studio",
    "text": "Открой Chat в самой LM Studio. Нажми на список моделей вверху, выбери скачанную и дождись загрузки. Напиши «Привет! Как тебя зовут?». Если появится ответ, можно соединять две программы.",
    "choices": [
      [
        "Есть ответ",
        "startServer"
      ],
      [
        "Не вижу модель в списке",
        "discover"
      ],
      [
        "Модель не загружается",
        "hardware"
      ]
    ]
  },
  "startServer": {
    "title": "Как Таверна получит ответ",
    "text": "Открой раздел Developer в LM Studio. Если он скрыт, включи режим Developer внизу окна. Выбери загруженную модель и запусти сервер переключателем Status. Когда появится Running, оставь программу открытой. Теперь она может принимать сообщения от Таверны.",
    "choices": [
      [
        "Вижу Running",
        "lmAddress"
      ],
      [
        "Сначала загрузить модель",
        "loadLM"
      ],
      [
        "Не удаётся запустить сервер",
        "serverHelp"
      ]
    ],
    "link": [
      "Запуск сервера LM Studio",
      "https://lmstudio.ai/docs/developer/core/server"
    ]
  },
  "serverHelp": {
    "title": "Если сервер не запускается",
    "text": "Проверь, отвечает ли модель в Chat самой LM Studio. Если да, вернись в Developer. Если программа пишет, что порт занят, выбери другой свободный порт в настройках сервера и повтори запуск. Запомни новый номер.",
    "choices": [
      [
        "Вернуться к запуску",
        "startServer"
      ],
      [
        "Проверить модель",
        "loadLM"
      ],
      [
        "Другая ошибка",
        "support"
      ]
    ]
  },
  "lmAddress": {
    "title": "Какой адрес скопировать",
    "text": "В Developer найди адрес работающего сервера. Например, если видишь http://127.0.0.1:1234, для подключения нам понадобится http://127.0.0.1:1234/v1. Оставь свой номер порта и добавь /v1 только один раз.",
    "choices": [
      [
        "Адрес готов",
        "lmPlug"
      ],
      [
        "Таверна на другом устройстве",
        "separate"
      ],
      [
        "Где взять адрес?",
        "urlProblem"
      ]
    ],
    "link": [
      "Примеры адресов LM Studio",
      "https://lmstudio.ai/docs/developer/openai-compat"
    ]
  },
  "lmPlug": {
    "title": "Возвращаемся в Таверну",
    "text": "Нажми на розетку вверху. В списке API выбери Chat Completion, а в списке источников — Custom. Вставь адрес с /v1 в поле адреса сервера. Если в LM Studio авторизация отключена, поле ключа оставь пустым.",
    "choices": [
      [
        "Всё заполнил",
        "lmConnect"
      ],
      [
        "Где взять адрес?",
        "lmAddress"
      ],
      [
        "У меня включена авторизация",
        "lmAuth"
      ],
      [
        "Не вижу нужного пункта",
        "routeHelp"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#main_api",
    "route": {
      "type": "openai",
      "source": "custom"
    },
    "readyTarget": "#custom_api_url_text"
  },
  "lmAuth": {
    "title": "Ключ для местного сервера",
    "text": "В настройках сервера LM Studio открой управление токенами доступа. Создай токен для Таверны и вставь его в поле ключа под розеткой. Храни его в секрете.",
    "choices": [
      [
        "Ключ на месте",
        "lmConnect"
      ],
      [
        "Не вижу настроек",
        "serverHelp"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#api_key_custom",
    "requiresRoute": "lmPlug"
  },
  "lmConnect": {
    "title": "Выбор запущенной модели",
    "text": "Нажми «Подключиться». Выбери ту же модель, которая только что отвечала тебе в LM Studio. Если вместо списка видишь поле для имени, скопируй идентификатор модели из Developer.",
    "choices": [
      [
        "Есть соединение",
        "online"
      ],
      [
        "Список пуст",
        "lmFix"
      ],
      [
        "Нет соединения",
        "lmFix"
      ],
      [
        "Вижу код ошибки",
        "code"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#custom_model_id, #model_custom_select, #api_button_openai",
    "requiresRoute": "lmPlug"
  },
  "lmFix": {
    "title": "Сверим обе программы",
    "text": "В LM Studio проверь, что сервер показывает Running и модель загружена. Сравни номер порта с адресом в Таверне. В конце адреса должно быть одно /v1. Если программы работают на разных компьютерах, этот пример адреса не подойдёт.",
    "choices": [
      [
        "Повторить подключение",
        "lmPlug"
      ],
      [
        "Запустить сервер",
        "startServer"
      ],
      [
        "Разные компьютеры",
        "separate"
      ],
      [
        "Всё совпадает, но ответа нет",
        "support"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#custom_api_url_text",
    "requiresRoute": "lmPlug"
  },
  "useGGUF": {
    "title": "Если файл уже скачан",
    "text": "На Windows можно взять KoboldCpp по ссылке ниже. Скачай готовую программу для Windows из раздела Assets, запусти её и в окне выбора модели укажи свой файл .gguf. Нажми Launch и дождись адреса сервера.",
    "choices": [
      [
        "Адрес появился",
        "cpp"
      ],
      [
        "Хочу пройти установку с нуля через LM Studio",
        "installLM"
      ],
      [
        "Не хватает памяти",
        "hardware"
      ]
    ],
    "link": [
      "Выпуски KoboldCpp",
      "https://github.com/LostRuins/koboldcpp/releases"
    ]
  },
  "account": {
    "title": "Аккаунт и ключ",
    "text": "С аккаунтом ты можешь зайти на сайт. Чтобы Таверна тоже могла обращаться к модели, сервис должен разрешить доступ через API. Иногда для этого достаточно войти через Таверну. Иногда на сайте надо получить секретный код — ключ. Условия для API могут отличаться от подписки на чат.",
    "choices": [
      [
        "Показать шаги для моего сервиса",
        "service"
      ],
      [
        "У меня подписка ChatGPT",
        "plus"
      ],
      [
        "Хочу обойтись без аккаунта",
        "guest"
      ]
    ]
  },
  "urlHelp": {
    "title": "Что за ссылка?",
    "text": "Если по ней ты уже открыл Таверну, это адрес самой Таверны. Для подключения нужен отдельный адрес для запросов к модели. Уточни у отправителя, какой выбрать тип API, что вставить в Base URL, как называется модель и нужен ли ключ.",
    "choices": [
      [
        "Теперь знаю тип подключения",
        "address"
      ],
      [
        "Это ссылка на персонажа",
        "cardURL"
      ],
      [
        "Выбрать подключение самостоятельно",
        "free"
      ]
    ]
  },
  "missing": {
    "title": "Где взять данные для доступа",
    "text": "Если ты работаешь с чужим проектом, попроси владельца дать тебе доступ и указать название проекта и модели. Если это твой аккаунт, открой кабинет разработчика сервиса и проверь, доступен ли API. Можно начать и без настройки проекта.",
    "choices": [
      [
        "Выбрать свой сервис",
        "service"
      ],
      [
        "Начать с AI Horde",
        "guest"
      ],
      [
        "Разобраться, что такое API",
        "keyInfo"
      ]
    ]
  },
  "guide": {
    "title": "Что написано в инструкции?",
    "text": "Давай найдём первый шаг, на котором ты остановился. Если там предлагают выбрать API, ищи рядом название сервиса или адрес. Если просят импортировать файл, посмотри, есть ли под инструкцией ссылка на скачивание.",
    "choices": [
      [
        "Указано название сервиса",
        "service"
      ],
      [
        "Вижу адрес сервера",
        "address"
      ],
      [
        "Нужно скачать файл",
        "downloadFile"
      ],
      [
        "Написано запустить модель",
        "localStart"
      ],
      [
        "Не понимаю, с чего начать",
        "free"
      ]
    ]
  },
  "downloadFile": {
    "title": "Как получить файл",
    "text": "Открой ссылку автора в соседней вкладке. Найди «Скачать» или Download и сохрани файл на устройство. Обычно он попадает в «Загрузки». Если автор прислал только скриншот настроек, попроси у него оригинал файла.",
    "choices": [
      [
        "Файл скачан",
        "file"
      ],
      [
        "Не знаю, что это за файл",
        "unknown"
      ],
      [
        "Хочу пока без него",
        "@chat"
      ]
    ]
  },
  "unzip": {
    "title": "Распаковка",
    "text": "Найди скачанный ZIP в «Загрузках». В Windows нажми правой кнопкой и выбери «Извлечь всё». На Mac дважды щёлкни архив. На телефоне открой его в приложении для файлов и выбери извлечение. В получившейся папке поищи инструкцию или README.",
    "choices": [
      [
        "Есть инструкция",
        "guide"
      ],
      [
        "Вижу только файлы",
        "file"
      ]
    ]
  },
  "noCards": {
    "title": "Если в библиотеке пусто",
    "text": "Сначала очисти поиск и выбери «Все». По-прежнему пусто? Можно создать персонажа прямо здесь. Если тебе понравился герой на сайте с карточками, найди у автора Download или Export и сохрани оригинал карточки для SillyTavern.",
    "choices": [
      [
        "Посмотреть сайты",
        "catalog"
      ],
      [
        "Создать своего",
        "create"
      ],
      [
        "Скачал карточку",
        "cardFile"
      ],
      [
        "Персонажи появились",
        "pick"
      ]
    ],
    "panel": "right-nav-panel",
    "link": [
      "Где искать готовые карточки",
      "https://t.me/glypa_taverna/48"
    ]
  },
  "getLore": {
    "title": "Книги и записи",
    "text": "Нажми на значок книги вверху. Здесь можно создавать и редактировать лорбуки. Если хочешь поселить в нём наш сундук, сделаем свою книгу. Если автор уже прислал готовую, её можно импортировать.",
    "choices": [
      [
        "Создать с нуля",
        "newBook"
      ],
      [
        "Загрузить файл",
        "importBook"
      ],
      [
        "Открыть готовую книгу",
        "newEntry"
      ]
    ],
    "panel": "WorldInfo",
    "target": "#world_editor_select"
  },
  "beforeSend": {
    "title": "Чат открыт",
    "text": "Чат открыт. Приветствие мог заранее написать автор карточки. Таверна пока не видит подключения к модели. Давай откроем розетку и разберёмся, как получить первый ответ.",
    "choices": [
      [
        "Помоги подключить ИИ",
        "ready"
      ],
      [
        "Проверить подключение",
        "check"
      ]
    ]
  },
  "whichLaunch": {
    "title": "Как ты сюда попал?",
    "text": "Если открываешь ссылку, которую тебе дали, сохрани её в закладках. Если запускаешь Таверну из папки на компьютере или через Termux на телефоне, в следующий раз сначала запусти её так же. Для местной модели понадобится ещё раз открыть программу с моделью.",
    "choices": [
      [
        "По ссылке",
        "remote"
      ],
      [
        "Из папки на Windows",
        "win"
      ],
      [
        "Через Termux",
        "android"
      ],
      [
        "Из терминала на компьютере",
        "linux"
      ],
      [
        "Снова запустить LM Studio",
        "loadLM"
      ]
    ]
  },
  "chest": {
    "title": "Последний ключ",
    "text": "Помнишь Грету и голодный сундук у кровати? Расскажу, чем у меня закончилась эта история.\n\nЯ всё-таки пробрался наверх. Дверь открыта, на кровати никто не спал. А сундук сидит у окна, читает расписание почтовых карет и тихонько ругается.\n\nТут внизу зазвенели бубенцы. Сундук захлопнул крышку, отрастил четыре коротенькие ножки и потопал к лестнице. А у него в замке… ключ от комнаты.",
    "choices": [
      [
        "За ним!",
        "ledger"
      ],
      [
        "Спросим Грету, кому она сдала комнату",
        "registerGuest"
      ]
    ],
    "face": "thinking"
  },
  "ledger": {
    "title": "У стойки",
    "text": "Я за ним. Я-то думал, на таких ножках он до утра спускаться будет. А он сел на перила и съехал вниз.\n\nВнизу сундук встал на цыпочки, положил ключ на стойку и спросил у Греты, сколько с него за вторую ночь.\n\n— Погоди, — говорю. — А где тот, кто тут жил?",
    "choices": [
      [
        "И что ответила Грета?",
        "reveal"
      ]
    ],
    "face": "thinking"
  },
  "registerGuest": {
    "title": "Книга постояльцев",
    "text": "Я спрыгнул на стойку и заглянул Грете через плечо. В книге напротив нашей комнаты написано «Господин Дубб. Две ночи. Разбудить к вечерней карете».\n\n— Грета, а где этот господин Дубб?\n\nСзади кто-то вежливо кашлянул. Мне прямо в хвост.",
    "choices": [
      [
        "Обернуться",
        "reveal"
      ]
    ],
    "face": "thinking"
  },
  "reveal": {
    "title": "Господин Дубб",
    "text": "— Да вот же он, — говорит Грета и кивает на сундук.\n\n— Очень приятно, — скрипнул тот. — А вы, я так понимаю, местный кот?\n\nПредставляешь? Сундук сам снял комнату! Он мимик. Такие существа умеют прикидываться вещами. Господин Дубб выбрал сундук, потому что так дешевле ездить в почтовой карете.\n\nИ тут кучер в дверях спрашивает, кого ему записывать. Пассажира или багаж?",
    "choices": [
      [
        "Багаж. Он же экономит!",
        "baggage"
      ],
      [
        "Пассажира. Ему и билет положен",
        "passenger"
      ]
    ],
    "face": "happy"
  },
  "baggage": {
    "title": "За полцены",
    "text": "— Багаж, — сказал я. Дубб благодарно подмигнул мне замочной скважиной.\n\n— Тогда на крышу, — кивнул кучер. — А пирожок с капустой я отдам кому-нибудь из пассажиров.\n\nКрышка медленно приоткрылась.\n\n— Простите. С какой, вы сказали, начинкой?",
    "choices": [
      [
        "Кажется, он передумал",
        "farewell"
      ]
    ],
    "face": "thinking"
  },
  "passenger": {
    "title": "Один взрослый билет",
    "text": "— Пассажира, — сказал я.\n\nДубб уже открыл было крышку, чтобы возмутиться, но кучер успел добавить, что к билету полагается горячий пирожок с капустой.\n\n— У окна, пожалуйста, — сказал Дубб.",
    "choices": [
      [
        "Проводить Дубба",
        "farewell"
      ]
    ],
    "face": "thinking"
  },
  "farewell": {
    "title": "Счастливого пути, господин Дубб!",
    "text": "Дубб купил билет, забрал пирожок и устроился у окна и уехал. На прощание помахал нам носовым платком. Где он его хранил, можешь не спрашивать.\n\nГрета повесила ключ обратно на крючок.\n— Ну что, Силли, теперь комнату можно сдавать?\n— Погоди. Я на всякий случай спрошу у шкафа.\n\nВот и всё. Вдвоём расследовать куда веселее. А если в твоём чате у Греты всё сложится иначе, мне ужасно любопытно, что там придумаете вы.",
    "choices": [
      [
        "Рассказать ещё раз",
        "chest"
      ],
      [
        "У меня ещё вопрос",
        "topics"
      ],
      [
        "Закрыть",
        "@close"
      ]
    ],
    "face": "happy"
  },
  "finish": {
    "title": "Первое знакомство позади",
    "face": "happy",
    "panel": "chat",
    "text": "Ну вот, дальше вы с героем можете сами решать, куда повернёт ваша история. Я пока допью чай…\n\nЧуть не забыл! Помнишь, Грета просила не кормить сундук у кровати? Так вот, я выяснил, куда делся предыдущий постоялец. Рассказать?",
    "choices": [
      [
        "Да! Так что там с сундуком?",
        "chest"
      ],
      [
        "В другой раз. У меня вопрос",
        "topics"
      ],
      [
        "Закрыть",
        "@close"
      ]
    ]
  },
  "findAdd": {
    "title": "Где кнопка «Добавить»?",
    "text": "Открой крайний справа раздел «Персонажи». Если сейчас видишь карточку сохранённого героя, нажми «Библиотека». Найди «Добавить» над списком, открой меню и выбери «Добавить персонажа».",
    "choices": [
      [
        "Перейти к имени",
        "heroName"
      ],
      [
        "Показать меню добавления",
        "create"
      ]
    ],
    "panel": "right-nav-panel",
    "target": "[aria-controls=\"clear-library-add-panel\"]"
  },
  "heroName": {
    "title": "Имя персонажа",
    "text": "Впиши имя в первую строку под кнопкой «Библиотека», над аватаркой. Для нашей истории подойдёт «Грета». Портрет можно добавить позже.",
    "choices": [
      [
        "Имя вписано",
        "describe"
      ],
      [
        "Не вижу строку имени",
        "nameHelp"
      ]
    ],
    "panel": "right-nav-panel",
    "target": "#character_name_pole"
  },
  "nameHelp": {
    "title": "Куда вписать имя?",
    "text": "Прокрути карточку вверх. Нужна первая строка под «Библиотекой». В английском интерфейсе в ней написано Name this character. Если там уже есть имя, его можно оставить.",
    "choices": [
      [
        "Имя на месте",
        "describe"
      ],
      [
        "Где создать карточку?",
        "findAdd"
      ]
    ],
    "panel": "right-nav-panel",
    "target": "#character_name_pole"
  },
  "saveHero": {
    "title": "Сохрани персонажа",
    "text": "Вернись к аватарке. Справа от неё нажми на человечка с галочкой («Создать персонажа» / Create Character). Стрелку «Библиотека» пока не трогай. После сохранения Таверна сама покажет список героев.",
    "choices": [
      [
        "Проверить сохранение",
        "savedHero"
      ],
      [
        "Не вижу кнопку или ничего не произошло",
        "saveHelp"
      ]
    ],
    "panel": "right-nav-panel",
    "target": "#create_button_label"
  },
  "saveHelp": {
    "title": "Карточка всё ещё открыта?",
    "text": "Проверь имя вверху. Пока пишется ответ, Таверна не создаёт персонажей. Дождись окончания генерации. Если только что нажал на галочку, подожди уведомления о создании или ошибке. Не нажимай повторно, пока идёт сохранение.",
    "choices": [
      [
        "Проверить имя",
        "heroName"
      ],
      [
        "Вернуться к кнопке сохранения",
        "saveHero"
      ]
    ],
    "panel": "right-nav-panel",
    "target": "#create_button_label"
  },
  "savedHero": {
    "title": "Найди героя в библиотеке",
    "text": "После сохранения Таверна выделяет нового героя в списке. Нажми на его портрет. Если его не видно, выбери «Все», очисти фильтры и введи имя в поиск.",
    "choices": [
      [
        "Чат открылся",
        "send"
      ],
      [
        "Не нахожу персонажа",
        "findHero"
      ],
      [
        "Где добавить примеры речи?",
        "voice"
      ]
    ],
    "panel": "right-nav-panel"
  },
  "findHero": {
    "title": "Где моя карточка?",
    "text": "Удали текст из поиска и проверь вкладку «Все». Если уведомления о создании не было, снова открой «Добавить персонажа». Проверь, остался ли там твой черновик. Если герой уже в списке, повторно создавать его не нужно.",
    "choices": [
      [
        "Вижу героя",
        "pick"
      ],
      [
        "Проверить черновик",
        "create"
      ]
    ],
    "panel": "right-nav-panel"
  },
  "chooseHero": {
    "title": "Сначала выбери героя",
    "text": "Сейчас я не вижу открытого чата с персонажем. Нажми на портрет героя в библиотеке и дождись, пока появится его имя в чате. Если ты ещё создаёшь карточку, давай закончим её.",
    "choices": [
      [
        "Проверить открытый чат",
        "send"
      ],
      [
        "Найти героя",
        "findHero"
      ],
      [
        "Создать персонажа",
        "create"
      ]
    ],
    "panel": "right-nav-panel",
    "target": "#rm_print_characters_block .character_select .avatar"
  },
  "identifyPreset": {
    "title": "Как определить тип пресета?",
    "text": "Открой страницу, где скачал файл. Ищи подпись Chat Completion или Text Completion рядом с названием пресета. Сравни её с полем API под розеткой. По одному расширению .json или названию сервиса тип определить нельзя.",
    "choices": [
      [
        "Тип совпал",
        "backup"
      ],
      [
        "Нужен другой API",
        "ready"
      ],
      [
        "Есть только файл без описания",
        "unknown"
      ],
      [
        "Это шаблон или лорбук",
        "file"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#main_api"
  },
  "routeHelp": {
    "title": "Где выбрать подключение?",
    "text": "Открой розетку вверху. Сначала выбери тип в списке API. Для Chat Completion и Text Completion под ним появится второй список. Там выбирают сервис или программу. Если нужного пункта нет, сверим инструкцию.",
    "choices": [
      [
        "Показать нужный список",
        "@retry"
      ],
      [
        "Выбрать другой способ",
        "ready"
      ],
      [
        "У меня инструкция",
        "guide"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#main_api",
    "recovery": true
  },
  "keyHelp": {
    "title": "Где взять доступ?",
    "text": "Если у тебя есть только логин и пароль, открой кабинет разработчика своего сервиса. Найди API Keys или Tokens. Проверь, доступна ли модель и как оплачиваются запросы. Не присылай мне пароль или ключ.",
    "choices": [
      [
        "Вернуться к полю",
        "@retry"
      ],
      [
        "У меня нет этих данных",
        "missing"
      ],
      [
        "Появилась ошибка с номером",
        "code"
      ],
      [
        "Потерял ключ",
        "hiddenKey"
      ]
    ],
    "panel": "rm_api_block",
    "recovery": true
  },
  "routerHelp": {
    "title": "Не открывается OpenRouter?",
    "text": "Проверь, разрешил ли браузер открыть окно авторизации. Если ты уже вошёл на сайт, вернись в Таверну. Можно также создать отдельный ключ в кабинете OpenRouter и вставить его вручную.",
    "choices": [
      [
        "Повторить вход",
        "routerLogin"
      ],
      [
        "Ввести ключ вручную",
        "routerKey"
      ],
      [
        "Есть код ошибки",
        "code"
      ]
    ],
    "recovery": true
  },
  "urlProblem": {
    "title": "Что не получается с адресом?",
    "text": "Сверь адрес со строкой Base URL или API URL в инструкции. Для местной модели адрес даёт запущенная программа. Не вставляй туда ссылку на обычный чат или ключ.",
    "choices": [
      [
        "Где исправить адрес?",
        "fixAddress"
      ],
      [
        "Показать поле ещё раз",
        "@retry"
      ],
      [
        "Есть только ссылка",
        "urlHelp"
      ],
      [
        "У меня местная модель",
        "local"
      ],
      [
        "Нет соединения",
        "offline"
      ]
    ],
    "panel": "rm_api_block",
    "recovery": true
  },
  "modelsHelp": {
    "title": "Модель не появилась?",
    "text": "Проверь, открыт ли нужный сервис под розеткой и какое состояние подключения указано. Для своего сервера сравни название модели с идентификатором в программе.",
    "choices": [
      [
        "Список пуст",
        "empty"
      ],
      [
        "Нет соединения",
        "offline"
      ],
      [
        "Есть код ошибки",
        "code"
      ],
      [
        "Вернуться к выбору",
        "@retry"
      ]
    ],
    "panel": "rm_api_block",
    "recovery": true
  },
  "templateHelp": {
    "title": "Шаблон недоступен",
    "text": "Сверь тип API под розеткой с инструкцией автора. Если нужен Chat Completion, проверь, не относится ли этот шаг только к Text Completion. Не загружай один и тот же файл во все разделы подряд.",
    "choices": [
      [
        "Сверить название файла",
        "templates"
      ],
      [
        "Проверить тип API",
        "presetType"
      ],
      [
        "Мне нужен менеджер промптов",
        "blocks"
      ],
      [
        "Вернуться к комплекту",
        "pack"
      ]
    ],
    "recovery": true
  },
  "slowCloud": {
    "title": "Сервис долго отвечает",
    "text": "Если кнопка остановки всё ещё видна, сервис может готовить ответ. Дождись окончания или останови запрос возле строки ввода. После этого проверь одну короткую реплику. У платной модели повторная попытка тоже может стоить денег.",
    "choices": [
      [
        "Создать ответ заново",
        "retryAnswer"
      ],
      [
        "Проверить соединение",
        "verifyFix"
      ],
      [
        "Ответ пришёл",
        "end"
      ],
      [
        "Есть код ошибки",
        "code"
      ],
      [
        "Ответ пустой",
        "silent"
      ],
      [
        "Нет соединения",
        "offline"
      ]
    ],
    "recovery": true
  },
  "fetchIssue": {
    "title": "Не удалось получить ответ",
    "text": "Таверна не смогла получить ответ по сети. Проверь, открываются ли другие сайты на устройстве, где она запущена. Если интернет работает, вернись к розетке и нажми «Подключиться». Посмотри, появится ли уточнение.",
    "choices": [
      [
        "Что указано в настройках подключения?",
        "findProvider"
      ],
      [
        "Проверить соединение",
        "verifyFix"
      ],
      [
        "Проверить адрес",
        "address"
      ],
      [
        "Проверить местную модель",
        "local"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ]
    ],
    "recovery": true
  },
  "openDraft": {
    "title": "Открой новую карточку",
    "text": "Пока я не вижу формы создания. Нажми «Добавить» → «Добавить персонажа» и дождись появления аватарки и строки имени. Если карточка уже сохранена, найдём её в библиотеке.",
    "choices": [
      [
        "Показать строку имени",
        "heroName"
      ],
      [
        "Не вижу «Добавить»",
        "findAdd"
      ],
      [
        "Найти сохранённого героя",
        "findHero"
      ]
    ],
    "panel": "right-nav-panel",
    "target": "#clear-library-add-panel .fa-user-plus"
  },
  "noName": {
    "title": "Для создания нужно имя",
    "text": "В первой строке над аватаркой впиши имя персонажа, например «Грета». Без имени Таверна не сохранит карточку.",
    "choices": [
      [
        "Имя введено",
        "describe"
      ],
      [
        "Где эта строка?",
        "nameHelp"
      ]
    ],
    "panel": "right-nav-panel",
    "target": "#character_name_pole"
  },
  "hordeChoose": {
    "title": "Выбери модель Horde",
    "text": "Для ответа нужна хотя бы одна модель. Открой «Модели» и нажми на название. Когда оно появится в поле, сможем перейти в чат.",
    "choices": [
      [
        "Проверить выбор",
        "@chat"
      ],
      [
        "Список пуст",
        "emptyHorde"
      ],
      [
        "Настроить подключение заново",
        "horde"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#horde_model",
    "requiresRoute": "horde"
  },
  "routeReset": {
    "title": "Проверим выбранный сервис",
    "text": "В поле подключения теперь другой сервис. Верни прежние настройки или начни с выбора подключения. Вставляй ключ только в поле того сервиса, который его выдал.",
    "choices": [
      [
        "Вернуться к выбору подключения",
        "ready"
      ],
      [
        "У меня есть инструкция",
        "guide"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#main_api"
  },
  "setupDone": {
    "title": "Дальше к пресету?",
    "text": "Соединение есть. Вернёмся к файлу? Сверь выбранный API с описанием пресета, прежде чем его импортировать.",
    "choices": [
      [
        "Вернуться к пресету",
        "presetType"
      ],
      [
        "Выбрать персонажа",
        "people"
      ],
      [
        "Проверить модель",
        "test"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#main_api"
  },
  "hasDraft": {
    "title": "Сначала закончим карточку",
    "text": "На экране ещё открыта новая карточка. Если хочешь оставить героя, нажми на человечка с галочкой рядом с аватаркой и дождись уведомления. Стрелка «Библиотека» карточку не сохраняет.",
    "choices": [
      [
        "Как сохранить?",
        "saveHero"
      ],
      [
        "Вернуться к имени",
        "heroName"
      ],
      [
        "Как заполнить описание?",
        "describe"
      ]
    ],
    "panel": "right-nav-panel",
    "target": "#create_button_label"
  },
  "findDescription": {
    "title": "Где описание?",
    "text": "Прокрути карточку ниже аватарки и заметок автора. Ищи большое поле Description. Если захочешь, оставь его пустым и вернись к нему позже.",
    "choices": [
      [
        "Показать пример описания",
        "describe"
      ],
      [
        "Перейти к первому сообщению",
        "greeting"
      ]
    ],
    "panel": "right-nav-panel",
    "target": "#description_textarea"
  },
  "findGreeting": {
    "title": "Где приветствие?",
    "text": "Прокрути ниже поля Description. В поле First message впиши реплику от лица героя. Её увидит тот, кто начнёт с ним новый чат.",
    "choices": [
      [
        "Вернуться к примеру",
        "greeting"
      ],
      [
        "Перейти к сохранению",
        "saveHero"
      ]
    ],
    "panel": "right-nav-panel",
    "target": "#firstmessage_textarea"
  },
  "orientation": {
    "title": "Три значка для начала",
    "text": "Вверху найди розетку. Там подключим ИИ и проверим, приходят ли ответы. Под ползунками выбирают, как он будет писать. А крайняя справа карточка с портретом открывает библиотеку героев.\n\nОстальные кнопки подождут. Я иногда одной лапой нажимаю сразу две.",
    "choices": [
      [
        "К подключению",
        "ready"
      ],
      [
        "Сменить язык",
        "ui"
      ],
      [
        "Показать остальные разделы",
        "tour"
      ]
    ],
    "link": [
      "Обзор интерфейса на русском",
      "https://blog.spacehey.com/entry?id=1386197"
    ]
  },
  "googleStart": {
    "title": "Где взять доступ к Gemini",
    "text": "Открой Google AI Studio по ссылке и войди в аккаунт Google. Это сайт, где можно дать Таверне доступ к модели. Если появится предложение принять условия, прочитай их.\n\nНайди раздел API Keys («Ключи API»). Что у тебя на экране?",
    "choices": [
      [
        "Вижу список ключей",
        "googleCreate"
      ],
      [
        "Уже есть ключ",
        "studio"
      ],
      [
        "Сервис недоступен",
        "googleUnavailable"
      ],
      [
        "Что такое ключ?",
        "keyInfo"
      ]
    ],
    "link": [
      "Открыть Google AI Studio",
      "https://aistudio.google.com/apikey"
    ]
  },
  "googleCreate": {
    "title": "Создаём ключ",
    "text": "Нажми Create API key. Дай ключу понятное имя, например Tavern. Выбери свой проект или создай новый, если список пуст. Проект объединяет ключи, лимиты и расходы. Проверь тариф, прежде чем отправлять запросы.\n\nСкопируй ключ. Вставим его в отдельное поле под розеткой. В чат его не отправляй, даже мне.",
    "choices": [
      [
        "Ключ скопирован",
        "studio"
      ],
      [
        "Не вижу проекта",
        "googleProject"
      ],
      [
        "Другой сервис",
        "service"
      ]
    ],
    "link": [
      "Инструкция Google по ключам",
      "https://ai.google.dev/gemini-api/docs/api-key?hl=ru"
    ]
  },
  "googleProject": {
    "title": "Проект в AI Studio",
    "text": "Открой Dashboard → Projects. Если у тебя уже есть проект в Google Cloud, найди его через Import projects. Для первого знакомства можно создать отдельный проект в окне создания ключа. Если у аккаунта нет нужных прав, выбери другой способ подключения.",
    "choices": [
      [
        "Проект появился",
        "googleCreate"
      ],
      [
        "Другой способ",
        "free"
      ]
    ],
    "link": [
      "Как импортировать проект · Google",
      "https://ai.google.dev/gemini-api/docs/api-key?hl=ru#import-projects"
    ]
  },
  "googleUnavailable": {
    "title": "Если AI Studio не открывается",
    "text": "Если Google пишет, что сервис недоступен для твоего региона или аккаунта, менять настройки Таверны пока бесполезно. Давай выберем другой способ. Если сайт открылся и ошибка появилась уже в Таверне, покажу, где искать причину.",
    "choices": [
      [
        "Попробовать AI Horde",
        "guest"
      ],
      [
        "Другой сервис",
        "cloudStart"
      ],
      [
        "Ошибка в Таверне",
        "trouble"
      ]
    ]
  },
  "tested": {
    "title": "Ответ пришёл",
    "text": "Вот теперь можно звать Грету. Хочешь обмениваться короткими репликами или читать целые сцены? На манеру письма влияют настройки ответа. Их можно загрузить готовым набором. Он называется пресетом.",
    "choices": [
      [
        "Покажи, как выбрать пресет",
        "preset"
      ],
      [
        "Оставлю как есть",
        "@chat"
      ]
    ]
  },
  "presetFind": {
    "title": "Как выбрать файл",
    "text": "В подборке выбери автора и открой его пост с нужной версией. Например, у Wildtourist есть разные выпуски. Сверь название модели, тип подключения и инструкцию именно к этому выпуску. Скачай файл пресета на устройство. Если это архив с несколькими файлами, разберём их по очереди.",
    "choices": [
      [
        "Скачал JSON",
        "presetType"
      ],
      [
        "Скачал архив",
        "unzip"
      ],
      [
        "Не знаю, что выбрать",
        "identifyPreset"
      ],
      [
        "Пока без пресета",
        "@chat"
      ]
    ],
    "link": [
      "Подборка пресетов и их авторы",
      "https://t.me/glypa_taverna/45"
    ]
  },
  "presetVsTemplate": {
    "title": "Ползунки или свиток?",
    "text": "Под ползунками ты выбираешь пресет генерации. Для Chat Completion там же могут быть инструкции о стиле ответа. Свиток отвечает за то, как Таверна собирает текст для модели. Если в гайде отдельно упомянуты Context или Instruct, это файлы для свитка.",
    "choices": [
      [
        "У меня пресет",
        "presetType"
      ],
      [
        "Файл для свитка",
        "templates"
      ],
      [
        "Показать блоки инструкций",
        "blocks"
      ]
    ]
  },
  "comparePresets": {
    "title": "Как услышать разницу",
    "text": "Попробуй задать Грете один и тот же вопрос в двух новых чатах. Оставь ту же модель и ту же карточку, поменяй только пресет. Сравни длину ответа, манеру речи и то, оставляет ли Грета тебе право решать, что делать дальше. Для верности попробуй пару реплик.",
    "choices": [
      [
        "К разговору",
        "@chat"
      ],
      [
        "Где старый чат?",
        "history"
      ],
      [
        "Герой отвечает за меня",
        "me"
      ]
    ]
  },
  "buildHero": {
    "title": "С чего начать описание",
    "text": "Представь, где твой герой впервые встретит гостя. Что заметит? Что сделает?\n\nПопробуй показать заботу Греты через действие.\n\n«Заметив, что гость дрожит, Грета молча пододвигает ему миску супа. Плату за ужин вписывает в счёт».\n\nУже слышно, какой у неё характер. Подробности про весь тракт оставим для лорбука.",
    "choices": [
      [
        "Как устроен шаблон?",
        "structure"
      ],
      [
        "Вернуться к описанию",
        "describe"
      ],
      [
        "Как начать сцену?",
        "greeting"
      ],
      [
        "Что значат {{char}} и {{user}}?",
        "macrosHero"
      ]
    ],
    "panel": "right-nav-panel",
    "target": "#description_textarea",
    "link": [
      "Подробный разбор карточки на английском",
      "https://rentry.org/statuobotmakie"
    ]
  },
  "macrosHero": {
    "title": "Чьё имя появится в тексте?",
    "text": "Вместо {{char}} Таверна подставит имя героя, а вместо {{user}} — имя твоей персоны. Допустим, ты играешь за Лиса. Тогда «{{char}} спрашивает, дома ли {{user}}» превратится в «Грета спрашивает, дома ли Лис».\n\nМожно и просто писать имена. Скобки удобны, когда меняешь роли.",
    "choices": [
      [
        "К описанию",
        "describe"
      ],
      [
        "К первой реплике",
        "greeting"
      ]
    ],
    "link": [
      "Шаблоны для создания персонажей",
      "https://huggingface.co/sphiratrioth666/Character_Generation_Templates/tree/main"
    ]
  },
  "voiceIntro": {
    "title": "Как говорит твой герой",
    "text": "Первое сообщение задаёт тон. Хочешь короткую переписку? Начни с пары фраз. Для ролевой сцены добавь действие и оставь собеседнику выбор.\n\nЧтобы Грета и дальше говорила в том же духе, можно дать ей несколько примеров. Если карточка ещё не сохранена, сперва сохрани её. Примеры добавим потом.",
    "choices": [
      [
        "Как сохранить карточку?",
        "saveHero"
      ],
      [
        "Вернуться к первой реплике",
        "greeting"
      ]
    ]
  },
  "voice": {
    "title": "Примеры диалогов",
    "text": "Открой портрет сохранённого героя в библиотеке. В его карточке нажми «Расширенное описание» и прокрути до поля «Примеры диалогов» (Examples of dialogue). Сюда можно вписать короткие разговоры, чтобы показать ИИ, как герой шутит, спорит или уходит от ответа.",
    "choices": [
      [
        "Вижу поле",
        "voiceSample"
      ],
      [
        "К библиотеке",
        "people"
      ],
      [
        "Ещё нет персонажа",
        "create"
      ]
    ],
    "panel": "right-nav-panel",
    "target": "#advanced_div"
  },
  "voiceSample": {
    "title": "Один пример для Греты",
    "text": "Вместо {{user}} появится твоё имя, вместо {{char}} — имя героя. Каждую новую ситуацию начинай с отдельной строки <START>. Вот целый пример, который можно вставить в поле.\n\n<START>\n{{user}}: А сундук кусается?\n{{char}}: Только если его гладить против шерсти.\n{{user}}: У него есть шерсть?!\n{{char}}: Тише. Он и так из-за неё переживает.\n\nЗакрой расширенное описание, когда закончишь. В истории чата этот пример не появится.",
    "choices": [
      [
        "К разговору",
        "@chat"
      ],
      [
        "Другой пример",
        "shortVoice"
      ],
      [
        "К персонажам",
        "people"
      ]
    ],
    "link": [
      "О полях карточки в документации",
      "https://docs.sillytavern.app/usage/core-concepts/characterdesign/"
    ]
  },
  "shortVoice": {
    "title": "Как в мессенджере",
    "text": "В карточке героя в «Описании» укажи, что герой пишет короткими сообщениями без описаний действий. В приветствии и примерах покажи тот же стиль.\n\n<START>\n{{user}}: Ты где?\n{{char}}: На кухне.\n{{user}}: А кто тогда у меня под дверью?\n{{char}}: Ой. Не открывай.\n\nПроверь в новом чате. Старые длинные ответы тоже влияют на стиль.",
    "choices": [
      [
        "Куда вставить пример?",
        "voice"
      ],
      [
        "К разговору",
        "@chat"
      ],
      [
        "Сравнить пресеты",
        "comparePresets"
      ]
    ]
  },
  "importBook": {
    "title": "Импорт лорбука",
    "text": "Нажми «Импорт» в редакторе книг и выбери файл лорбука. Проверь, что название появилось в списке. Теперь укажем, в каких разговорах Таверна будет пользоваться книгой.",
    "choices": [
      [
        "Вижу книгу",
        "bind"
      ],
      [
        "Не вижу файла",
        "downloadFile"
      ],
      [
        "Файл не подходит",
        "unknown"
      ]
    ],
    "panel": "WorldInfo",
    "target": "#world_import_button"
  },
  "newBook": {
    "title": "Книга для нашей истории",
    "text": "Нажми кнопку создания книги, дай ей имя, например «У старого дуба», и подтверди. Название появится в списке редактора. Внутри пока пусто. Давай запишем туда одну тайну.",
    "choices": [
      [
        "Появилось название",
        "newEntry"
      ],
      [
        "У меня уже есть файл",
        "importBook"
      ]
    ],
    "panel": "WorldInfo",
    "target": "#world_create_button"
  },
  "newEntry": {
    "title": "Заводим запись",
    "text": "Выбери свою книгу в списке редактора. Нажми «Новая запись» и дай ей название «Сундук у кровати». Раскрой запись. Заголовок поможет тебе найти её в списке. Саму подсказку для ИИ запишем в большое текстовое поле.",
    "choices": [
      [
        "Что туда написать?",
        "entryBody"
      ],
      [
        "Не вижу кнопки",
        "newBook"
      ]
    ],
    "panel": "WorldInfo",
    "target": "#world_popup_new"
  },
  "entryBody": {
    "title": "Что должен знать ИИ",
    "text": "Впиши в содержимое записи то, что модель должна узнать о сундуке. Вот моя версия.\n\nСундук у кровати умеет говорить. Любит пирожки с капустой и каждое утро просит у Греты газету. Первым делом ищет расписание почтовых карет.\n\nТеперь выберем, когда Таверне стоит об этом напоминать.",
    "choices": [
      [
        "Как это сделать?",
        "entryKeys"
      ]
    ],
    "panel": "WorldInfo"
  },
  "entryKeys": {
    "title": "Когда вспоминать о сундуке",
    "text": "Выбери активацию «По ключам». В «Ключевые слова» добавь по очереди «сундук», «сундука», «сундуке» без кавычек. Так сработают и «открыть сундук», и «что в сундуке?». Для переписки на другом языке добавь слова из неё.\n\nОстальные настройки оставь как есть. Теперь привяжем книгу.",
    "choices": [
      [
        "Куда привязать?",
        "bind"
      ],
      [
        "Если факт нужен постоянно?",
        "entryAlways"
      ]
    ],
    "panel": "WorldInfo"
  },
  "entryAlways": {
    "title": "Что помнить всегда",
    "text": "Выбери «Постоянно», если эта подсказка нужна в каждом запросе. Например, если вся история происходит в таверне, где нельзя говорить неправду. Каждая такая запись занимает место, которое могло бы достаться переписке. Для сундука я бы оставил ключи.",
    "choices": [
      [
        "Привязать книгу",
        "bind"
      ],
      [
        "Вернуться к ключам",
        "entryKeys"
      ]
    ],
    "panel": "WorldInfo",
    "link": [
      "Подробнее об активации записей",
      "https://docs.sillytavern.app/usage/core-concepts/worldinfo/"
    ]
  },
  "installExtra": {
    "title": "Ссылка на расширение",
    "text": "Сначала открой страницу проекта и прочитай README. Там автор пишет, с какой версией Таверны работает дополнение и что ещё понадобится. Расширение получит доступ к странице чата, поэтому выбирай только знакомые источники.\n\nНажми «Установить расширение» и вставь ссылку на репозиторий из инструкции. После установки проверь список под пазлом.",
    "choices": [
      [
        "Проверить список",
        "extensions"
      ],
      [
        "Выбрать тему",
        "themesGuide"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "panel": "rm_extensions_block",
    "target": "#third_party_extension_button"
  },
  "sprites": {
    "title": "Эмоции персонажа",
    "text": "Открой чат с нужным героем. Затем под верхним пазлом разверни Character Expressions («Выражения персонажа»). В сетке эмоций выбери одну, например радость, и загрузи подходящую картинку. Для готового набора есть отдельная кнопка загрузки ZIP со спрайтами.",
    "choices": [
      [
        "Как меняются эмоции?",
        "spriteCheck"
      ],
      [
        "Выбрать персонажа",
        "people"
      ],
      [
        "К расширениям",
        "extensions"
      ]
    ],
    "panel": "rm_extensions_block",
    "link": [
      "Пример набора эмоций в Telegram",
      "https://t.me/glypa_taverna/72"
    ]
  },
  "spriteCheck": {
    "title": "Проверяем портрет",
    "text": "Нажми на загруженную эмоцию, чтобы увидеть её в чате. Для автоматической смены в настройках расширения выбери способ определения эмоций. Если для выбранной эмоции нет картинки, проверь, какие изображения ты загрузил для этого героя.",
    "choices": [
      [
        "К темам оформления",
        "themesGuide"
      ],
      [
        "К расширениям",
        "extensions"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "panel": "rm_extensions_block",
    "link": [
      "Настройка эмоций в документации",
      "https://docs.sillytavern.app/extensions/expression-images/"
    ]
  },
  "themesGuide": {
    "title": "Тема для Таверны",
    "text": "Под шестерёнкой в «Оформлении» запомни название текущей темы. Если менял её вручную, сохрани под новым именем. Выбери другую тему в списке. Чтобы добавить скачанную тему, нажми импорт рядом с темами и выбери её JSON. Вернуть прежний вид можно в этом же списке.",
    "choices": [
      [
        "Где кнопка импорта?",
        "importTheme"
      ],
      [
        "Сменить только фон",
        "background"
      ],
      [
        "К расширениям",
        "extensions"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "panel": "user-settings-block",
    "target": "#themes",
    "link": [
      "Подборка тем в Telegram",
      "https://t.me/glypa_taverna/88"
    ]
  },
  "extras": {
    "title": "Последние штрихи",
    "text": "Теперь ты знаешь, как вернуться к своей истории. Если хочешь, можешь поменять оформление или добавить эмоции персонажа. А у меня к этому времени как раз созреет одна догадка про сундук…",
    "choices": [
      [
        "Посмотреть расширения",
        "extensions"
      ],
      [
        "Выбрать тему",
        "themesGuide"
      ],
      [
        "Сменить фон",
        "background"
      ],
      [
        "Завершить обучение",
        "finish"
      ]
    ]
  },
  "importTheme": {
    "title": "Импорт темы",
    "panel": "user-settings-block",
    "target": "#ui_preset_import_button",
    "text": "В разделе оформления нажми «Импорт» рядом с темами. Выбери JSON, который автор подписал как тему интерфейса. Если Таверна просит заменить тему, которую ты настраивал, сначала сохрани её под другим именем. После загрузки выбери новую тему в списке.",
    "choices": [
      [
        "К списку тем оформления",
        "themesGuide"
      ],
      [
        "Сменить фон",
        "background"
      ],
      [
        "К вопросам",
        "@done"
      ]
    ]
  },
  "zero": {
    "title": "Без оплаты",
    "text": "Без регистрации можно начать с AI Horde. Иногда там очередь. Если хочешь сам выбрать модель, попробуй OpenRouter. Понадобится аккаунт, а у бесплатных моделей есть лимиты. Для Gemini проверь, доступен ли бесплатный тариф для твоей модели и проекта.",
    "choices": [
      [
        "AI Horde без регистрации",
        "guest"
      ],
      [
        "Бесплатные модели OpenRouter",
        "routerFree"
      ],
      [
        "Проверить тариф Gemini",
        "googleStart"
      ],
      [
        "Запустить на компьютере",
        "localStart"
      ]
    ],
    "link": [
      "Тарифы Gemini",
      "https://ai.google.dev/gemini-api/docs/pricing?hl=ru"
    ]
  },
  "paid": {
    "title": "С оплатой за использование",
    "text": "Я бы начал с OpenRouter. С одним ключом можно пробовать разные модели. За каждый запрос списывают деньги с баланса. Если у тебя уже есть ключ другого сервиса, сразу подключим его.",
    "choices": [
      [
        "Как узнать стоимость?",
        "routerPaid"
      ],
      [
        "Уже есть ключ другого сервиса",
        "service"
      ],
      [
        "Посмотреть бесплатные варианты",
        "zero"
      ]
    ],
    "link": [
      "Тарифы OpenRouter",
      "https://openrouter.ai/pricing"
    ]
  },
  "routerPaid": {
    "title": "Сколько стоит разговор?",
    "text": "В каталоге открой модель. Input — цена за текст, который Таверна отправит вместе с твоей репликой, включая карточку и часть переписки. Output — за ответ. Цены обычно указаны за миллион токенов, то есть кусочков текста.\n\nНа сайте в Credits проверь итоговую сумму с комиссией до пополнения. Если хочешь контролировать расходы, оставь автопополнение выключенным.",
    "choices": [
      [
        "Создать аккаунт",
        "register"
      ],
      [
        "Уже есть аккаунт",
        "routerChat"
      ],
      [
        "Пока без оплаты",
        "routerFree"
      ]
    ],
    "link": [
      "Открыть каталог и цены",
      "https://openrouter.ai/models"
    ]
  },
  "routerFree": {
    "title": "OpenRouter без пополнения",
    "text": "Выбирай версию с окончанием :free и проверь, что вход и выход стоят ноль. У одной модели могут быть и платная, и бесплатная версии. Если закончится лимит, подожди или попробуй AI Horde.",
    "choices": [
      [
        "Создать аккаунт",
        "register"
      ],
      [
        "Уже есть аккаунт",
        "routerChat"
      ],
      [
        "Попробовать AI Horde",
        "guest"
      ]
    ],
    "link": [
      "Лимиты OpenRouter",
      "https://openrouter.ai/docs/api/reference/limits"
    ]
  },
  "styles": {
    "title": "Как тебе нравится играть?",
    "text": "Представь, что из комнаты Греты донёсся грохот. Хочешь короткое «Ты это слышишь?» или целую сцену? Выбери, что важнее. Потом сверим пресет с моделью.",
    "choices": [
      [
        "Короткая переписка",
        "styleChat"
      ],
      [
        "Литературные сцены",
        "styleStory"
      ],
      [
        "Пусть герой двигает сюжет",
        "stylePlot"
      ],
      [
        "Естественный характер",
        "styleCharacter"
      ],
      [
        "Сразу к подборке",
        "presetFind"
      ]
    ]
  },
  "styleChat": {
    "title": "Как в мессенджере",
    "text": "Ищи режим Chat или Texting. Для начала оставь стандартный пресет и дай герою пару коротких примеров речи.\n\nВот что можно написать в чате для пробы.\n«Пиши по одной-две реплики без описания действий.»",
    "choices": [
      [
        "Подобрать под мою модель",
        "presetModels"
      ],
      [
        "Покажи пример с Гретой",
        "shortVoice"
      ],
      [
        "Попробовать в чате",
        "@chat"
      ],
      [
        "Другой стиль",
        "styles"
      ]
    ]
  },
  "styleStory": {
    "title": "Сцены с деталями",
    "text": "Ищи режимы Prose или Long Form. Если модель обрывает сцену, сначала проверь ограничение длины ответа.\n\nВот что можно написать в чате для пробы.\n«Покажи сцену через действия и речь героя. Остановись там, где я могу вмешаться.»",
    "choices": [
      [
        "Подобрать под мою модель",
        "presetModels"
      ],
      [
        "Попробовать в чате",
        "@chat"
      ],
      [
        "Другой стиль",
        "styles"
      ]
    ]
  },
  "stylePlot": {
    "title": "Герой с инициативой",
    "text": "Посмотри, есть ли в пресете блоки для развития сюжета, например Plot или Storyteller.\n\nВот что можно написать в чате для пробы.\n«Дай герою собственную цель. Добавляй события, но оставляй решения за мной.»",
    "choices": [
      [
        "Подобрать под мою модель",
        "presetModels"
      ],
      [
        "Как направлять отдельные ответы?",
        "guided"
      ],
      [
        "Попробовать в чате",
        "@chat"
      ],
      [
        "Другой стиль",
        "styles"
      ]
    ]
  },
  "styleCharacter": {
    "title": "Узнаваемый характер",
    "text": "Для начала попробуй стандартный пресет и опиши привычки героя в карточке. Для авторского варианта ищи блоки про характер и мотивацию.\n\nВот что можно написать в чате для пробы.\n«Учитывай, что герой знает и чего боится. Пусть его поступки следуют из этого.»",
    "choices": [
      [
        "Подобрать под мою модель",
        "presetModels"
      ],
      [
        "Попробовать в чате",
        "@chat"
      ],
      [
        "Другой стиль",
        "styles"
      ]
    ]
  },
  "presetModels": {
    "title": "Какая у тебя модель?",
    "text": "Посмотри название модели под розеткой. OpenRouter — название сервиса. Мне нужно то, что выбрано в поле модели. Заодно запомни, какой API указан сверху.",
    "choices": [
      [
        "Gemini",
        "forGemini"
      ],
      [
        "DeepSeek",
        "forDeep"
      ],
      [
        "Claude",
        "forClaude"
      ],
      [
        "Другая или пока не знаю",
        "generalPreset"
      ],
      [
        "У меня Text Completion",
        "templates"
      ]
    ]
  },
  "forGemini": {
    "title": "Для Gemini",
    "text": "В подборке посмотри Wildtourist и Shino&Milkis. У Wildtourist есть выпуски под Gemini 2.5 Pro. Для другой версии сверяйся с описанием автора. Скачай JSON вместе с инструкцией к той же версии. После импорта проверь, есть ли нужный тебе режим.",
    "choices": [
      [
        "Есть файл JSON",
        "presetType"
      ],
      [
        "Есть архив",
        "pack"
      ],
      [
        "Как сравнить варианты?",
        "comparePresets"
      ],
      [
        "Оставить стандартный",
        "@chat"
      ]
    ],
    "link": [
      "Открыть подборку и ссылки авторов",
      "https://t.me/glypa_taverna/45"
    ]
  },
  "forDeep": {
    "title": "Для DeepSeek",
    "text": "В подборке Wildtourist отмечен для DeepSeek V3.1. Если у тебя другая версия, сначала проверь список моделей в посте автора. Скачай JSON вместе с инструкцией к той же версии. После импорта проверь, есть ли нужный тебе режим.",
    "choices": [
      [
        "Есть файл JSON",
        "presetType"
      ],
      [
        "Есть архив",
        "pack"
      ],
      [
        "Как сравнить варианты?",
        "comparePresets"
      ],
      [
        "Оставить стандартный",
        "@chat"
      ]
    ],
    "link": [
      "Открыть подборку и ссылки авторов",
      "https://t.me/glypa_taverna/45"
    ]
  },
  "forClaude": {
    "title": "Для Claude",
    "text": "Посмотри Celia в подборке. Найди в описании выпуска свою версию Claude и сверь тип подключения. Скачай JSON вместе с инструкцией к той же версии. После импорта проверь, есть ли нужный тебе режим.",
    "choices": [
      [
        "Есть файл JSON",
        "presetType"
      ],
      [
        "Есть архив",
        "pack"
      ],
      [
        "Как сравнить варианты?",
        "comparePresets"
      ],
      [
        "Оставить стандартный",
        "@chat"
      ]
    ],
    "link": [
      "Открыть подборку и ссылки авторов",
      "https://t.me/glypa_taverna/45"
    ]
  },
  "generalPreset": {
    "title": "С чего начать сравнение",
    "text": "В подборке есть Spop с пометкой Universal. Проверь, поддерживает ли конкретный выпуск твой тип API. Если сомневаешься, начни со стандартного пресета. Скачай JSON вместе с инструкцией к той же версии. После импорта проверь, есть ли нужный тебе режим.",
    "choices": [
      [
        "Есть файл JSON",
        "presetType"
      ],
      [
        "Есть архив",
        "pack"
      ],
      [
        "Как сравнить варианты?",
        "comparePresets"
      ],
      [
        "Оставить стандартный",
        "@chat"
      ]
    ],
    "link": [
      "Открыть подборку и ссылки авторов",
      "https://t.me/glypa_taverna/45"
    ]
  },
  "catalog": {
    "title": "Где искать персонажей?",
    "text": "Для начала загляни в Chub AI или Character Tavern. Если хочешь найти другие работы любимого автора, попробуй Webring. В каталогах встречаются материалы для взрослых. Проверь фильтры перед просмотром.",
    "choices": [
      [
        "Перенести из другого приложения",
        "transfer"
      ],
      [
        "Chub AI",
        "cardsSite0"
      ],
      [
        "Character Tavern",
        "cardsSite1"
      ],
      [
        "Chatbots Webring",
        "cardsSite2"
      ],
      [
        "RisuRealm",
        "cardsSite3"
      ],
      [
        "WyvernChat",
        "cardsSite4"
      ],
      [
        "AI Character Cards",
        "cardsSite5"
      ],
      [
        "PygmalionAI",
        "cardsSite6"
      ]
    ]
  },
  "cardsSite0": {
    "title": "Chub AI",
    "text": "Здесь есть и герои, и лорбуки. Для разговора выбери карточку персонажа. Если доступен Download или Export для SillyTavern, сохрани оригинал PNG или JSON. Обычное сохранение портрета может дать только картинку.",
    "choices": [
      [
        "Файл скачан",
        "cardFile"
      ],
      [
        "Есть ссылка",
        "cardURL"
      ],
      [
        "Другой каталог",
        "catalog"
      ],
      [
        "Создать своего",
        "create"
      ]
    ],
    "link": [
      "Открыть Chub AI",
      "https://chub.ai/"
    ]
  },
  "cardsSite1": {
    "title": "Character Tavern",
    "text": "Попробуй поиск по имени или жанру. Если доступен Download или Export для SillyTavern, сохрани оригинал PNG или JSON. Обычное сохранение портрета может дать только картинку.",
    "choices": [
      [
        "Файл скачан",
        "cardFile"
      ],
      [
        "Есть ссылка",
        "cardURL"
      ],
      [
        "Другой каталог",
        "catalog"
      ],
      [
        "Создать своего",
        "create"
      ]
    ],
    "link": [
      "Открыть Character Tavern",
      "https://character-tavern.com/"
    ]
  },
  "cardsSite2": {
    "title": "Chatbots Webring",
    "text": "Это указатель личных сайтов авторов. У каждого свой способ публикации карточек. Если доступен Download или Export для SillyTavern, сохрани оригинал PNG или JSON. Обычное сохранение портрета может дать только картинку.",
    "choices": [
      [
        "Файл скачан",
        "cardFile"
      ],
      [
        "Есть ссылка",
        "cardURL"
      ],
      [
        "Другой каталог",
        "catalog"
      ],
      [
        "Создать своего",
        "create"
      ]
    ],
    "link": [
      "Открыть Chatbots Webring",
      "https://chatbots.neocities.org/"
    ]
  },
  "cardsSite3": {
    "title": "RisuRealm",
    "text": "Встречаются карточки на разных языках. Проверь язык приветствия и формат файла. Если доступен Download или Export для SillyTavern, сохрани оригинал PNG или JSON. Обычное сохранение портрета может дать только картинку.",
    "choices": [
      [
        "Файл скачан",
        "cardFile"
      ],
      [
        "Есть ссылка",
        "cardURL"
      ],
      [
        "Другой каталог",
        "catalog"
      ],
      [
        "Создать своего",
        "create"
      ]
    ],
    "link": [
      "Открыть RisuRealm",
      "https://realm.risuai.net/"
    ]
  },
  "cardsSite4": {
    "title": "WyvernChat",
    "text": "Проверь, разрешил ли автор скачивание для других приложений. Если доступен Download или Export для SillyTavern, сохрани оригинал PNG или JSON. Обычное сохранение портрета может дать только картинку.",
    "choices": [
      [
        "Файл скачан",
        "cardFile"
      ],
      [
        "Есть ссылка",
        "cardURL"
      ],
      [
        "Другой каталог",
        "catalog"
      ],
      [
        "Создать своего",
        "create"
      ]
    ],
    "link": [
      "Открыть WyvernChat",
      "https://app.wyvern.chat/"
    ]
  },
  "cardsSite5": {
    "title": "AI Character Cards",
    "text": "Проверь описание героя и начало разговора перед загрузкой. Если доступен Download или Export для SillyTavern, сохрани оригинал PNG или JSON. Обычное сохранение портрета может дать только картинку.",
    "choices": [
      [
        "Файл скачан",
        "cardFile"
      ],
      [
        "Есть ссылка",
        "cardURL"
      ],
      [
        "Другой каталог",
        "catalog"
      ],
      [
        "Создать своего",
        "create"
      ]
    ],
    "link": [
      "Открыть AI Character Cards",
      "https://aicharactercards.com/"
    ]
  },
  "cardsSite6": {
    "title": "PygmalionAI",
    "text": "На странице героя проверь, есть ли экспорт карточки. Если доступен Download или Export для SillyTavern, сохрани оригинал PNG или JSON. Обычное сохранение портрета может дать только картинку.",
    "choices": [
      [
        "Файл скачан",
        "cardFile"
      ],
      [
        "Есть ссылка",
        "cardURL"
      ],
      [
        "Другой каталог",
        "catalog"
      ],
      [
        "Создать своего",
        "create"
      ]
    ],
    "link": [
      "Открыть PygmalionAI",
      "https://pygmalion.chat/explore"
    ]
  },
  "transfer": {
    "title": "Переезд в Таверну",
    "text": "Если у тебя своя карточка или автор разрешил перенос, поищи Export в исходном приложении. Для героя подойдёт карточка SillyTavern в PNG или JSON. История переписки хранится отдельно. Если экспорта нет, можно вручную перенести своё описание и приветствие.",
    "choices": [
      [
        "Есть файл",
        "cardFile"
      ],
      [
        "Есть только текст",
        "create"
      ],
      [
        "Есть только картинка",
        "png"
      ]
    ]
  },
  "structure": {
    "title": "Что оставить в шаблоне",
    "text": "## Personality — заголовок раздела про характер. Между <setting> и </setting> обычно описывают место действия. Если пользуешься чужим шаблоном, замени пояснения автора своими деталями.\n\nДля Греты хватит нескольких привычек и короткой сцены встречи. Пиши на удобном языке. Историю всего королевства можно вынести в лорбук.",
    "choices": [
      [
        "К описанию",
        "describe"
      ],
      [
        "Что такое {{char}}?",
        "macrosHero"
      ],
      [
        "К приветствию",
        "greeting"
      ]
    ],
    "link": [
      "Редактор карточек в браузере",
      "https://character-tools.srjuggernaut.dev/character-editor"
    ]
  },
  "timelines": {
    "title": "Timelines",
    "text": "Показывает историю чата в виде схемы. Удобно, если в одной ветке ты открыл сундук, а в другой уже сбежал из таверны. Скопируй адрес страницы проекта, если хочешь установить дополнение.",
    "choices": [
      [
        "Как установить?",
        "installExtra"
      ],
      [
        "Другие расширения",
        "extensions"
      ]
    ],
    "link": [
      "Описание и установка",
      "https://github.com/SillyTavern/SillyTavern-Timelines"
    ]
  },
  "guided": {
    "title": "Guided Generations",
    "text": "Позволяет дать подсказку для следующего ответа или перегенерации. Например, попросить Грету спрятать ключ, пока ты осматриваешь комнату. Скопируй адрес страницы проекта, если хочешь установить дополнение.",
    "choices": [
      [
        "Как установить?",
        "installExtra"
      ],
      [
        "Другие расширения",
        "extensions"
      ]
    ],
    "link": [
      "Описание и установка",
      "https://github.com/Samueras/GuidedGenerations-Extension"
    ]
  },
  "resources": {
    "title": "Куда заглянем?",
    "text": "Я собрал материалы по темам. Для постов «Триггерного туриста» может понадобиться вступить в канал. Если пост не открывается, подсказки здесь всё равно работают.",
    "choices": [
      [
        "Пресеты",
        "styles"
      ],
      [
        "Каталоги героев",
        "catalog"
      ],
      [
        "Расширения",
        "extensions"
      ],
      [
        "Гайды по Таверне",
        "stPosts"
      ],
      [
        "Выбор модели",
        "modelPosts"
      ],
      [
        "Ошибки",
        "errorDoc"
      ],
      [
        "Лорбуки",
        "lore"
      ]
    ],
    "link": [
      "Канал «Триггерный турист»",
      "https://t.me/Trigger_Tourist"
    ]
  },
  "stPosts": {
    "title": "Гайды по SillyTavern",
    "text": "Это пост «Триггерного туриста» для участников канала. Если доступа нет, я могу провести тебя по шагам здесь.",
    "choices": [
      [
        "Продолжить с Силли",
        "tour"
      ],
      [
        "К материалам",
        "resources"
      ]
    ],
    "link": [
      "Открыть пост в Telegram",
      "https://t.me/c/2773291142/136"
    ]
  },
  "modelPosts": {
    "title": "Выбор модели",
    "text": "Это пост «Триггерного туриста» для участников канала. Если доступа нет, я могу провести тебя по шагам здесь.",
    "choices": [
      [
        "Продолжить с Силли",
        "free"
      ],
      [
        "К материалам",
        "resources"
      ]
    ],
    "link": [
      "Открыть пост в Telegram",
      "https://t.me/c/2773291142/743"
    ]
  },
  "errorPosts": {
    "title": "Ошибки SillyTavern и JanitorAI",
    "text": "Это пост «Триггерного туриста» для участников канала. Если доступа нет, я могу провести тебя по шагам здесь.",
    "choices": [
      [
        "Продолжить с Силли",
        "trouble"
      ],
      [
        "К материалам",
        "resources"
      ]
    ],
    "link": [
      "Открыть пост в Telegram",
      "https://t.me/c/2773291142/465"
    ]
  },
  "errorDoc": {
    "title": "Справочник ошибок",
    "text": "В документе попробуй поиск по коду или фрагменту сообщения об ошибке. Если Google попросит доступ, можешь выбрать номер здесь или открыть пост в Telegram. Не публикуй ключи и личные данные на скриншотах.",
    "choices": [
      [
        "Разобрать текст ошибки",
        "errorWords"
      ],
      [
        "Разобрать номер ошибки",
        "code"
      ],
      [
        "Открыть пост канала",
        "errorPosts"
      ],
      [
        "У меня нет номера",
        "trouble"
      ]
    ],
    "link": [
      "Гайд для туристов · Google Drive",
      "https://docs.google.com/document/d/1RBkEfhbn4X9mwAQ2U5DqYyUhF5bKOBZT/edit"
    ]
  },
  "logHelp": {
    "title": "Где искать причину",
    "text": "Если в уведомлении есть «Как исправить?», нажми эту кнопку. Я проверю доступные подробности. Если сервис не объяснил причину, выбери номер ошибки или расскажи, что произошло.",
    "choices": [
      [
        "Окна нет, вижу только чат",
        "trouble"
      ],
      [
        "Нашёл номер",
        "code"
      ],
      [
        "Нашёл слова",
        "errorWords"
      ],
      [
        "Ответ пустой",
        "silent"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true
  },
  "errorWords": {
    "title": "Какие слова видишь?",
    "text": "Сравни слова в уведомлении с кнопками ниже. Достаточно совпадения одного фрагмента. Например, для getaddrinfo ENOTFOUND выбери ENOTFOUND. Если похожих слов нет, выбери «Выбрать по симптомам».",
    "choices": [
      [
        "Пустой ответ",
        "silent"
      ],
      [
        "Не загружается пресет",
        "badPreset"
      ],
      [
        "Порт занят · EADDRINUSE",
        "busyPort"
      ],
      [
        "Выбрать по симптомам",
        "trouble"
      ],
      [
        "ECONNRESET",
        "netReset"
      ],
      [
        "ETIMEDOUT",
        "timeout"
      ],
      [
        "ECONNABORTED",
        "netAbort"
      ],
      [
        "ENOTFOUND",
        "netName"
      ],
      [
        "ECONNREFUSED",
        "refused"
      ],
      [
        "Quota / Rate limit",
        "code429"
      ],
      [
        "Context length",
        "length"
      ],
      [
        "No endpoints found",
        "noEndpoint"
      ],
      [
        "Invalid model / Model not found",
        "badModel"
      ],
      [
        "Unsupported parameter",
        "badParam"
      ],
      [
        "Есть номер",
        "code"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true
  },
  "netReset": {
    "title": "ECONNRESET",
    "text": "Связь с сервером оборвалась, пока Таверна ждала ответ. Проверь, открывается ли сайт сервиса, и повтори одну короткую реплику. Если это повторяется, выбери, как ты подключался. Если не знаешь, покажу, где посмотреть.",
    "choices": [
      [
        "Создать ответ заново",
        "retryAnswer"
      ],
      [
        "Проверить соединение",
        "verifyFix"
      ],
      [
        "Не знаю, как подключался",
        "findProvider"
      ],
      [
        "Через прокси",
        "proxyIssue"
      ],
      [
        "Google AI Studio",
        "studio"
      ],
      [
        "Своя модель",
        "local"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true
  },
  "netName": {
    "title": "ENOTFOUND",
    "text": "Таверна не смогла найти сервер по имени. Если ты вводил адрес вручную, сверь написание с инструкцией, включая точки. Если ничего не вводил, проверь, открывается ли сайт сервиса там, где запущена Таверна.",
    "choices": [
      [
        "Проверить соединение",
        "verifyFix"
      ],
      [
        "Где исправить адрес?",
        "fixAddress"
      ],
      [
        "Сверить адрес",
        "address"
      ],
      [
        "Это прокси",
        "proxyIssue"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true
  },
  "netAbort": {
    "title": "ECONNABORTED",
    "text": "Запрос прервался до получения ответа. Если ты нажал остановку, всё в порядке. Если сбой произошёл сам, попробуй ещё раз с открытой вкладкой. На Android проверь, что Termux по-прежнему работает.",
    "choices": [
      [
        "Перезапустить Termux",
        "restartAndroid"
      ],
      [
        "Создать ответ заново",
        "retryAnswer"
      ],
      [
        "Проверить соединение",
        "verifyFix"
      ],
      [
        "Termux остановился",
        "android"
      ],
      [
        "Запрос долго висит",
        "timeout"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true
  },
  "proxyIssue": {
    "title": "Проверим прокси",
    "text": "У посредника могут быть собственные ключи и лимиты. Открой его инструкцию и сверь адрес сервера, тип API и название модели. Если там написано quota, проверь лимит именно у посредника. Не вставляй личный ключ Google на незнакомом сайте.",
    "choices": [
      [
        "Проверить соединение",
        "verifyFix"
      ],
      [
        "Где исправить адрес?",
        "fixAddress"
      ],
      [
        "Сверить подключение",
        "address"
      ],
      [
        "Неверный ключ",
        "code401"
      ],
      [
        "Лимит запросов",
        "code429"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true
  },
  "code405": {
    "title": "405 · Method Not Allowed",
    "text": "Таверна обратилась к серверу способом, который он не принимает. Под розеткой найди первый список «API». Сравни выбранный пункт с инструкцией сервиса. Если в ней написано Chat Completion, а выбрано Text Completion, выбери Chat Completion и снова проверь адрес.",
    "choices": [
      [
        "Проверить соединение",
        "verifyFix"
      ],
      [
        "Где исправить адрес?",
        "fixAddress"
      ],
      [
        "Где проверить адрес?",
        "address"
      ],
      [
        "Как выбрать API?",
        "ready"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true
  },
  "badModel": {
    "title": "Модель не найдена",
    "text": "Сервис не нашёл выбранную модель. Под розеткой нажми «Подключиться» и выбери модель из обновлённого списка. Если прежнего названия там нет, проверь каталог сервиса. Для бесплатной игры проверь цену перед тестом.",
    "choices": [
      [
        "Проверить соединение",
        "verifyFix"
      ],
      [
        "Выбрать другую модель",
        "fixModel"
      ],
      [
        "Список пуст",
        "empty"
      ],
      [
        "Бесплатные варианты",
        "zero"
      ],
      [
        "Проверить ответ",
        "test"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true
  },
  "noEndpoint": {
    "title": "Нет подходящего провайдера",
    "text": "Сервис не нашёл, кто сейчас может ответить за выбранную модель. Попробуй другую модель под розеткой. Если в ошибке упомянуто privacy, открой настройки конфиденциальности сервиса и проверь, совместима ли модель с твоими условиями.",
    "choices": [
      [
        "Проверить соединение",
        "verifyFix"
      ],
      [
        "Выбрать другую модель",
        "fixModel"
      ],
      [
        "Проверить модель",
        "badModel"
      ],
      [
        "Выбрать бесплатный вариант",
        "zero"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true
  },
  "badParam": {
    "title": "Настройка не поддерживается",
    "text": "Одна из настроек не подходит модели. Под ползунками запомни название выбранного набора настроек — пресета. Выбери стандартный для этого подключения и попробуй одну короткую реплику. Если ответ пришёл, сверь прежний пресет с инструкцией автора.",
    "choices": [
      [
        "Как проверить длину запроса?",
        "contextCheck"
      ],
      [
        "Проверить стандартный пресет",
        "fixPreset"
      ],
      [
        "Как выбрать пресет?",
        "presetModels"
      ],
      [
        "Проблема при импорте",
        "badPreset"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true
  },
  "minuteCap": {
    "title": "Слишком много обращений",
    "text": "RPM показывает, сколько запросов можно отправить за минуту. Например, при лимите 2 RPM одна реплика и одна перегенерация могут занять оба запроса.\n\nЕсли рядом с Retry-After написано 30, подожди 30 секунд. Если срока нет, подожди минуту без повторов и попробуй один раз.",
    "choices": [
      [
        "Ошибка осталась",
        "limitWhere"
      ],
      [
        "Разобрать другую надпись",
        "limitTerms"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true
  },
  "tokenCap": {
    "title": "Слишком много текста",
    "text": "TPM — сколько токенов сервис разрешает обработать за минуту. Токен — кусочек текста, иногда всего часть слова. Даже с коротким «Привет» Таверна может отправить описание героя и предыдущие реплики.\n\nСделай паузу. Если ошибка возвращается только в длинной истории, сохрани её суть в пересказе.",
    "choices": [
      [
        "Сократить историю в этом чате",
        "long429"
      ],
      [
        "Как сделать пересказ?",
        "summaryHelp"
      ],
      [
        "Ошибка и в новом чате",
        "limitWhere"
      ],
      [
        "Написано Context length",
        "length"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true
  },
  "dayCap": {
    "title": "На сегодня запросы закончились",
    "text": "Если закончился запас на сутки, дождись обновления лимита или попробуй другую доступную модель. У Gemini дневной запас обновляется в полночь по тихоокеанскому времени. У других сервисов расписание может отличаться.",
    "choices": [
      [
        "Сменить модель",
        "switch429"
      ],
      [
        "Где смотреть?",
        "limitWhere"
      ],
      [
        "Нужен бесплатный вариант",
        "zero"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true
  },
  "geminiCap": {
    "title": "Лимиты Gemini",
    "text": "Открой Google AI Studio по ссылке. Выбери проект своего ключа и найди модель в таблице Rate limits. Если закончился запас на сутки, он обновится в полночь по тихоокеанскому времени. Создание нового ключа в этом же проекте не поможет. Если исчерпан минутный запас, сделай паузу.",
    "choices": [
      [
        "Сменить модель",
        "switch429"
      ],
      [
        "Дневной лимит исчерпан",
        "dayCap"
      ],
      [
        "Расшифровать счётчики",
        "limitTerms"
      ],
      [
        "Не вижу свой проект",
        "googleProject"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true,
    "link": [
      "Открыть лимиты Google AI Studio",
      "https://aistudio.google.com/rate-limit"
    ]
  },
  "summaryHelp": {
    "title": "Сначала сохраним главное",
    "text": "В нужном чате нажми верхний пазл и открой «Краткий пересказ» (Summarize). Нажми «Пересказать сейчас». Это ещё один запрос к модели, он может быть платным.\n\nПрочитай «Текущий пересказ». Проверь имена, важные события и последнюю сцену. Скопируй текст в заметки на всякий случай.",
    "choices": [
      [
        "Пересказ готов. Что скрывать?",
        "hideRange"
      ],
      [
        "Пересказ не создаётся",
        "manualSummary"
      ],
      [
        "Продолжить в новом чате",
        "summaryNext"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true,
    "panel": "rm_extensions_block",
    "link": [
      "Как работает пересказ",
      "https://docs.sillytavern.app/extensions/summarize/"
    ]
  },
  "summaryNext": {
    "title": "Продолжим с того же места",
    "text": "Скопируй пересказ в заметки. Проверь, кто участвует в сцене, что они узнали и на чём остановились. Например, «Грета отдала мне ключ. Из комнаты доносится стук. Я ещё не открывал дверь».\n\nНачни новый чат с тем же героем и вставь пересказ в первое сообщение с просьбой продолжить сцену. Старый чат оставь на случай, если захочешь восстановить детали.",
    "choices": [
      [
        "Где потом найти старый чат?",
        "history"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true
  },
  "streamCheck": {
    "title": "Проверяем стриминг",
    "text": "Открой ползунки вверху. «Стриминг текста» показывает ответ по частям. Если галочка стоит, сними её и запроси ответ заново один раз. Дождись конца. Если появился сразу весь текст, можно оставить галочку снятой. Если разницы нет, верни прежнее значение.",
    "choices": [
      [
        "Как запросить ответ заново?",
        "retryAnswer"
      ],
      [
        "Галочки нет или всё ещё пусто",
        "fixPreset"
      ],
      [
        "Сервис отклонил текст",
        "blockedReply"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true,
    "panel": "left-nav-panel",
    "target": "#stream_toggle, #streaming_kobold, #streaming_novel, #streaming_textgenerationwebui"
  },
  "blockedReply": {
    "title": "Ответ заблокирован",
    "text": "Если сервис прямо пишет, что заблокировал ответ, прочитай его объяснение. Проверь на нейтральной сцене в новом чате, приходит ли текст. Если поле просто пустое, причина может быть в соединении.",
    "choices": [
      [
        "Проверить стандартный пресет",
        "fixPreset"
      ],
      [
        "Проверить связь",
        "test"
      ],
      [
        "Где посмотреть ошибку?",
        "logHelp"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true
  },
  "limitWhere": {
    "recovery": true,
    "title": "Где посмотреть лимит",
    "text": "Нажми на розетку вверху. Посмотри, что выбрано в списке под «API». Если там Google AI Studio, выбирай Gemini. Если OpenRouter — выбирай его, даже если сама модель называется Gemini.\n\nЦифр в Таверне может не быть. Их показывает сайт сервиса.",
    "choices": [
      [
        "Google AI Studio · Gemini",
        "geminiCap"
      ],
      [
        "OpenRouter",
        "routerCap"
      ],
      [
        "Другой сервис или прокси",
        "otherCap"
      ],
      [
        "Не вижу названия",
        "logHelp"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#main_api"
  },
  "limitTerms": {
    "recovery": true,
    "title": "Что именно считают?",
    "text": "Каждый раз, когда ты просишь ответить или переписать ответ, Таверна отправляет запрос. У сервиса есть предел на число таких обращений или объём текста за какое-то время. Это и есть лимит.\n\nЕсли в ошибке нет сокращений, сразу открой страницу своего сервиса.",
    "choices": [
      [
        "Где найти цифры?",
        "limitWhere"
      ],
      [
        "RPM · сколько раз в минуту",
        "minuteCap"
      ],
      [
        "TPM · сколько текста в минуту",
        "tokenCap"
      ],
      [
        "RPD · сколько раз в сутки",
        "dayCap"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ]
  },
  "routerCap": {
    "recovery": true,
    "title": "Проверка OpenRouter",
    "text": "Открой Activity по ссылке и найди запрос по времени и модели. Если записи нет, посмотри сообщение об ошибке в окне запуска Таверны.\n\nУ бесплатных моделей бывают очереди и ограничения на число запросов. Из одной ошибки 429 нельзя заключить, что нужно пополнять баланс.",
    "choices": [
      [
        "Сменить модель",
        "switch429"
      ],
      [
        "Какие ограничения у сервиса?",
        "routerRules"
      ],
      [
        "Где окно запуска?",
        "logHelp"
      ],
      [
        "Выбрать другую бесплатную модель",
        "routerFree"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "link": [
      "История запросов OpenRouter",
      "https://openrouter.ai/activity"
    ]
  },
  "routerRules": {
    "recovery": true,
    "title": "Правила OpenRouter",
    "text": "По ссылке открой раздел о бесплатных моделях (Free model limits). Там указаны общие ограничения. Если в ошибке написано provider или upstream, перегружен может быть поставщик конкретной модели. Подожди или выбери другую модель под розеткой.",
    "choices": [
      [
        "Что значат сокращения?",
        "limitTerms"
      ],
      [
        "Выбрать другую модель",
        "routerModel"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "link": [
      "Ограничения OpenRouter",
      "https://openrouter.ai/docs/api/reference/limits"
    ]
  },
  "otherCap": {
    "recovery": true,
    "title": "Другой сервис",
    "text": "Зайди на сайт, где взял ключ. В личном кабинете ищи Usage (сколько потрачено), Limits (ограничения) или Quota (доступный объём). Если адрес выдал автор прокси, то есть сервера-посредника, посмотри его инструкцию. У него могут быть свои правила.",
    "choices": [
      [
        "Сменить модель",
        "switch429"
      ],
      [
        "Что означают цифры?",
        "limitTerms"
      ],
      [
        "Как попросить помощи?",
        "support"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ]
  },
  "findProvider": {
    "recovery": true,
    "title": "Каким сервисом я пользуюсь?",
    "text": "Открой розетку вверху. Посмотри название под списком «API». Если там Custom, проверь, откуда ты взял адрес. Если запускал отдельную программу на своём компьютере, выбери последний вариант.",
    "choices": [
      [
        "Сайт с ключом",
        "service"
      ],
      [
        "Мне дали адрес",
        "proxyIssue"
      ],
      [
        "Программа на компьютере",
        "local"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "panel": "rm_api_block",
    "target": "#main_api"
  },
  "retry429": {
    "recovery": true,
    "title": "Проверим на коротком сообщении",
    "text": "Если прямо в ошибке написано, что закончился дневной лимит, повторять запросы пока бесполезно. Иначе открой другого героя в библиотеке и отправь короткое «Привет» с той же моделью. За платный запрос могут списать деньги.\n\nЕсли такой ответ уже получался, второй раз проверять не нужно.",
    "choices": [
      [
        "Другой герой ответил",
        "long429"
      ],
      [
        "Везде 429",
        "all429"
      ],
      [
        "Как узнать, закончился ли лимит?",
        "limitWhere"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ]
  },
  "all429": {
    "recovery": true,
    "title": "Если не отвечает никто",
    "text": "Оставь переписку как есть. Если хочется продолжить сейчас, под розеткой выбери другую доступную модель. Если нужна именно эта, проверим на сайте сервиса, когда снова можно будет писать.",
    "choices": [
      [
        "Сменить модель",
        "switch429"
      ],
      [
        "Проверить свой лимит",
        "limitWhere"
      ],
      [
        "Попросить помощи",
        "support"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ]
  },
  "switch429": {
    "recovery": true,
    "title": "Продолжить с другой моделью",
    "text": "Нажми на розетку вверху. Запомни название текущей модели. Открой список «Модель» и выбери другую, доступную твоему аккаунту. Проверь цену до отправки. Если связь пропала, нажми «Подключиться».\n\nВернись в тот же чат. Если сервис ограничил весь аккаунт, смена модели может не помочь.",
    "choices": [
      [
        "Нужен бесплатный вариант",
        "zero"
      ],
      [
        "Список пуст",
        "empty"
      ],
      [
        "Снова 429",
        "limitWhere"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "panel": "rm_api_block",
    "target": "select[id^=\"model_\"], #horde_model, #openrouter_model, #ollama_model, #custom_model_id, select[id$=\"_model\"]"
  },
  "long429": {
    "recovery": true,
    "title": "Оставим историю в этом чате",
    "text": "Вместе с твоей репликой Таверна отправляет модели часть переписки. Если короткие разговоры работают, а длинный нет, попробуем уменьшить объём текста.\n\nСначала запишем важные события. Только потом скроем от модели старые реплики. Они останутся на экране.",
    "choices": [
      [
        "Сделать краткий пересказ",
        "summaryHelp"
      ],
      [
        "Пересказ уже есть",
        "hideRange"
      ],
      [
        "Лучше начну новый чат",
        "summaryNext"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ]
  },
  "manualSummary": {
    "recovery": true,
    "title": "Запишем сами",
    "text": "В поле «Текущий пересказ» впиши своими словами, кто участвует, что уже произошло и где вы остановились. Например, «Грета отдала мне ключ и велела не кормить сундук. Я стою у двери и слышу стук изнутри».\n\nОткрой раздел повторно и проверь, что текст остался. Если поле пустое, пока ничего не скрывай.",
    "choices": [
      [
        "Текст сохранился",
        "hideRange"
      ],
      [
        "Перенести заметки в новый чат",
        "summaryNext"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "panel": "rm_extensions_block"
  },
  "hideRange": {
    "recovery": true,
    "title": "Выберем старые реплики",
    "text": "В чате посмотри на номера возле сообщений. Оставь модели последние несколько обменов репликами. Скрывай только то, что уже есть в пересказе.\n\nНапример, если последнее сообщение №50, можно оставить №41–50 и скрыть №1–40. У тебя номера могут быть другими.",
    "choices": [
      [
        "Где включить номера?",
        "showIds"
      ],
      [
        "Как ввести команду?",
        "hideCmd"
      ],
      [
        "Как вернуть сообщения?",
        "undoHide"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ]
  },
  "showIds": {
    "recovery": true,
    "title": "Номера сообщений",
    "text": "Нажми шестерёнку вверху. Включи «Номера сообщений» (Message IDs), затем закрой настройки и вернись к переписке. Нумерация начинается с нуля.",
    "choices": [
      [
        "Вижу номера",
        "hideRange"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "panel": "user-settings-block",
    "target": "#mesIDDisplayEnabled"
  },
  "hideCmd": {
    "recovery": true,
    "title": "Скрыть от модели",
    "text": "В строке, где обычно пишешь герою, введи команду со своими номерами и нажми самолётик. Для примера с сообщениями №1–40 это выглядит так.\n\n/hide 1-40\n\nПосле hide нужен пробел. Старые реплики останутся в чате, но Таверна перестанет подставлять их в запрос. Теперь попробуй одну короткую реплику.",
    "choices": [
      [
        "Как вернуть всё обратно?",
        "undoHide"
      ],
      [
        "Опять 429",
        "all429"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ]
  },
  "undoHide": {
    "recovery": true,
    "title": "Вернуть сообщения модели",
    "text": "В той же строке введи /unhide и тот же диапазон, который ты скрыл. Например, для /hide 1-40 введи команду ниже и нажми самолётик.\n\n/unhide 1-40\n\nЕсли скрывал несколько отрезков, повтори для каждого. Без номеров команда затронет только последнее сообщение.",
    "choices": [
      [
        "К выбору сообщений",
        "hideRange"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ]
  },
  "verifyFix": {
    "title": "Проверяем результат",
    "text": "Под розеткой нажми «Подключиться». Если появилось соединение, нажми «Тестовое сообщение». Если такой кнопки нет, отправь герою короткое «Привет». На платной модели проверка может стоить денег. Успешный тест или новая реплика означают, что модель отвечает.",
    "recovery": true,
    "choices": [
      [
        "Получилось",
        "@chat"
      ],
      [
        "Нет соединения",
        "offline"
      ],
      [
        "Есть номер ошибки",
        "code"
      ],
      [
        "Ответ пустой",
        "silent"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "panel": "rm_api_block",
    "target": ".api_button, #horde_api_key_button"
  },
  "fixKey": {
    "title": "Как заменить ключ",
    "text": "Сначала под розеткой проверь название сервиса. На его сайте открой API Keys. Если ключ отозван или потерян, создай новый. Скопируй его в поле ключа именно этого сервиса в Таверне. Нажми «Подключиться». Если поле очистилось, проверь статус внизу. Сохранённый ключ обычно скрывается.",
    "recovery": true,
    "choices": [
      [
        "Ключ Gemini",
        "googleStart"
      ],
      [
        "Ключ OpenRouter",
        "routerKey"
      ],
      [
        "Адрес и ключ дал автор прокси",
        "proxyIssue"
      ],
      [
        "Проверить результат",
        "verifyFix"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "panel": "rm_api_block",
    "target": "input[id^=\"api_key_\"], #horde_api_key"
  },
  "fixAccess": {
    "title": "Проверка доступа",
    "text": "На сайте сервиса войди в тот аккаунт, где создавал ключ. В каталоге открой выбранную модель. Если она недоступна, выбери разрешённую модель под розеткой. Если отказ остался даже с ней, проверь уведомления аккаунта и обратись в поддержку сервиса.",
    "recovery": true,
    "choices": [
      [
        "Показать список моделей",
        "fixModel"
      ],
      [
        "Поменять сервис",
        "ready"
      ],
      [
        "Что написать в поддержку?",
        "support"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ]
  },
  "fixModel": {
    "title": "Выбираем другую модель",
    "text": "Под розеткой нажми «Подключиться». В списке моделей запомни прежнее название и выбери доступную замену. Сверь цену на сайте сервиса, даже если старая модель была бесплатной. Повтори проверку. Если замена отвечает, можно продолжить тот же чат с ней.",
    "recovery": true,
    "choices": [
      [
        "Проверить ответ",
        "verifyFix"
      ],
      [
        "Список пуст",
        "empty"
      ],
      [
        "Модель нужно вписать вручную",
        "emptyCustom"
      ],
      [
        "Хочу остаться на бесплатном тарифе",
        "zero"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "panel": "rm_api_block",
    "target": "select[id^=\"model_\"], #horde_model, #openrouter_model, #ollama_model, #custom_model_id, select[id$=\"_model\"]"
  },
  "fixAddress": {
    "title": "Что вставить в поле адреса",
    "text": "Сохрани прежний адрес в личных заметках. В инструкции найди Base URL или API URL для выбранного типа подключения. Скопируй строку полностью, включая http:// или https://. Не дописывай /v1 второй раз. Под розеткой замени адрес и нажми «Подключиться».",
    "recovery": true,
    "choices": [
      [
        "Проверить ответ",
        "verifyFix"
      ],
      [
        "Не вижу поля адреса",
        "address"
      ],
      [
        "Запускаю модель на компьютере",
        "local"
      ],
      [
        "Мне дали только ссылку",
        "urlHelp"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "panel": "rm_api_block",
    "target": "input[data-server-history], #custom_api_url_text"
  },
  "fixPreset": {
    "title": "Проверка без авторского пресета",
    "text": "Вверху слева открой «Генерацию» значком с тремя ползунками. В выделенном списке выбран пресет — набор настроек ответа. Запомни его название. Выбери прежний рабочий набор для той же модели и попробуй короткую реплику. Если ничего не изменилось, верни прежний выбор.",
    "recovery": true,
    "choices": [
      [
        "Заработало. Как подобрать замену?",
        "presetModels"
      ],
      [
        "Не вижу стандартного набора",
        "identifyPreset"
      ],
      [
        "Снова ошибка",
        "logHelp"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "panel": "left-nav-panel",
    "target": "select[id^=\"settings_preset\"]"
  },
  "pickFile": {
    "title": "Таверна не видит файл",
    "text": "В браузере открой «Загрузки» и проверь, закончилась ли загрузка. Если файл заканчивается на .zip, сначала распакуй его. Вернись в Таверну, нажми импорт в нужном разделе и в окне выбора открой «Загрузки». На телефоне выбери «Файлы», если открылась галерея.",
    "recovery": true,
    "choices": [
      [
        "Это пресет ответа",
        "presetType"
      ],
      [
        "Это шаблон для свитка",
        "templates"
      ],
      [
        "Карточка героя",
        "cardFile"
      ],
      [
        "Не знаю, что в файле",
        "unknown"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ]
  },
  "retryAnswer": {
    "title": "Как повторить ответ",
    "text": "Если видишь кнопку остановки, дождись окончания генерации. Затем у строки ввода нажми три полоски и выбери «Создать ответ заново». Если в чате уже есть хороший ответ, лучше воспользуйся стрелкой вправо под ним. Повторный запрос может быть платным.",
    "recovery": true,
    "choices": [
      [
        "Получился пустой ответ",
        "streamCheck"
      ],
      [
        "Оборвалось на полуслове",
        "cut"
      ],
      [
        "Снова нет ответа",
        "logHelp"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "panel": "chat",
    "target": "#options_button"
  },
  "fixLength": {
    "title": "Где увеличить длину",
    "text": "Вверху под ползунками найди «Ответ» или «Максимум токенов». Запиши прежнее число. Если оно равно 350, для пробы поставь 500, когда модель это допускает. Больший ответ может стоить дороже. Повтори генерацию. Если разницы нет, верни старое число.",
    "recovery": true,
    "choices": [
      [
        "Запросить ответ заново",
        "retryAnswer"
      ],
      [
        "Появилось Context length",
        "length"
      ],
      [
        "Обрывается с тем же пресетом",
        "fixPreset"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "panel": "left-nav-panel",
    "target": "#amount_gen, #openai_max_tokens"
  },
  "contextCheck": {
    "title": "Сверим размер контекста",
    "text": "На странице модели найди Context window. Это объём текста, который она может обработать за раз. Запиши прежнее число в поле «Контекст» под ползунками. Если оно больше ограничения модели, уменьши до разрешённого значения. Оставь место для ответа. Если уже укладываешься, попробуй сократить историю.",
    "recovery": true,
    "choices": [
      [
        "Сократить историю без удаления",
        "long429"
      ],
      [
        "Проверить короткий запрос",
        "verifyFix"
      ],
      [
        "Даже новый чат не работает",
        "fixPreset"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "panel": "left-nav-panel",
    "target": "#max_context, #openai_max_context"
  },
  "noteFix": {
    "title": "Правило для этого чата",
    "text": "Нажми три полоски возле строки ввода и найди «Авторские заметки» (Author’s Note). В заметку текущего чата добавь с новой строки «Описывай только слова и поступки своего героя. Дождись моей реплики, прежде чем продолжить». Для языка можно добавить «Отвечай на русском». Прежний текст не стирай. Если частота вставки равна нулю, заметка отключена. Для проверки выбери 1.",
    "recovery": true,
    "choices": [
      [
        "Проверить на новом ответе",
        "retryAnswer"
      ],
      [
        "Не вижу заметок",
        "me"
      ],
      [
        "Герой всё ещё пишет за меня",
        "fixPreset"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "panel": "chat",
    "target": "#options_button"
  },
  "externalMedia": {
    "title": "Пропала картинка или виден код",
    "text": "Если вместо картинки виден адрес или пустое место, проверь в настройках запрет внешних медиа. При блокировке внешний сайт не получает запрос изображения. С незнакомой карточкой оставь защиту включённой. Если вместо картинки видишь теги вроде <div>, проверь инструкцию автора пресета. Для оформления может требоваться дополнение.",
    "recovery": true,
    "choices": [
      [
        "Сравнить с другим пресетом",
        "fixPreset"
      ],
      [
        "Проверить дополнения",
        "extensions"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "panel": "user-settings-block",
    "target": "#forbid_external_media"
  },
  "busyPort": {
    "title": "Адрес уже занят",
    "text": "Если в окне запуска написано EADDRINUSE, этот адрес уже используется. Проверь старую вкладку Таверны или открой адрес из первого окна запуска. Если чат загрузился, оставь первое окно открытым. Если нет, перезапусти только свою копию Таверны.",
    "recovery": true,
    "choices": [
      [
        "Как перезапустить на компьютере?",
        "restartPC"
      ],
      [
        "Как перезапустить в Termux?",
        "restartAndroid"
      ],
      [
        "Не знаю, что занимает порт",
        "support"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ]
  },
  "restartPC": {
    "title": "Перезапуск на компьютере",
    "text": "Скопируй неотправленный текст. Найди окно терминала, в котором запускал именно эту Таверну. Если она ещё работает, нажми там Ctrl+C и дождись остановки. Запусти её один раз и открой адрес, который появится в этом окне. Если окно не твоё, ничего в нём не останавливай.",
    "recovery": true,
    "choices": [
      [
        "Запуск Windows",
        "win"
      ],
      [
        "Запуск macOS или Linux",
        "linux"
      ],
      [
        "Снова занят порт",
        "support"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ]
  },
  "restartAndroid": {
    "title": "Перезапуск на Android",
    "text": "Открой Termux и вернись в сессию, из которой запускал Таверну. Если она работает, нажми CTRL в панели Termux, затем C. Когда вернётся строка ввода, запусти Таверну один раз. Оставь Termux открытым в фоне и перейди в браузер по адресу из терминала.",
    "recovery": true,
    "choices": [
      [
        "Показать команды запуска",
        "android"
      ],
      [
        "Порт всё ещё занят",
        "support"
      ],
      [
        "Вернуться к шагу",
        "@retry"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ]
  },
  "key400": {
    "title": "Сервис отклонил ключ",
    "text": "Открой подключение и проверь, для какого сервиса выпущен ключ. Если он отозван или скопирован не целиком, вставь действующий ключ этого сервиса. Никому его не отправляй.",
    "choices": [
      [
        "Показать поле ключа",
        "fixKey"
      ],
      [
        "Как проверить сохранённый ключ?",
        "hiddenKey"
      ],
      [
        "Проверить подключение",
        "verifyFix"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true
  },
  "region400": {
    "title": "Сервис недоступен в этом регионе",
    "text": "Сервис отклонил запрос из региона, где запущена Таверна или её прокси. Если Таверна на чужом сервере, уточни регион у владельца. Для продолжения выбери доступный сервис.",
    "choices": [
      [
        "Выбрать подключение",
        "zero"
      ],
      [
        "Проверить адрес",
        "fixAddress"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true
  },
  "privacy404": {
    "title": "Условия обработки данных не совпали",
    "text": "OpenRouter не нашёл провайдера с твоими настройками конфиденциальности. Выбери другую модель. Если решишь изменить разрешения, сначала проверь, кто сможет хранить или публиковать переписку.",
    "choices": [
      [
        "Выбрать модель",
        "fixModel"
      ],
      [
        "Проверить подключение",
        "verifyFix"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true,
    "link": [
      "Конфиденциальность OpenRouter",
      "https://openrouter.ai/settings/privacy"
    ]
  },
  "proxyKeys": {
    "title": "У прокси нет свободных ключей",
    "text": "Подожди несколько минут и повтори запрос один раз. Если ошибка осталась, выбери другое подключение или обратись к владельцу прокси. Не передавай ему личный ключ.",
    "choices": [
      [
        "Повторить ответ",
        "retryAnswer"
      ],
      [
        "Другое подключение",
        "zero"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true
  },
  "sharedIp": {
    "title": "Сработал лимит аккаунтов на одном IP",
    "text": "Один адрес могут использовать несколько человек. Если у тебя один аккаунт, обратись в поддержку сервиса. Укажи время ошибки и её код без ключа и переписки.",
    "choices": [
      [
        "Выбрать другой сервис",
        "zero"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true
  },
  "freeUsed": {
    "title": "Бесплатные запросы закончились",
    "text": "Проверь остаток и время обновления в личном кабинете сервиса. Чтобы продолжить сейчас, выбери другое доступное подключение.",
    "choices": [
      [
        "Другое подключение",
        "zero"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true
  },
  "upstream": {
    "title": "Провайдер временно ограничил запросы",
    "text": "Подожди пару минут и повтори один раз. Если модель всё ещё занята, выбери другую. Чат можно оставить открытым.",
    "choices": [
      [
        "Повторить ответ",
        "retryAnswer"
      ],
      [
        "Сменить модель",
        "fixModel"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true
  },
  "answerBudget": {
    "title": "Для ответа оставлено слишком много места",
    "text": "Уменьши «Макс. длина ответа». Например, если лимит модели 32 000 токенов, а сообщения заняли 14 626, на ответ остаётся 17 374. Вместо 20 000 попробуй 2 000 и повтори запрос.",
    "choices": [
      [
        "Повторить ответ",
        "retryAnswer"
      ],
      [
        "Сверить контекст",
        "contextCheck"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true,
    "panel": "left-nav-panel",
    "target": "#openai_max_tokens, #amount_gen"
  },
  "mandatory": {
    "title": "Не помещаются обязательные инструкции",
    "text": "Сверь размер контекста с лимитом модели. Если он занижен, увеличь до допустимого значения. Если уже на максимуме, сократи инструкции пресета или описание героя. Проверь, сколько места оставлено для ответа.",
    "choices": [
      [
        "Показать длину ответа",
        "answerBudget"
      ],
      [
        "Посмотреть пресеты",
        "fixPreset"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true,
    "panel": "left-nav-panel",
    "target": "#openai_max_context, #max_context"
  },
  "test400": {
    "title": "Отправь одно тестовое сообщение",
    "text": "Нажми «Тестовое сообщение» один раз. Если кнопки нет, проверь соединение. Если тест прошёл, попробуй короткую реплику в чате.",
    "choices": [
      [
        "Проверить соединение",
        "verifyFix"
      ],
      [
        "Тест прошёл, чат молчит",
        "silent"
      ],
      [
        "Снова 400",
        "code400"
      ],
      [
        "К списку тем",
        "@done"
      ]
    ],
    "recovery": true,
    "panel": "rm_api_block",
    "target": "#test_api_button, .api_button"
  }
};
