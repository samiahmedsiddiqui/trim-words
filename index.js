"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const trim_php_1 = __importDefault(require("trim-php"));
const DEFAULT_NUM_WORDS = 55;
const DEFAULT_MORE = '&hellip;';
const SEPARATING_TAGS = /<\/?(address|article|aside|blockquote|br|dd|div|dl|dt|figcaption|figure|footer|h[1-6]|header|hr|li|main|nav|ol|p|pre|section|table|tbody|td|tfoot|th|thead|tr|ul)\b[^>]*>/gi;
function trimWords(text, numWords, more) {
    const sep = ' ';
    let limit = Math.floor(Number(numWords));
    if (!Number.isFinite(limit) || limit < 1) {
        limit = DEFAULT_NUM_WORDS;
    }
    if (!more) {
        more = DEFAULT_MORE;
    }
    text = text === null || text === undefined ? '' : String(text);
    text = text.replace(/<(script|style)([\S\s]*?)>([\S\s]*?)<\/(script|style)>/ig, '');
    text = text.replace(SEPARATING_TAGS, ' ');
    text = text.replace(/(<([^>]+)>)/ig, '');
    text = new trim_php_1.default().trim(text).trim();
    if (text === '') {
        return text;
    }
    const wordsArray = text.split(/\s+/, limit + 1);
    if (wordsArray.length > limit) {
        wordsArray.pop();
        text = wordsArray.join(sep);
        text = text + more;
    }
    else {
        text = wordsArray.join(sep);
    }
    return text;
}
exports.default = trimWords;
