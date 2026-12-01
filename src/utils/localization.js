/**
 * Resolves a localized field on a data record (e.g. description / description_es).
 * Falls back cleanly to the base English field when a translation is absent.
 */
export function getLocalizedField(record, field, language = 'en') {
    if (!record) return '';
    const isSpanish = typeof language === 'string' && language.toLowerCase().startsWith('es');
    if (isSpanish) {
        const esValue = record[`${field}_es`];
        if (Array.isArray(esValue) ? esValue.length > 0 : Boolean(esValue)) {
            return esValue;
        }
    }
    return record[field] ?? '';
}
