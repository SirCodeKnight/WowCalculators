import fs from 'fs';

async function run() {
  const urlsToTry = [
    'https://bloxfruitsvalues.com/api/items',
    'https://bloxfruitsvalues.com/api/fruits',
    'https://api.bloxfruitsvalues.com/v1/items'
  ];
  
  for (const url of urlsToTry) {
    try {
      const res = await fetch(url);
      if (res.ok) {
        const text = await res.text();
        console.log(`Found API at ${url}! length:`, text.length);
        console.log(text.substring(0, 500));
        return;
      }
    } catch (e) {
      console.log(`Failed ${url}`);
    }
  }
  
  // Also fetch JS chunk to find API URLs
  const res = await fetch('https://bloxfruitsvalues.com/calculator');
  const html = await res.text();
  const chunks = [...html.matchAll(/src="(\/_next\/static\/chunks\/[^"]+)"/g)].map(m => m[1]);
  for (const chunk of chunks) {
    const jsRes = await fetch('https://bloxfruitsvalues.com' + chunk);
    const jsText = await jsRes.text();
    if (jsText.includes('api/') || jsText.includes('Kitsune')) {
      console.log(`Found data in chunk ${chunk}`);
      if (jsText.includes('Kitsune')) {
        const match = jsText.match(/(\[\{.*?Kitsune.*?\}\])/i);
        if (match) console.log(match[1].substring(0, 500));
      }
    }
  }
}
run();
