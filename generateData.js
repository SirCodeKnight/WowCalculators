import fs from 'fs';

const rawData = [
  {"Name":"West Dragon","Type":"Physical","Value":"5.66B","Demand":"10/10","ImageUrl":"https://i.postimg.cc/7LfBxxs8/West-Dragon.png"},
  {"Name":"West Dragon","Type":"Permanent","Value":"8.05B","Demand":"9/10","ImageUrl":"https://i.postimg.cc/7LfBxxs8/West-Dragon.png"},
  {"Name":"East Dragon","Type":"Physical","Value":"5B","Demand":"10/10","ImageUrl":"https://i.postimg.cc/gkzHzzjS/East-Dragon.png"},
  {"Name":"East Dragon","Type":"Permanent","Value":"8.05B","Demand":"9/10","ImageUrl":"https://i.postimg.cc/gkzHzzjS/East-Dragon.png"},
  {"Name":"Kitsune","Type":"Physical","Value":"660M","Demand":"10/10","ImageUrl":"https://i.postimg.cc/CLxbycr9/Kitsune.png"},
  {"Name":"Kitsune","Type":"Permanent","Value":"6.98B","Demand":"10/10","ImageUrl":"https://i.postimg.cc/CLxbycr9/Kitsune.png"},
  {"Name":"Control","Type":"Physical","Value":"160M","Demand":"9/10","ImageUrl":"https://i.postimg.cc/t48L8bFV/latest-cb-20251223165924.webp"},
  {"Name":"Control","Type":"Permanent","Value":"6.98B","Demand":"10/10","ImageUrl":"https://i.postimg.cc/t48L8bFV/latest-cb-20251223165924.webp"},
  {"Name":"Yeti","Type":"Physical","Value":"120M","Demand":"7/10","ImageUrl":"https://i.postimg.cc/mrJmk0Jc/Yeti.png"},
  {"Name":"Yeti","Type":"Permanent","Value":"5.66B","Demand":"9/10","ImageUrl":"https://i.postimg.cc/mrJmk0Jc/Yeti.png"},
  {"Name":"Gas","Type":"Physical","Value":"60M","Demand":"7/10","ImageUrl":"https://i.postimg.cc/XNCpc4fS/1000-cb-20241223162315.webp"},
  {"Name":"Gas","Type":"Permanent","Value":"5B","Demand":"7/10","ImageUrl":"https://i.postimg.cc/XNCpc4fS/1000-cb-20241223162315.webp"},
  {"Name":"Tiger","Type":"Physical","Value":"130M","Demand":"8/10","ImageUrl":"https://i.postimg.cc/vBDS3KNp/download.png"},
  {"Name":"Tiger","Type":"Permanent","Value":"5.66B","Demand":"9/10","ImageUrl":"https://i.postimg.cc/vBDS3KNp/download.png"},
  {"Name":"Lightning","Type":"Physical","Value":"50M","Demand":"5/10","ImageUrl":"https://i.postimg.cc/MHTHLFZD/Rumble.png"},
  {"Name":"Lightning","Type":"Permanent","Value":"3.52B","Demand":"8/10","ImageUrl":"https://i.postimg.cc/MHTHLFZD/Rumble.png"},
  {"Name":"Venom","Type":"Physical","Value":"20M","Demand":"8/10","ImageUrl":"https://i.postimg.cc/zGdtZLkF/Venom.png"},
  {"Name":"Venom","Type":"Permanent","Value":"4.84B","Demand":"7/10","ImageUrl":"https://i.postimg.cc/zGdtZLkF/Venom.png"},
  {"Name":"Dough","Type":"Physical","Value":"30M","Demand":"9/10","ImageUrl":"https://i.postimg.cc/wxckYyqR/Dough.png"},
  {"Name":"Dough","Type":"Permanent","Value":"4.68B","Demand":"8/10","ImageUrl":"https://i.postimg.cc/wxckYyqR/Dough.png"},
  {"Name":"Pain","Type":"Physical","Value":"10M","Demand":"5/10","ImageUrl":"https://i.postimg.cc/mk21srj7/Pain.png"},
  {"Name":"Pain","Type":"Permanent","Value":"3.84B","Demand":"8/10","ImageUrl":"https://i.postimg.cc/mk21srj7/Pain.png"},
  {"Name":"T-Rex","Type":"Physical","Value":"20M","Demand":"8/10","ImageUrl":"https://i.postimg.cc/zGDtcwTf/T-Rex.png"},
  {"Name":"T-Rex","Type":"Permanent","Value":"4.52B","Demand":"8/10","ImageUrl":"https://i.postimg.cc/zGDtcwTf/T-Rex.png"},
  {"Name":"Gravity","Type":"Physical","Value":"10M","Demand":"5/10","ImageUrl":"https://i.postimg.cc/D02Lw6vJ/Gravity.png"},
  {"Name":"Gravity","Type":"Permanent","Value":"4.36B","Demand":"7/10","ImageUrl":"https://i.postimg.cc/D02Lw6vJ/Gravity.png"},
  {"Name":"Mammoth","Type":"Physical","Value":"10M","Demand":"5/10","ImageUrl":"https://i.postimg.cc/sXJGqWYV/Mammoth.png"},
  {"Name":"Mammoth","Type":"Permanent","Value":"4.52B","Demand":"6/10","ImageUrl":"https://i.postimg.cc/sXJGqWYV/Mammoth.png"},
  {"Name":"Spirit","Type":"Physical","Value":"10M","Demand":"7/10","ImageUrl":"https://i.postimg.cc/wTpbhYvL/Spirit.png"},
  {"Name":"Spirit","Type":"Permanent","Value":"5.16B","Demand":"5/10","ImageUrl":"https://i.postimg.cc/wTpbhYvL/Spirit.png"},
  {"Name":"Shadow","Type":"Physical","Value":"6.5M","Demand":"5/10","ImageUrl":"https://i.postimg.cc/kGpGPvBd/Shadow.png"},
  {"Name":"Shadow","Type":"Permanent","Value":"4.76B","Demand":"5/10","ImageUrl":"https://i.postimg.cc/kGpGPvBd/Shadow.png"},
  {"Name":"Portal","Type":"Physical","Value":"10M","Demand":"10/10","ImageUrl":"https://i.postimg.cc/DzkWz65v/Portal.png"},
  {"Name":"Portal","Type":"Permanent","Value":"3.04B","Demand":"9/10","ImageUrl":"https://i.postimg.cc/DzkWz65v/Portal.png"},
  {"Name":"Buddha","Type":"Physical","Value":"10M","Demand":"10/10","ImageUrl":"https://i.postimg.cc/02nZD6h1/Buddha.png"},
  {"Name":"Buddha","Type":"Permanent","Value":"2B","Demand":"10/10","ImageUrl":"https://i.postimg.cc/02nZD6h1/Buddha.png"},
  {"Name":"Blizzard","Type":"Physical","Value":"5M","Demand":"5/10","ImageUrl":"https://i.postimg.cc/fTDBV72v/Blizzard.png"},
  {"Name":"Blizzard","Type":"Permanent","Value":"3.92B","Demand":"6/10","ImageUrl":"https://i.postimg.cc/fTDBV72v/Blizzard.png"},
  {"Name":"Creation","Type":"Physical","Value":"2.5M","Demand":"2/10","ImageUrl":"https://i.postimg.cc/HLctq6nT/Creation.png"},
  {"Name":"Creation","Type":"Permanent","Value":"2.24B","Demand":"3/10","ImageUrl":"https://i.postimg.cc/HLctq6nT/Creation.png"},
  {"Name":"Phoenix","Type":"Physical","Value":"2.75M","Demand":"3/10","ImageUrl":"https://i.postimg.cc/DwbJFHrp/Phoenix.png"},
  {"Name":"Phoenix","Type":"Permanent","Value":"3.04B","Demand":"3/10","ImageUrl":"https://i.postimg.cc/DwbJFHrp/Phoenix.png"},
  {"Name":"Sound","Type":"Physical","Value":"2.5M","Demand":"4/10","ImageUrl":"https://i.postimg.cc/MKgHs5C7/Sound.png"},
  {"Name":"Sound","Type":"Permanent","Value":"2.72B","Demand":"3/10","ImageUrl":"https://i.postimg.cc/MKgHs5C7/Sound.png"},
  {"Name":"Spider","Type":"Physical","Value":"1.5M","Demand":"2/10","ImageUrl":"https://i.postimg.cc/MpRTgRwh/Spider.png"},
  {"Name":"Spider","Type":"Permanent","Value":"2.4B","Demand":"3/10","ImageUrl":"https://i.postimg.cc/MpRTgRwh/Spider.png"},
  {"Name":"Love","Type":"Physical","Value":"1.5M","Demand":"3/10","ImageUrl":"https://i.postimg.cc/0NDwGFrK/Love.png"},
  {"Name":"Love","Type":"Permanent","Value":"2.08B","Demand":"3/10","ImageUrl":"https://i.postimg.cc/0NDwGFrK/Love.png"},
  {"Name":"Magma","Type":"Physical","Value":"1.15M","Demand":"5/10","ImageUrl":"https://i.postimg.cc/W3VJ58JW/Magma.png"},
  {"Name":"Magma","Type":"Permanent","Value":"1.28B","Demand":"7/10","ImageUrl":"https://i.postimg.cc/W3VJ58JW/Magma.png"},
  {"Name":"Quake","Type":"Physical","Value":"1M","Demand":"2/10","ImageUrl":"https://i.postimg.cc/cJRvt35Q/Quake.png"},
  {"Name":"Quake","Type":"Permanent","Value":"1.52B","Demand":"3/10","ImageUrl":"https://i.postimg.cc/cJRvt35Q/Quake.png"},
  {"Name":"Diamond","Type":"Physical","Value":"1M","Demand":"2/10","ImageUrl":"https://i.postimg.cc/3N7CD7Bw/Diamond.png"},
  {"Name":"Diamond","Type":"Permanent","Value":"840M","Demand":"3/10","ImageUrl":"https://i.postimg.cc/3N7CD7Bw/Diamond.png"},
  {"Name":"Light","Type":"Physical","Value":"800K","Demand":"2/10","ImageUrl":"https://i.postimg.cc/K8dTMxcy/Light.png"},
  {"Name":"Light","Type":"Permanent","Value":"960M","Demand":"7/10","ImageUrl":"https://i.postimg.cc/K8dTMxcy/Light.png"},
  {"Name":"Ghost","Type":"Physical","Value":"800K","Demand":"1/10","ImageUrl":"https://i.postimg.cc/k4PWk9Ly/Ghost.png"},
  {"Name":"Ghost","Type":"Permanent","Value":"1.16B","Demand":"2/10","ImageUrl":"https://i.postimg.cc/k4PWk9Ly/Ghost.png"},
  {"Name":"Eagle","Type":"Physical","Value":"800K","Demand":"2/10","ImageUrl":"https://i.postimg.cc/sxcPY864/Eagle.png"},
  {"Name":"Eagle","Type":"Permanent","Value":"820M","Demand":"3/10","ImageUrl":"https://i.postimg.cc/sxcPY864/Eagle.png"},
  {"Name":"Rubber","Type":"Physical","Value":"700K","Demand":"1/10","ImageUrl":"https://i.postimg.cc/qRQgjTrq/Rubber.png"},
  {"Name":"Rubber","Type":"Permanent","Value":"104M","Demand":"3/10","ImageUrl":"https://i.postimg.cc/qRQgjTrq/Rubber.png"},
  {"Name":"Ice","Type":"Physical","Value":"550K","Demand":"2/10","ImageUrl":"https://i.postimg.cc/zDjTPs7n/Ice.png"},
  {"Name":"Ice","Type":"Permanent","Value":"640M","Demand":"6/10","ImageUrl":"https://i.postimg.cc/zDjTPs7n/Ice.png"},
  {"Name":"Sand","Type":"Physical","Value":"420K","Demand":"1/10","ImageUrl":"https://i.postimg.cc/QxFVkwyN/Sand.png"},
  {"Name":"Sand","Type":"Permanent","Value":"720M","Demand":"2/10","ImageUrl":"https://i.postimg.cc/QxFVkwyN/Sand.png"},
  {"Name":"Dark","Type":"Physical","Value":"400K","Demand":"1/10","ImageUrl":"https://i.postimg.cc/0NTCP7KD/Dark.png"},
  {"Name":"Dark","Type":"Permanent","Value":"800M","Demand":"3/10","ImageUrl":"https://i.postimg.cc/0NTCP7KD/Dark.png"},
  {"Name":"Flame","Type":"Physical","Value":"250K","Demand":"1/10","ImageUrl":"https://i.postimg.cc/y8WhRLF0/Flame.png"},
  {"Name":"Flame","Type":"Permanent","Value":"450M","Demand":"2/10","ImageUrl":"https://i.postimg.cc/y8WhRLF0/Flame.png"},
  {"Name":"Spike","Type":"Physical","Value":"180K","Demand":"1/10","ImageUrl":"https://i.postimg.cc/fbNLsLTk/Spike.png"},
  {"Name":"Spike","Type":"Permanent","Value":"140M","Demand":"1/10","ImageUrl":"https://i.postimg.cc/fbNLsLTk/Spike.png"},
  {"Name":"Smoke","Type":"Physical","Value":"100K","Demand":"1/10","ImageUrl":"https://i.postimg.cc/nVRCmpTw/Smoke.png"},
  {"Name":"Smoke","Type":"Permanent","Value":"120M","Demand":"2/10","ImageUrl":"https://i.postimg.cc/nVRCmpTw/Smoke.png"},
  {"Name":"Bomb","Type":"Physical","Value":"80K","Demand":"1/10","ImageUrl":"https://i.postimg.cc/y8NjP1zg/Bomb.png"},
  {"Name":"Bomb","Type":"Permanent","Value":"90M","Demand":"1/10","ImageUrl":"https://i.postimg.cc/y8NjP1zg/Bomb.png"},
  {"Name":"Spring","Type":"Physical","Value":"60K","Demand":"1/10","ImageUrl":"https://i.postimg.cc/15r7B7nT/Spring.png"},
  {"Name":"Spring","Type":"Permanent","Value":"60M","Demand":"1/10","ImageUrl":"https://i.postimg.cc/15r7B7nT/Spring.png"},
  {"Name":"Blade","Type":"Physical","Value":"50K","Demand":"1/10","ImageUrl":"https://i.postimg.cc/bYQmYVTJ/Blade.png"},
  {"Name":"Blade","Type":"Permanent","Value":"20M","Demand":"2/10","ImageUrl":"https://i.postimg.cc/bYQmYVTJ/Blade.png"},
  {"Name":"Spin","Type":"Physical","Value":"7.5K","Demand":"1/10","ImageUrl":"https://i.postimg.cc/jj4jSbLc/Spin.png"},
  {"Name":"Spin","Type":"Permanent","Value":"15M","Demand":"1/10","ImageUrl":"https://i.postimg.cc/jj4jSbLc/Spin.png"},
  {"Name":"Rocket","Type":"Physical","Value":"5K","Demand":"1/10","ImageUrl":"https://i.postimg.cc/cHdrRJVP/Rocket.png"},
  {"Name":"Rocket","Type":"Permanent","Value":"10M","Demand":"2/10","ImageUrl":"https://i.postimg.cc/cHdrRJVP/Rocket.png"},
  {"Name":"Permanent Dragon Token","Type":"Limited","Value":"N/A","Demand":"6/10","ImageUrl":"https://i.postimg.cc/59nFmw9g/Permanent-Dragon-Token.png"},
  {"Name":"Fiend Yeti","Type":"Limited","Value":"920M","Demand":"7/10","ImageUrl":"https://i.postimg.cc/fbBmGbCv/latest-cb-20260214132352.webp"},
  {"Name":"Galaxy Empyrean Kitsune","Type":"Limited","Value":"13.31B","Demand":"10/10","ImageUrl":"https://i.postimg.cc/k5JRY7vf/latest-cb-20251226164613.webp"},
  {"Name":"Ember West Dragon","Type":"Limited","Value":"7.93B","Demand":"10/10","ImageUrl":"https://i.postimg.cc/Qtn7Wv59/latest-cb-20251226164628.webp"},
  {"Name":"Crimson Kitsune","Type":"Limited","Value":"9.68B","Demand":"10/10","ImageUrl":"https://i.postimg.cc/dtg9fZh5/latest-cb-20251225145618.webp"},
  {"Name":"Meme-Meme","Type":"Limited","Value":"5.25B","Demand":"7/10","ImageUrl":"https://i.postimg.cc/KYLd2W5J/latest-cb-20260402183037.webp"},
  {"Name":"Divine Portal","Type":"Limited","Value":"1.76B","Demand":"9/10","ImageUrl":"https://i.postimg.cc/htF9sFwc/latest-cb-20251225222313.webp"},
  {"Name":"Purple Lightning","Type":"Limited","Value":"5.85B","Demand":"10/10","ImageUrl":"https://i.postimg.cc/d0FsYGYD/Purple-Lightning.png"},
  {"Name":"Parrot","Type":"Limited","Value":"N/A","Demand":"1/10","ImageUrl":"https://i.postimg.cc/dt3ZNLLY/Parrot.png"},
  {"Name":"Red Lightning","Type":"Limited","Value":"3.18B","Demand":"10/10","ImageUrl":"https://i.postimg.cc/s2DmjTkH/Red-Lightning.png"},
  {"Name":"Yellow Lightning","Type":"Limited","Value":"1.89B","Demand":"9/10","ImageUrl":"https://i.postimg.cc/cLwx2XPV/Yellow-Lightning.png"},
  {"Name":"Green Lightning","Type":"Limited","Value":"410M","Demand":"7/10","ImageUrl":"https://i.postimg.cc/MKcKbW5Z/Green-Lightning.png"},
  {"Name":"Werewolf","Type":"Limited","Value":"1.01B","Demand":"8/10","ImageUrl":"https://i.postimg.cc/mr2jLmv5/Werewolf.png"},
  {"Name":"Rose Quartz Diamond","Type":"Limited","Value":"350M","Demand":"8/10","ImageUrl":"https://i.postimg.cc/02PQqRHR/Rose-Quartz.webp"},
  {"Name":"Emerald Diamond","Type":"Limited","Value":"220M","Demand":"5/10","ImageUrl":"https://i.postimg.cc/8zCzjdSZ/Emerald.webp"},
  {"Name":"Topaz Diamond","Type":"Limited","Value":"220M","Demand":"5/10","ImageUrl":"https://i.postimg.cc/VLgNfG3S/Topaz.webp"},
  {"Name":"Ruby Diamond","Type":"Limited","Value":"160M","Demand":"5/10","ImageUrl":"https://i.postimg.cc/9XGMSFbY/Ruby.webp"},
  {"Name":"Dragon Token","Type":"Limited","Value":"0","Demand":"4/10","ImageUrl":"https://i.postimg.cc/hPYzkcd7/Dragon-Token.png"},
  {"Name":"Eclipse","Type":"Limited","Value":"0","Demand":"10/10","ImageUrl":"https://i.postimg.cc/65MLTkG9/Eclipse.png"},
  {"Name":"Super Spirit Pain","Type":"Limited","Value":"3.68B","Demand":"10/10","ImageUrl":"https://i.postimg.cc/Xv7LjsRD/Super-Spirit-Pain.png"},
  {"Name":"Torment Pain","Type":"Limited","Value":"170M","Demand":"6/10","ImageUrl":"https://i.postimg.cc/T1qGN3Q0/Torment.png"},
  {"Name":"Sadness Pain","Type":"Limited","Value":"920M","Demand":"7/10","ImageUrl":"https://i.postimg.cc/C5VS4qCd/Sadness.png"},
  {"Name":"Frustration Pain","Type":"Limited","Value":"980M","Demand":"8/10","ImageUrl":"https://i.postimg.cc/26WCvwZP/Frustration.png"},
  {"Name":"Celestial Pain","Type":"Limited","Value":"1.1B","Demand":"8/10","ImageUrl":"https://i.postimg.cc/RC7ZvC2r/Celestial-Pain.png"},
  {"Name":"Eagle Requiem","Type":"Limited","Value":"160M","Demand":"4/10","ImageUrl":"https://i.postimg.cc/7P3ZqPjr/Eagle-Requiem.png"},
  {"Name":"Eagle Glacier","Type":"Limited","Value":"20M","Demand":"2/10","ImageUrl":"https://i.postimg.cc/qBsvpBWV/Eagle-Glacier.png"},
  {"Name":"Eagle Matrix","Type":"Limited","Value":"250M","Demand":"5/10","ImageUrl":"https://i.postimg.cc/446xX4qD/Eagle-Matrix.png"},
  {"Name":"Celebration Bomb","Type":"Limited","Value":"10M","Demand":"2/10","ImageUrl":"https://i.postimg.cc/Jh4xrpf6/Celebration-Bomb.png"},
  {"Name":"Azura Bomb","Type":"Limited","Value":"600M","Demand":"6/10","ImageUrl":"https://i.postimg.cc/PfW5df9K/Azura-Bomb.png"},
  {"Name":"Thermite Bomb","Type":"Limited","Value":"600M","Demand":"6/10","ImageUrl":"https://i.postimg.cc/T2V3T2Bf/Thermite-Bomb.png"},
  {"Name":"Nuclear Bomb","Type":"Limited","Value":"600M","Demand":"6/10","ImageUrl":"https://i.postimg.cc/QNQdjNvs/Nuclear-Bomb.png"},
  {"Name":"Orange Portal","Type":"Limited","Value":"0","Demand":"0/10","ImageUrl":"https://i.postimg.cc/RhvjdZB9/placeholder.png"},
  {"Name":"Fruit Notifier","Type":"Gamepass","Value":"5.17B","Demand":"9/10","ImageUrl":"https://i.postimg.cc/Zqdr70sR/Fruit-Notifer.png"},
  {"Name":"Dark Blade","Type":"Gamepass","Value":"1.04B","Demand":"9/10","ImageUrl":"https://i.postimg.cc/fLYfLkYF/Dark-Blade.png"},
  {"Name":"Mythical Scrolls","Type":"Gamepass","Value":"1.52B","Demand":"4/10","ImageUrl":"https://i.postimg.cc/d3HktKNp/Mythical-Scrolls.png"},
  {"Name":"Legendary Scrolls","Type":"Gamepass","Value":"680M","Demand":"3/10","ImageUrl":"https://i.postimg.cc/YqDYtQJ0/Legendary-Scrolls.png"},
  { "Name": "+1 Fruit Storage", "Type": "Gamepass", "Value": "450M", "Demand": "10/10", "ImageUrl": "https://i.postimg.cc/hj7pmcdF/1-Fruit-Storage.png" },
  { "Name": "2x Mastery", "Type": "Gamepass", "Value": "450M", "Demand": "10/10", "ImageUrl": "https://i.postimg.cc/0jdntrQm/2x-Mastery.png" },
  { "Name": "2x Money", "Type": "Gamepass", "Value": "450M", "Demand": "10/10", "ImageUrl": "https://i.postimg.cc/rsLgC58M/2x-Money.png" },
  { "Name": "2x Boss Drops", "Type": "Gamepass", "Value": "300M", "Demand": "8/10", "ImageUrl": "https://i.postimg.cc/HxMBy616/2x-Boss-Drops.png" },
  { "Name": "Fast Boats", "Type": "Gamepass", "Value": "300M", "Demand": "9/10", "ImageUrl": "https://i.postimg.cc/NjV6kR4S/Fast-Boats.png" }
];

function parseValue(valStr) {
  if (valStr === 'N/A' || valStr === '0') return 0;
  let multiplier = 1;
  if (valStr.endsWith('B')) multiplier = 1000000000;
  if (valStr.endsWith('M')) multiplier = 1000000;
  if (valStr.endsWith('K')) multiplier = 1000;
  
  const num = parseFloat(valStr.replace(/[BMK]/g, ''));
  return Math.round(num * multiplier);
}

const items = rawData.map(d => {
  const id = d.Name.toLowerCase().replace(/ /g, '-').replace(/\+1-/g, '') + (d.Type === 'Permanent' ? '-perm' : '');
  const demandNum = parseInt(d.Demand.split('/')[0]) || 0;
  const valNum = parseValue(d.Value);
  
  return {
    id,
    name: d.Name,
    type: d.Type,
    value: valNum,
    demand: demandNum,
    imageUrl: d.ImageUrl
  };
});

const tsCode = `export interface BloxFruitItem {
  id: string;
  name: string;
  type: 'Physical' | 'Permanent' | 'Gamepass' | 'Limited';
  value: number; // Stored as actual number (e.g., 5000000 for 5M)
  demand: number; // 0 to 10
  imageUrl: string;
}

export const BLOX_FRUITS_ITEMS: BloxFruitItem[] = ${JSON.stringify(items, null, 2).replace(/"([^"]+)":/g, '$1:')};

export const formatValue = (value: number): string => {
  if (value === 0) return '0';
  if (value >= 1e9) return (value / 1e9).toFixed(2).replace(/\\.00$/, '').replace(/\\.(\\d)0$/, '.$1') + 'B';
  if (value >= 1e6) return (value / 1e6).toFixed(2).replace(/\\.00$/, '').replace(/\\.(\\d)0$/, '.$1') + 'M';
  if (value >= 1e3) return (value / 1e3).toFixed(2).replace(/\\.00$/, '').replace(/\\.(\\d)0$/, '.$1') + 'K';
  return value.toString();
};

export const calculateTradeStatus = (yourValue: number, theirValue: number) => {
  if (yourValue === 0 && theirValue === 0) return { status: 'Empty', diff: 0, percentage: 0 };
  
  const diff = theirValue - yourValue;
  // Let's use a 10% threshold for "Fair"
  const threshold = Math.max(yourValue, theirValue) * 0.1;

  if (Math.abs(diff) <= threshold) {
    return { status: 'Fair', diff, percentage: 0 };
  } else if (diff > threshold) {
    return { status: 'Win', diff, percentage: (diff / yourValue) * 100 };
  } else {
    return { status: 'Lose', diff, percentage: (Math.abs(diff) / yourValue) * 100 };
  }
};
`;

fs.writeFileSync('src/data/bloxFruits.ts', tsCode, 'utf8');
console.log('Successfully generated bloxFruits.ts!');
