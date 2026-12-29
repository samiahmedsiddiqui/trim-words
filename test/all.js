'use strict';

const assert = require('node:assert');
const { describe, it } = require('node:test');
const trimWords = require('../index').default;

const text = `<h1>What is Geostatistics?</h1 > <script>var a = 1; b = 2;</script><style>p { color: red; }</style><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis tincidunt quam ut ligula ullamcorper interdum. Nulla malesuada purus tristique justo tristique, id posuere purus tristique. Pellentesque non magna ut libero elementum interdum vel vitae ante. Sed porta auctor urna eget venenatis. Mauris nec convallis metus. Sed at dui elit. Donec rhoncus justo neque, finibus commodo dui posuere ut. Maecenas in mi enim. Quisque maximus enim nunc.</p> <p>Donec eu ultricies ipsum. Fusce eget pellentesque urna. Vestibulum lacinia laoreet mi nec posuere. Duis vel elit elementum, scelerisque eros a, sodales eros. Praesent hendrerit neque velit, nec pretium ipsum finibus facilisis. Proin ultricies sem in sapien consectetur dictum.</p>`;

describe('Test trim words', () => {
  it('Trim text to 60 words', () => {
    const trimmedChar = trimWords(text, 60, '...');
    const expectedOutput = `What is Geostatistics? Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis tincidunt quam ut ligula ullamcorper interdum. Nulla malesuada purus tristique justo tristique, id posuere purus tristique. Pellentesque non magna ut libero elementum interdum vel vitae ante. Sed porta auctor urna eget venenatis. Mauris nec convallis metus. Sed at dui elit. Donec rhoncus justo neque, finibus commodo dui posuere...`;

    assert.strictEqual(trimmedChar, expectedOutput);
  });

  it('Keeps a space where block tags and line breaks were', () => {
    assert.strictEqual(trimWords('<p>one</p><p>two</p><p>three</p>', 2, '...'), 'one two...');
    assert.strictEqual(trimWords('one<br>two<br />three', 2, '...'), 'one two...');
  });

  it('Removes inline tags without splitting words', () => {
    assert.strictEqual(trimWords('<b>bo</b>ld word', 1, '.'), 'bold.');
  });

  it('Treats non-breaking and other spaces as word separators', () => {
    assert.strictEqual(trimWords('one\u00a0two three', 1, '.'), 'one.');
    assert.strictEqual(trimWords('\u00a0one two', 1, '.'), 'one.');
  });

  it('Uses 55 words when numWords is missing, zero or negative', () => {
    const words = Array.from({ length: 60 }, (_, i) => `w${i}`).join(' ');
    const expected = Array.from({ length: 55 }, (_, i) => `w${i}`).join(' ') + '&hellip;';

    assert.strictEqual(trimWords(words), expected);
    assert.strictEqual(trimWords(words, 0), expected);
    assert.strictEqual(trimWords(words, -1), expected);
  });

  it('Returns the text unchanged when it is short enough', () => {
    assert.strictEqual(trimWords('one two', 2, '...'), 'one two');
  });

  it('Returns an empty string for empty or missing text', () => {
    assert.strictEqual(trimWords('', 3), '');
    assert.strictEqual(trimWords(undefined, 3), '');
    assert.strictEqual(trimWords(null, 3), '');
  });

  it('Converts numbers to text', () => {
    assert.strictEqual(trimWords(123, 2), '123');
  });
});
