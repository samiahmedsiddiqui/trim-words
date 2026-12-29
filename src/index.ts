import trimPhp from 'trim-php';

const DEFAULT_NUM_WORDS = 55;
const DEFAULT_MORE = '&hellip;';

// Tags that separate words when they are removed, such as paragraphs and line breaks.
const SEPARATING_TAGS = /<\/?(address|article|aside|blockquote|br|dd|div|dl|dt|figcaption|figure|footer|h[1-6]|header|hr|li|main|nav|ol|p|pre|section|table|tbody|td|tfoot|th|thead|tr|ul)\b[^>]*>/gi;

/**
 * Trims text to a certain number of words.
 * @param text The string that will be trimmed to certain number of words.
 * @param numWords Number of words. Default `55`.
 * @param more What to append if `text` needs to be trimmed. Default `&hellip;`.
 * @returns Trimmed text.
 */
function trimWords(text: string, numWords?: number, more?: string): string {
  const sep = ' ';
  let limit = Math.floor(Number(numWords));

  if (!Number.isFinite(limit) || limit < 1) {
    limit = DEFAULT_NUM_WORDS;
  }

  if (!more) {
    more = DEFAULT_MORE;
  }

  text = text === null || text === undefined ? '' : String(text);

  // strip script and style tags with its content
  text = text.replace(/<(script|style)([\S\s]*?)>([\S\s]*?)<\/(script|style)>/ig, '');
  // keep a space where block tags and line breaks were, so words don't run together
  text = text.replace(SEPARATING_TAGS, ' ');
  // strip all the other HTML tags
  text = text.replace(/(<([^>]+)>)/ig, '');
  text = new trimPhp().trim(text).trim();

  if (text === '') {
    return text;
  }

  const wordsArray = text.split(/\s+/, limit + 1);
  if (wordsArray.length > limit) {
    wordsArray.pop();
    text = wordsArray.join(sep);
    text = text + more;
  } else {
    text = wordsArray.join(sep);
  }

  return text;
}

exports.default = trimWords;
