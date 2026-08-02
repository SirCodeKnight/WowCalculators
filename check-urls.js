import fs from 'fs';
import https from 'https';

const sitemapPath = './dist/sitemap-0.xml';

async function checkUrl(url) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      resolve({ url, status: res.statusCode });
    }).on('error', (err) => {
      resolve({ url, status: 'Error: ' + err.message });
    });
  });
}

async function run() {
  if (!fs.existsSync(sitemapPath)) {
    console.log('Sitemap not found locally.');
    return;
  }
  
  const sitemap = fs.readFileSync(sitemapPath, 'utf8');
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
  
  console.log(`Found ${urls.length} URLs in sitemap.`);
  console.log(`Pinging live server to verify all pages return 200 OK...\n`);
  
  let success = 0;
  let errors = [];
  
  // Check 10 at a time to not overwhelm the server
  for (let i = 0; i < urls.length; i+=10) {
    const chunk = urls.slice(i, i+10);
    const results = await Promise.all(chunk.map(url => checkUrl(url)));
    for (const res of results) {
      if (res.status === 200) {
        success++;
      } else {
        errors.push(res);
      }
    }
    process.stdout.write(`Checked ${Math.min(i + 10, urls.length)} / ${urls.length}\r`);
  }
  
  console.log(`\n\n--- FINAL RESULTS ---`);
  console.log(`Total URLs Checked: ${urls.length}`);
  console.log(`Success (200 OK): ${success}`);
  
  if (errors.length > 0) {
    console.log(`\nIssues Found:`);
    errors.forEach(e => console.log(`- ${e.url} : ${e.status}`));
  } else {
    console.log(`\n✅ ALL URLs ARE LIVE AND RETURNING 200 OK!`);
  }
}

run();
