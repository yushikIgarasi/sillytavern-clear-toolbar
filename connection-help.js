import { createHelpButton, inRussian } from './generation-help.js';

const panel = document.getElementById('rm_api_block');
const headings = [
    {
        selector: '#title_api',
        ru: ['Тип подключения', 'Если настраиваешь Tavern по гайду, выбери здесь тот же тип подключения. От него зависит, какие поля появятся ниже.', 'У Chat Completion и Text Completion конкретный сервис выбирается следующим пунктом. Для AI Horde, NovelAI и KoboldAI здесь есть отдельные варианты.'],
        en: ['Connection type', 'If you are following a guide, select the same connection type here. It determines which fields appear below.', 'For Chat Completion and Text Completion, pick the specific service in the next selector. AI Horde, NovelAI, and KoboldAI have their own options here.'],
    },
    {
        selector: '#textgenerationwebui_api h4[data-i18n="API Type"]',
        ru: ['Сервис для Text Completion', 'Выбери здесь программу или сервис, который будет генерировать ответы. После выбора Tavern покажет подходящие поля для адреса сервера или ключа.'],
        en: ['Text Completion service', 'Choose the program or service that will generate replies. Tavern will show the appropriate server address or key fields.'],
    },
    {
        selector: '#openai_api h4[data-i18n="Chat Completion Source"]',
        ru: ['Источник Chat Completion', 'Здесь выбирается сервис, через который Tavern будет получать ответы. Например, если в гайде указан OpenRouter, его и нужно выбрать, даже если название самой модели другое.'],
        en: ['Chat Completion source', 'Choose the service Tavern will use to get replies. For example, if your guide says OpenRouter, select it even if the model has a different name.'],
    },
    {
        selector: '#kobold_horde_block > h4[data-i18n="API key"]',
        ru: ['Ключ AI Horde', 'Вставь ключ AI Horde в поле и нажми значок розетки, чтобы его сохранить. Значок ключа рядом открывает менеджер сохранённых ключей.'],
        en: ['AI Horde API key', 'Paste your AI Horde key into the field and press the plug icon to save it. The key icon next to it opens the saved-key manager.'],
    },
];

for (const { selector, ru, en } of headings) {
    const heading = panel?.querySelector(selector);
    if (!heading) continue;
    const row = document.createElement('div');
    row.className = 'clear-connection-heading';
    heading.before(row);
    row.append(heading, createHelpButton(inRussian ? ru : en));
}
