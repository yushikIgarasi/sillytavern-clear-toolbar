// Only inspect error fields. Never retain a response, request, or chat.
export function diagnose(value, status = 0) {
    let obj = value;
    if (typeof value === 'string' && value.length < 65536) {
        try { obj = JSON.parse(value); } catch { /* plain text */ }
    }
    const err = obj?.detail?.error ?? obj?.error ?? obj;
    const fields = [err?.cause?.code, err?.code, err?.status, err?.type, err?.message, err?.name,
        obj?.message, err?.metadata?.raw, typeof err === 'string' ? err : ''];
    if (Array.isArray(err?.details)) for (const d of err.details.slice(0, 12)) {
        fields.push(d?.reason, d?.retryDelay && 'retryDelay ' + d.retryDelay);
        if (Array.isArray(d?.violations)) for (const v of d.violations.slice(0, 8)) fields.push(v?.quotaId);
        if (Array.isArray(d?.fieldViolations)) fields.push(d.fieldViolations[0]?.description);
    }
    const s = fields.filter(x => typeof x === 'string').map(x => x.slice(0, 4096)).join(' ');
    const rules = [
        [/ENOTFOUND|EAI_AGAIN/i, 'netName'], [/ECONNRESET/i, 'netReset'], [/ECONNREFUSED/i, 'refused'],
        [/ETIMEDOUT|UND_ERR_CONNECT_TIMEOUT/i, 'timeout'], [/AbortError|operation was aborted/i, 'netAbort'],
        [/no keys available|proxy_no_keys_available/i, 'proxyKeys'],
        [/IP address limit reached|maximum \d+ accounts for IP/i, 'sharedIp'],
        [/insufficient free usage|0 neutrinos remaining/i, 'freeUsed'],
        [/user location is not supported|unsupported_country_region_territory/i, 'region400'],
        [/API_KEY_INVALID|api key not valid|invalid[_ ]api[_ ]key|incorrect api key/i, 'key400'],
        [/matching your data policy|соответствующих вашей политике/i, 'privacy404'],
        [/prohibited_content|content_filter|prompt was blocked|requires moderation|input was flagged/i, 'blockedReply'],
        [/perday|per day|daily (?:token |request )?limit|duration_s\D{0,8}86400/i, 'dayCap'],
        [/tokens\w*perminute|tokens per minute/i, 'tokenCap'],
        [/requests\w*perminute|requests per minute/i, 'minuteCap'],
        [/rate.limited upstream/i, 'upstream'],
        [/mandatory prompts exceed/i, 'mandatory'],
        [/maximum context length|context_length_exceeded|exceeds? the context/i, /in max_tokens/i.test(s) ? 'answerBudget' : 'length'],
        [/unknown name.{0,16}(frequency_penalty|repetition_penalty)|unsupported parameter/i, 'badParam'],
        [/models\/\S+ is not found|invalid model|model_not_found/i, 'badModel'],
        [/candidate text empty|no response from bot/i, 'silent'],
        [/streaming request failed with status 400/i, 'streamCheck'],
        [/insufficient_quota|insufficient credits/i, 'code402'],
        [/unauthenticated|unauthorized/i, 'code401'],
    ];
    const match = rules.find(([pattern]) => pattern.test(s));
    const code = [err?.code, status].map(String).find(x => /^(400|401|402|403|404|405|429|500|502|503)$/.test(x));
    const scene = match?.[1] || (code ? (code.startsWith('5') ? 'server5xx' : 'code' + code) : '');
    const wait = s.match(/retry(?:Delay| in| after)\W{0,8}(\d{1,5}(?:\.\d+)?)s/i)?.[1];
    return { scene, seconds: Math.ceil(Number(wait) || 0) };
}
