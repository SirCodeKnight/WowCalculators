import fs from 'fs';

const content = fs.readFileSync('C:\\Users\\HP\\.gemini\\antigravity-ide\\brain\\b177c5f6-a28c-466b-8333-c7bb3cbac4e5\\.system_generated\\steps\\214\\content.md', 'utf8');

const paragraphs = content.match(/<p>(.*?)<\/p>/g) || [];

const uniqueText = new Set();
paragraphs.forEach(p => {
  const text = p.replace(/<[^>]+>/g, '').trim();
  if (text.length > 20 && !text.includes('Cookie Notice') && !text.includes('Reddit and its partners')) {
    uniqueText.add(text);
  }
});

console.log(Array.from(uniqueText).join('\n---\n'));
