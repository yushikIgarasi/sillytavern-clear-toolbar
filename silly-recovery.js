// Observe the active controls only. Never read key contents, URLs or chat text.
export function recoveryCoach({ pages, main, status, active, refresh, successText, eventSource, eventTypes }) {
    const keySteps = new Set(['key400','code401','hiddenKey','fixKey']);
    const network = new Set(['offline','verifyFix','test400','code400','trouble','fetchIssue','netReset','netAbort','timeout','refused','netName','silent','code404','code405','invalid','fixAddress','badModel','fixModel','switch429','empty','emptyCustom','emptyHorde','emptyLocal','emptyService','noEndpoint']);
    const budget = new Set(['length','mandatory','contextCheck','answerBudget','fixLength','cut']);
    const quota = new Set(['code429','minuteCap','tokenCap','upstream','retry429','code500 / 502 / 503']);
    const monitor = new Set([...keySteps,...network,...budget,...quota,'streamCheck','fixPreset','badParam','badPreset','externalMedia','showIds','code402','code403','dayCap','privacy404','proxyKeys','region400','sharedIp','freeUsed','blockedReply','retryAnswer','long429','summaryHelp','manualSummary','hideRange','hideCmd','undoHide','noteFix','quality','repeat','language','me','slow','memory','swipe','logHelp','errorWords','code','slowHorde','slowLocal','slowCloud','geminiCap','routerCap','otherCap','all429','limitWhere','findProvider','fixAccess','modelsHelp','urlProblem','keyHelp','routerHelp','templateHelp']);
    const input = id => document.getElementById(id);
    const api = 'rm_api_block';
    const gen = 'left-nav-panel';
    const topics = ['К списку тем','@done'];
    const check = ['Проверить подключение','verifyFix'];
    const retry = ['Повторить ответ','retryAnswer'];
    const model = ['Выбрать модель','fixModel'];
    const buttons = { openai:'#api_button_openai', koboldhorde:'#horde_api_key_button', novel:'#api_button_novel', kobold:'#api_button', textgenerationwebui:'#api_button_textgenerationwebui' };
    const buttonSelector = '.api_button, #horde_api_key_button';
    const keyFields = pages.fixKey.target;
    const modelFields = pages.fixModel.target + ', #model_google_select, #model_openrouter_select';
    const page = (title, text, choices, panel, target) => ({ recovery:true, title, text, choices:[...choices,topics], panel, target });
    function control(panel, selector) {
        const root = input(panel);
        for (const node of root?.querySelectorAll(selector) || []) {
            if (node.type === 'hidden') continue;
            let parent = node;
            while (parent && parent !== root && getComputedStyle(parent).display !== 'none') parent = parent.parentElement;
            if (parent === root) return node;
        }
    }
    function inspect(id = step) {
        const provider = main.value === 'openai' ? input('chat_completion_source') : main.value === 'textgenerationwebui' ? input('textgen_type') : main;
        const chatAPI = main.value === 'openai';
        const key = chatAPI ? input('api_key_' + provider?.value) || control(api,keyFields) : control(api,keyFields);
        const labels = input('viewSecrets');
        const saved = labels?.getAttribute('key_saved_text');
        const missing = labels?.getAttribute('missing_key_text');
        const state = !key ? 'unknown' : key.placeholder && !key.matches(':placeholder-shown') ? 'typed'
            : saved && key.placeholder.startsWith(saved) ? 'saved'
            : missing && key.placeholder.startsWith(missing) ? 'missing' : 'unknown';
        const modelName = provider?.value === 'makersuite' ? 'google' : provider?.value;
        const m = (chatAPI && input('model_' + modelName + '_select')) || control(api,modelFields);
        const stream = control(gen,pages.streamCheck.target);
        const preset = control(gen,pages.fixPreset.target);
        const num = id => Number(input(id)?.value) || 0;
        return {
            provider: provider?.selectedOptions?.[0]?.textContent.trim() || main.value, source:provider?.value,
            key:state, keyId:key?.id, online:status(), modelId:m?.id,
            model:m?.selectedOptions ? Array.from(m.selectedOptions,o=>o.value).join(',') : m?.value.trim(),
            stream:stream?.checked, preset:preset?.value,
            context:num(main.value === 'openai' ? 'openai_max_context' : 'max_context'),
            answer:num(main.value === 'openai' ? 'openai_max_tokens' : 'amount_gen'),
            summary:['summaryHelp','manualSummary','long429'].includes(id) ? input('memory_contents')?.textLength : undefined,
            note:['noteFix','language','me'].includes(id) ? input('extension_floating_prompt')?.textLength : undefined,
            interval:id === 'noteFix' ? input('extension_floating_interval')?.value : undefined,
            hidden:['hideCmd','undoHide','hideRange'].includes(id) ? SillyTavern.getContext().chat?.reduce((count,m)=>count + Number(Boolean(m?.is_system)),0) : undefined,
            media:input('forbid_external_media')?.checked, ids:input('mesIDDisplayEnabled')?.checked,
        };
    }
    let first, step, timer, result, signature, test, deadline, limit, scope, addressChanged, keyChanged;
    function reset() {
        clearInterval(timer);
        timer = first = step = result = signature = test = scope = deadline = limit = null;
        addressChanged = keyChanged = false;
    }
    function open(until, maximum) {
        reset();
        deadline = until;
        limit = maximum;
    }
    function live(id, base) {
        if (!monitor.has(id)) { reset(); return base; }
        const s = inspect(id);
        const connect = buttons[main.value] || buttonSelector;
        if (base.target === buttonSelector) base = {...base,target:connect};
        if (s.modelId && ['fixModel','switch429'].includes(id)) base = {...base,target:'#'+s.modelId};
        if (main.value === 'openai') {
            if (base.target === pages.contextCheck.target) base = {...base,target:'#openai_max_context'};
            if (base.target === pages.answerBudget.target) base = {...base,target:'#openai_max_tokens'};
        }
        if (step !== id) {
            step = id;
            first = s;
            result = test = null;
            addressChanged = keyChanged = false;
            if (!scope) scope = s.source;
        }
        if (!timer) timer = setInterval(tick, 450);
        const changed = first.source !== s.source;
        const left = Math.max(0, Math.ceil(((deadline || 0) - Date.now()) / 1000));
        signature = JSON.stringify([s, left, result, addressChanged, keyChanged]);
        if (result === 'reply') return page('Ответ пришёл!', 'В чате появилась новая реплика. Если она закончена, можно продолжать разговор.', [['Продолжить чат','@close'],['Ответ оборвался','cut'],['Есть другая проблема','trouble']]);
        if (result === 'test') return page('Тест прошёл', 'Сервис ответил на тест. Вернись в чат и повтори последнюю реплику. Так проверим, проходит ли запрос с историей.',[retry,['Проблема только в этом чате','length'],['Закрыть подсказку','@close']]);
        if (result === 'failed') return page('Тест не прошёл','У нового уведомления нажми «Как исправить?». Если есть только номер, выбери его здесь.',[['Выбрать номер','code'],['Проверить ключ','fixKey'],model]);
        if (quota.has(id) && deadline && scope === s.source && first.model === s.model) {
            return left ? page('До повторной попытки · ' + left + ' с','Сервис попросил сделать паузу. Я отсчитаю оставшееся время. Запрос сам не отправится.',[model,['Проверить лимиты','limitWhere']])
                : page('Можно повторить запрос','Пауза, указанная сервисом, прошла. Попробуй получить ответ один раз. Если лимит остался, проверь его в кабинете сервиса.',[retry,['Проверить лимиты','limitWhere'],model]);
        }
        const horde = main.value === 'koboldhorde';
        const needsModel = s.modelId && !s.model;
        const next = () => needsModel ? page('Осталось выбрать модель','В списке нет выбранной модели. Выбери доступную. Если список пуст, обнови его или проверь подключение.',[['Список пуст',horde?'emptyHorde':'empty'],check],api,'#'+s.modelId)
            : main.value === 'openai' ? page('Проверим ответ модели','Нажми «Тестовое сообщение» один раз. На платной модели тест может стоить денег. Я дождусь результата.',[['Кнопки нет','offline'],['Вернуться в чат','@chat']],api,'#test_api_button')
            : page('Проверим ответ в чате','Таверна показывает соединение. Перейди к герою и отправь короткую реплику. На платной модели это может стоить денег.',[['Перейти в чат','@chat'],model]);
        const connected = s.online === 'online' || s.online === 'unchecked';
        if (!network.has(id) && !keySteps.has(id) && (changed || (s.model && first.model !== s.model))) {
            return page('Подключение изменилось','Проверь стоимость выбранной модели. Когда будешь готова, проверь соединение и запроси новый ответ.',[check,retry,model]);
        }
        if (id === 'code402' && s.source !== 'openrouter') {
            return page('Сервис запросил оплату','Проверь стоимость модели и остаток запросов в личном кабинете ' + s.provider + '. Если ожидался бесплатный ответ, не повторяй запрос до проверки.',[model,['Бесплатные варианты','zero']]);
        }
        if (keySteps.has(id) || network.has(id)) {
            if (addressChanged && s.online === first.online) return page('Адрес изменён','Нажми «Подключиться». Если Таверна примет адрес, проверим модель.',[check,model],api,connect);
            if (s.online === 'invalid' && !keySteps.has(id)) return pages.invalid;
            if (keySteps.has(id) || (['offline','verifyFix','test400','code400','trouble'].includes(id) && !horde && ['missing','typed'].includes(s.key) && (s.key==='typed' || !connected) && ['makersuite','openrouter','openai','claude','deepseek'].includes(s.source))) {
                const source = s.source === 'makersuite' ? 'googleStart' : s.source === 'openrouter' ? 'routerKey' : 'ready';
                if (horde) return page('Сейчас выбран AI Horde','В AI Horde можно работать без личного ключа. Если ошибка была у другого сервиса, сначала выбери его в списке API. Для Horde проверь выбор моделей.',[['Проверить модели','fixModel'],['Выбрать другой сервис','ready'],check],api,'#main_api');
                if (!s.keyId) return page('Проверим сервис','Сейчас поле ключа не видно. Выбери подключение, на котором появилась ошибка.',[['Выбрать сервис','ready'],check],api,'#main_api');
                if (s.key === 'typed') return page('Ключ введён','Нажми «Подключиться» для ' + s.provider + '. После сохранения проверим, принимает ли сервис ключ.',[check,['Другой сервис','ready']],api,connect);
                if (s.key === 'saved' && (keyChanged || first.key !== 'saved' || changed)) {
                    if (connected) return {...next(), text:'Ключ сохранён. ' + next().text};
                    return page('Ключ сохранён','Таверна сохранила ключ. Теперь нажми «Подключиться» и дождись статуса соединения.',[check,model],api,connect);
                }
                if (s.key === 'missing') return page('Ключ пока не добавлен','Для ' + s.provider + ' нет сохранённого ключа. Если это нужный сервис, вставь его ключ в выделенное поле. Если используешь прокси, проверь инструкцию его владельца.',[['Где взять ключ?',source],['У меня прокси','proxyIssue'],['Другой сервис','ready']],api,'#'+s.keyId);
                if (id === 'hiddenKey') return base;
                return page(s.key === 'saved' ? 'Ключ уже сохранён' : 'Проверим ключ', 'Сейчас выбран ' + s.provider + '. Проверь, что ключ выдан именно этим сервисом. Если старый ключ отозван, вставь новый в выделенное поле. Не отправляй его в чат.',[['Выбрать сохранённый ключ','hiddenKey'],['Где взять новый?',source],check],api,'#'+s.keyId);
            }
            if (connected && (s.online !== first.online || id === 'test400' || id === 'verifyFix' || id === 'offline' || (s.model && s.model !== first.model))) return next();
            if (needsModel && connected && ['badModel','empty','fixModel','code400','silent','trouble'].includes(id)) return next();
            if (changed || (s.model && first.model !== s.model)) return page('Выбор изменился','Теперь нажми «Подключиться», чтобы проверить выбранное подключение.',[check,model],api,connect);
            if (id === 'test400' && !connected) return pages.verifyFix;
        }
        const verifyChange = text => page('Проверим изменение',text + ' Повтори генерацию один раз. Если ошибка вернётся, открой новое уведомление.',[retry,check,['Выбрать другую причину','trouble']]);
        if (budget.has(id)) {
            const max = scope === s.source && first.model === s.model ? limit : 0;
            const numbers = 'Контекст в Таверне — ' + s.context + ', максимум на ответ — ' + s.answer + ' токенов. ';
            if (max && s.context > max) return page('Контекст больше лимита модели',numbers + 'Сервис указал предел ' + max + '. Уменьши размер контекста до этого значения.',[['Сократить историю','long429'],model],gen,main.value === 'openai' ? '#openai_max_context' : pages.contextCheck.target);
            if (s.answer && s.context && s.answer >= s.context) return page('Не осталось места для истории',numbers+'Уменьши длину ответа, чтобы оставить место для сообщений и инструкций.',[['Сверить контекст','contextCheck'],model],gen,main.value === 'openai' ? '#openai_max_tokens' : pages.answerBudget.target);
            if (s.answer !== first.answer || s.context !== first.context) return verifyChange(numbers);
            if (s.context && s.answer && id !== 'cut') return {...base,text:numbers + base.text};
        }
        if (id === 'streamCheck' && s.stream === false) return first.stream ? verifyChange('Стриминг выключен. Теперь ответ должен прийти целиком.')
            : page('Стриминг уже выключен','Ответ уже приходит целиком. Проверь, отвечает ли модель на короткое сообщение.',[check,['Проверить пресет','fixPreset'],model]);
        if (['fixPreset','badPreset','badParam'].includes(id) && first.preset !== s.preset) return verifyChange('Выбран другой пресет.');
        if (s.summary && first.summary !== s.summary) return page('Пересказ изменился','Проверь имена, важные события и последнюю сцену в поле «Текущий пересказ». Если всё верно, можно скрыть от модели старые сообщения. Они останутся в чате.',[['Выбрать сообщения','hideRange'],['Исправить пересказ','manualSummary']]);
        if (s.note && (s.note !== first.note || s.interval !== first.interval)) {
            if (s.interval === '0') return page('Заметка отключена','Текст уже есть. Поставь частоту вставки 1, чтобы модель получала заметку при каждом ответе.',[['Вернуться к инструкции','me']]);
            return verifyChange('Заметка изменилась. Проверь, следует ли герой новому правилу.');
        }
        if (s.hidden > first.hidden) return page('Часть истории скрыта','Эти сообщения останутся на экране. Проверь, хватает ли герою пересказа для продолжения.',[retry,['Вернуть сообщения','undoHide']]);
        if (s.hidden < first.hidden) return page('Сообщения снова доступны модели','Теперь в запрос может попасть больше текста. Если история не поместится, проверь контекст.',[retry,['Сверить контекст','contextCheck']]);
        if (id === 'showIds' && s.ids) return page('Номера сообщений включены','Посмотри номер последней реплики и выбери, какую часть истории оставить в контексте.',[['Как указать диапазон?','hideCmd']]);
        if (id === 'externalMedia' && s.media === false) return page('Внешние медиа разрешены','Проверь настройки конкретного героя и доступность ссылки. Открывай только знакомые источники.',[['Вернуться к герою','@chat'],['Нужна помощь','support']]);
        if (['netReset','netAbort','timeout','silent','fetchIssue','cut'].includes(id) && s.stream !== undefined) {
            if (first.stream && !s.stream) return verifyChange('Стриминг выключен.');
            const rest = base.choices.filter(([,to])=>to !== 'streamCheck');
            return {...base, choices:s.stream ? [['Ответ обрывается по частям','streamCheck'],...rest] : rest};
        }
        return base;
    }
    function tick() {
        if (!active()) { clearInterval(timer); timer = null; return; }
        if (result) return;
        if (!step || !pages[step]) return;
        const old = signature;
        live(step,pages[step]);
        if (signature !== old) refresh();
    }
    function finish(value) {
        if (!active() || !step) return;
        result = value;
        test = null;
        refresh();
    }
    document.addEventListener('input', e => {
        if (!active() || !step) return;
        if (e.target.matches(keyFields) && !e.target.matches(':placeholder-shown')) keyChanged = true;
        if (e.target.matches(pages.fixAddress.target)) addressChanged = true;
    });
    document.addEventListener('click', e => {
        if (!active() || !step) return;
        if (e.target.closest('#test_api_button')) test = inspect();
        if (e.target.closest(buttonSelector)) addressChanged = false;
    },true);
    function toast(node) {
        if (!active() || !step) return;
        const msg = node.querySelector('.toast-message')?.textContent;
        if (test && node.matches('.toast-success') && msg === successText) {
            const now = inspect();
            if (test.source === now.source && test.model === now.model) finish('test');
        }
        if (test && node.matches('.toast-error') && /API/i.test(node.textContent)) finish('failed');
    }
    let generating = false;
    if (eventTypes.GENERATION_STARTED) eventSource.on(eventTypes.GENERATION_STARTED,(type, options, dryRun)=>{
        generating = !dryRun && active() && ['normal','swipe','continue','regenerate'].includes(type);
    });
    for (const event of [eventTypes.GENERATION_STOPPED,eventTypes.GENERATION_ENDED,eventTypes.CHAT_CHANGED]) {
        if (event) eventSource.on(event,()=>{
            generating = false;
            if (event === eventTypes.CHAT_CHANGED && active() && step) {
                first = inspect();
                result = test = null;
                signature = null;
            }
        });
    }
    if (eventTypes.CHARACTER_MESSAGE_RENDERED) eventSource.on(eventTypes.CHARACTER_MESSAGE_RENDERED,(id,type)=>{
        if (!generating || !active() || !step || !['normal','swipe','continue','regenerate'].includes(type)) return;
        const message = SillyTavern.getContext().chat?.[id];
        if (message && !message.is_user && !message.is_system && message.mes?.length > 0) {
            generating = false;
            finish('reply');
        }
    });
    return { live, open, reset, toast };
}
