export interface BloxFruitItem {
  id: string;
  name: string;
  type: 'Physical' | 'Permanent' | 'Gamepass' | 'Limited';
  value: number; 
  demand: number; 
  imageUrl: string;
}

export const BLOX_FRUITS_ITEMS: BloxFruitItem[] = [
  { id: "west-dragon", name: "West Dragon", type: "Physical", value: 5660000000, demand: 10, imageUrl: "https://i.postimg.cc/7LfBxxs8/West-Dragon.png" },
  { id: "west-dragon-perm", name: "West Dragon", type: "Permanent", value: 8050000000, demand: 9, imageUrl: "https://i.postimg.cc/7LfBxxs8/West-Dragon.png" },
  { id: "east-dragon", name: "East Dragon", type: "Physical", value: 5000000000, demand: 10, imageUrl: "https://i.postimg.cc/gkzHzzjS/East-Dragon.png" },
  { id: "east-dragon-perm", name: "East Dragon", type: "Permanent", value: 8050000000, demand: 9, imageUrl: "https://i.postimg.cc/gkzHzzjS/East-Dragon.png" },
  { id: "kitsune", name: "Kitsune", type: "Physical", value: 660000000, demand: 10, imageUrl: "https://i.postimg.cc/CLxbycr9/Kitsune.png" },
  { id: "kitsune-perm", name: "Kitsune", type: "Permanent", value: 6980000000, demand: 10, imageUrl: "https://i.postimg.cc/CLxbycr9/Kitsune.png" },
  { id: "control", name: "Control", type: "Physical", value: 160000000, demand: 9, imageUrl: "https://i.postimg.cc/t48L8bFV/latest-cb-20251223165924.webp" },
  { id: "control-perm", name: "Control", type: "Permanent", value: 6980000000, demand: 10, imageUrl: "https://i.postimg.cc/t48L8bFV/latest-cb-20251223165924.webp" },
  { id: "yeti", name: "Yeti", type: "Physical", value: 120000000, demand: 7, imageUrl: "https://i.postimg.cc/mrJmk0Jc/Yeti.png" },
  { id: "yeti-perm", name: "Yeti", type: "Permanent", value: 5660000000, demand: 9, imageUrl: "https://i.postimg.cc/mrJmk0Jc/Yeti.png" },
  { id: "gas", name: "Gas", type: "Physical", value: 60000000, demand: 7, imageUrl: "https://i.postimg.cc/XNCpc4fS/1000-cb-20241223162315.webp" },
  { id: "gas-perm", name: "Gas", type: "Permanent", value: 5000000000, demand: 7, imageUrl: "https://i.postimg.cc/XNCpc4fS/1000-cb-20241223162315.webp" },
  { id: "tiger", name: "Tiger", type: "Physical", value: 130000000, demand: 8, imageUrl: "https://i.postimg.cc/vBDS3KNp/download.png" },
  { id: "tiger-perm", name: "Tiger", type: "Permanent", value: 5660000000, demand: 9, imageUrl: "https://i.postimg.cc/vBDS3KNp/download.png" },
  { id: "lightning", name: "Lightning", type: "Physical", value: 50000000, demand: 5, imageUrl: "https://i.postimg.cc/MHTHLFZD/Rumble.png" },
  { id: "lightning-perm", name: "Lightning", type: "Permanent", value: 3520000000, demand: 8, imageUrl: "https://i.postimg.cc/MHTHLFZD/Rumble.png" },
  { id: "venom", name: "Venom", type: "Physical", value: 20000000, demand: 8, imageUrl: "https://i.postimg.cc/zGdtZLkF/Venom.png" },
  { id: "venom-perm", name: "Venom", type: "Permanent", value: 4840000000, demand: 7, imageUrl: "https://i.postimg.cc/zGdtZLkF/Venom.png" },
  { id: "dough", name: "Dough", type: "Physical", value: 30000000, demand: 9, imageUrl: "https://i.postimg.cc/wxckYyqR/Dough.png" },
  { id: "dough-perm", name: "Dough", type: "Permanent", value: 4680000000, demand: 8, imageUrl: "https://i.postimg.cc/wxckYyqR/Dough.png" },
  { id: "pain", name: "Pain", type: "Physical", value: 10000000, demand: 5, imageUrl: "https://i.postimg.cc/mk21srj7/Pain.png" },
  { id: "pain-perm", name: "Pain", type: "Permanent", value: 3840000000, demand: 8, imageUrl: "https://i.postimg.cc/mk21srj7/Pain.png" },
  { id: "t-rex", name: "T-Rex", type: "Physical", value: 20000000, demand: 8, imageUrl: "https://i.postimg.cc/zGDtcwTf/T-Rex.png" },
  { id: "t-rex-perm", name: "T-Rex", type: "Permanent", value: 4520000000, demand: 8, imageUrl: "https://i.postimg.cc/zGDtcwTf/T-Rex.png" },
  { id: "gravity", name: "Gravity", type: "Physical", value: 10000000, demand: 5, imageUrl: "https://i.postimg.cc/D02Lw6vJ/Gravity.png" },
  { id: "gravity-perm", name: "Gravity", type: "Permanent", value: 4360000000, demand: 7, imageUrl: "https://i.postimg.cc/D02Lw6vJ/Gravity.png" },
  { id: "mammoth", name: "Mammoth", type: "Physical", value: 10000000, demand: 5, imageUrl: "https://i.postimg.cc/sXJGqWYV/Mammoth.png" },
  { id: "mammoth-perm", name: "Mammoth", type: "Permanent", value: 4520000000, demand: 6, imageUrl: "https://i.postimg.cc/sXJGqWYV/Mammoth.png" },
  { id: "spirit", name: "Spirit", type: "Physical", value: 10000000, demand: 7, imageUrl: "https://i.postimg.cc/wTpbhYvL/Spirit.png" },
  { id: "spirit-perm", name: "Spirit", type: "Permanent", value: 5160000000, demand: 5, imageUrl: "https://i.postimg.cc/wTpbhYvL/Spirit.png" },
  { id: "shadow", name: "Shadow", type: "Physical", value: 6500000, demand: 5, imageUrl: "https://i.postimg.cc/kGpGPvBd/Shadow.png" },
  { id: "shadow-perm", name: "Shadow", type: "Permanent", value: 4760000000, demand: 5, imageUrl: "https://i.postimg.cc/kGpGPvBd/Shadow.png" },
  { id: "portal", name: "Portal", type: "Physical", value: 10000000, demand: 10, imageUrl: "https://i.postimg.cc/DzkWz65v/Portal.png" },
  { id: "portal-perm", name: "Portal", type: "Permanent", value: 3040000000, demand: 9, imageUrl: "https://i.postimg.cc/DzkWz65v/Portal.png" },
  { id: "buddha", name: "Buddha", type: "Physical", value: 10000000, demand: 10, imageUrl: "https://i.postimg.cc/02nZD6h1/Buddha.png" },
  { id: "buddha-perm", name: "Buddha", type: "Permanent", value: 2000000000, demand: 10, imageUrl: "https://i.postimg.cc/02nZD6h1/Buddha.png" },
  { id: "blizzard", name: "Blizzard", type: "Physical", value: 5000000, demand: 5, imageUrl: "https://i.postimg.cc/fTDBV72v/Blizzard.png" },
  { id: "blizzard-perm", name: "Blizzard", type: "Permanent", value: 3920000000, demand: 6, imageUrl: "https://i.postimg.cc/fTDBV72v/Blizzard.png" },
  { id: "creation", name: "Creation", type: "Physical", value: 2500000, demand: 2, imageUrl: "https://i.postimg.cc/HLctq6nT/Creation.png" },
  { id: "creation-perm", name: "Creation", type: "Permanent", value: 2240000000, demand: 3, imageUrl: "https://i.postimg.cc/HLctq6nT/Creation.png" },
  { id: "phoenix", name: "Phoenix", type: "Physical", value: 2750000, demand: 3, imageUrl: "https://i.postimg.cc/DwbJFHrp/Phoenix.png" },
  { id: "phoenix-perm", name: "Phoenix", type: "Permanent", value: 3040000000, demand: 3, imageUrl: "https://i.postimg.cc/DwbJFHrp/Phoenix.png" },
  { id: "sound", name: "Sound", type: "Physical", value: 2500000, demand: 4, imageUrl: "https://i.postimg.cc/MKgHs5C7/Sound.png" },
  { id: "sound-perm", name: "Sound", type: "Permanent", value: 2720000000, demand: 3, imageUrl: "https://i.postimg.cc/MKgHs5C7/Sound.png" },
  { id: "spider", name: "Spider", type: "Physical", value: 1500000, demand: 2, imageUrl: "https://i.postimg.cc/MpRTgRwh/Spider.png" },
  { id: "spider-perm", name: "Spider", type: "Permanent", value: 2400000000, demand: 3, imageUrl: "https://i.postimg.cc/MpRTgRwh/Spider.png" },
  { id: "love", name: "Love", type: "Physical", value: 1500000, demand: 3, imageUrl: "https://i.postimg.cc/0NDwGFrK/Love.png" },
  { id: "love-perm", name: "Love", type: "Permanent", value: 2080000000, demand: 3, imageUrl: "https://i.postimg.cc/0NDwGFrK/Love.png" },
  { id: "magma", name: "Magma", type: "Physical", value: 1150000, demand: 5, imageUrl: "https://i.postimg.cc/W3VJ58JW/Magma.png" },
  { id: "magma-perm", name: "Magma", type: "Permanent", value: 1280000000, demand: 7, imageUrl: "https://i.postimg.cc/W3VJ58JW/Magma.png" },
  { id: "quake", name: "Quake", type: "Physical", value: 1000000, demand: 2, imageUrl: "https://i.postimg.cc/cJRvt35Q/Quake.png" },
  { id: "quake-perm", name: "Quake", type: "Permanent", value: 1520000000, demand: 3, imageUrl: "https://i.postimg.cc/cJRvt35Q/Quake.png" },
  { id: "diamond", name: "Diamond", type: "Physical", value: 1000000, demand: 2, imageUrl: "https://i.postimg.cc/3N7CD7Bw/Diamond.png" },
  { id: "diamond-perm", name: "Diamond", type: "Permanent", value: 840000000, demand: 3, imageUrl: "https://i.postimg.cc/3N7CD7Bw/Diamond.png" },
  { id: "light", name: "Light", type: "Physical", value: 800000, demand: 2, imageUrl: "https://i.postimg.cc/K8dTMxcy/Light.png" },
  { id: "light-perm", name: "Light", type: "Permanent", value: 960000000, demand: 7, imageUrl: "https://i.postimg.cc/K8dTMxcy/Light.png" },
  { id: "ghost", name: "Ghost", type: "Physical", value: 800000, demand: 1, imageUrl: "https://i.postimg.cc/k4PWk9Ly/Ghost.png" },
  { id: "ghost-perm", name: "Ghost", type: "Permanent", value: 1160000000, demand: 2, imageUrl: "https://i.postimg.cc/k4PWk9Ly/Ghost.png" },
  { id: "eagle", name: "Eagle", type: "Physical", value: 800000, demand: 2, imageUrl: "https://i.postimg.cc/sxcPY864/Eagle.png" },
  { id: "eagle-perm", name: "Eagle", type: "Permanent", value: 820000000, demand: 3, imageUrl: "https://i.postimg.cc/sxcPY864/Eagle.png" },
  { id: "rubber", name: "Rubber", type: "Physical", value: 700000, demand: 1, imageUrl: "https://i.postimg.cc/qRQgjTrq/Rubber.png" },
  { id: "rubber-perm", name: "Rubber", type: "Permanent", value: 104000000, demand: 3, imageUrl: "https://i.postimg.cc/qRQgjTrq/Rubber.png" },
  { id: "ice", name: "Ice", type: "Physical", value: 550000, demand: 2, imageUrl: "https://i.postimg.cc/zDjTPs7n/Ice.png" },
  { id: "ice-perm", name: "Ice", type: "Permanent", value: 640000000, demand: 6, imageUrl: "https://i.postimg.cc/zDjTPs7n/Ice.png" },
  { id: "sand", name: "Sand", type: "Physical", value: 420000, demand: 1, imageUrl: "https://i.postimg.cc/QxFVkwyN/Sand.png" },
  { id: "sand-perm", name: "Sand", type: "Permanent", value: 720000000, demand: 2, imageUrl: "https://i.postimg.cc/QxFVkwyN/Sand.png" },
  { id: "dark", name: "Dark", type: "Physical", value: 400000, demand: 1, imageUrl: "https://i.postimg.cc/0NTCP7KD/Dark.png" },
  { id: "dark-perm", name: "Dark", type: "Permanent", value: 800000000, demand: 3, imageUrl: "https://i.postimg.cc/0NTCP7KD/Dark.png" },
  { id: "flame", name: "Flame", type: "Physical", value: 250000, demand: 1, imageUrl: "https://i.postimg.cc/y8WhRLF0/Flame.png" },
  { id: "flame-perm", name: "Flame", type: "Permanent", value: 450000000, demand: 2, imageUrl: "https://i.postimg.cc/y8WhRLF0/Flame.png" },
  { id: "spike", name: "Spike", type: "Physical", value: 180000, demand: 1, imageUrl: "https://i.postimg.cc/fbNLsLTk/Spike.png" },
  { id: "spike-perm", name: "Spike", type: "Permanent", value: 140000000, demand: 1, imageUrl: "https://i.postimg.cc/fbNLsLTk/Spike.png" },
  { id: "smoke", name: "Smoke", type: "Physical", value: 100000, demand: 1, imageUrl: "https://i.postimg.cc/nVRCmpTw/Smoke.png" },
  { id: "smoke-perm", name: "Smoke", type: "Permanent", value: 120000000, demand: 2, imageUrl: "https://i.postimg.cc/nVRCmpTw/Smoke.png" },
  { id: "bomb", name: "Bomb", type: "Physical", value: 80000, demand: 1, imageUrl: "https://i.postimg.cc/y8NjP1zg/Bomb.png" },
  { id: "bomb-perm", name: "Bomb", type: "Permanent", value: 90000000, demand: 1, imageUrl: "https://i.postimg.cc/y8NjP1zg/Bomb.png" },
  { id: "spring", name: "Spring", type: "Physical", value: 60000, demand: 1, imageUrl: "https://i.postimg.cc/15r7B7nT/Spring.png" },
  { id: "spring-perm", name: "Spring", type: "Permanent", value: 60000000, demand: 1, imageUrl: "https://i.postimg.cc/15r7B7nT/Spring.png" },
  { id: "blade", name: "Blade", type: "Physical", value: 50000, demand: 1, imageUrl: "https://i.postimg.cc/bYQmYVTJ/Blade.png" },
  { id: "blade-perm", name: "Blade", type: "Permanent", value: 20000000, demand: 2, imageUrl: "https://i.postimg.cc/bYQmYVTJ/Blade.png" },
  { id: "spin", name: "Spin", type: "Physical", value: 7500, demand: 1, imageUrl: "https://i.postimg.cc/jj4jSbLc/Spin.png" },
  { id: "spin-perm", name: "Spin", type: "Permanent", value: 15000000, demand: 1, imageUrl: "https://i.postimg.cc/jj4jSbLc/Spin.png" },
  { id: "rocket", name: "Rocket", type: "Physical", value: 5000, demand: 1, imageUrl: "https://i.postimg.cc/cHdrRJVP/Rocket.png" },
  { id: "rocket-perm", name: "Rocket", type: "Permanent", value: 10000000, demand: 2, imageUrl: "https://i.postimg.cc/cHdrRJVP/Rocket.png" },
  { id: "permanent-dragon-token", name: "Permanent Dragon Token", type: "Limited", value: 0, demand: 6, imageUrl: "https://i.postimg.cc/59nFmw9g/Permanent-Dragon-Token.png" },
  { id: "fiend-yeti", name: "Fiend Yeti", type: "Limited", value: 920000000, demand: 7, imageUrl: "https://i.postimg.cc/fbBmGbCv/latest-cb-20260214132352.webp" },
  { id: "galaxy-empyrean-kitsune", name: "Galaxy Empyrean Kitsune", type: "Limited", value: 13310000000, demand: 10, imageUrl: "https://i.postimg.cc/k5JRY7vf/latest-cb-20251226164613.webp" },
  { id: "ember-west-dragon", name: "Ember West Dragon", type: "Limited", value: 7930000000, demand: 10, imageUrl: "https://i.postimg.cc/Qtn7Wv59/latest-cb-20251226164628.webp" },
  { id: "crimson-kitsune", name: "Crimson Kitsune", type: "Limited", value: 9680000000, demand: 10, imageUrl: "https://i.postimg.cc/dtg9fZh5/latest-cb-20251225145618.webp" },
  { id: "meme-meme", name: "Meme-Meme", type: "Limited", value: 5250000000, demand: 7, imageUrl: "https://i.postimg.cc/KYLd2W5J/latest-cb-20260402183037.webp" },
  { id: "divine-portal", name: "Divine Portal", type: "Limited", value: 1760000000, demand: 9, imageUrl: "https://i.postimg.cc/htF9sFwc/latest-cb-20251225222313.webp" },
  { id: "purple-lightning", name: "Purple Lightning", type: "Limited", value: 5850000000, demand: 10, imageUrl: "https://i.postimg.cc/d0FsYGYD/Purple-Lightning.png" },
  { id: "parrot", name: "Parrot", type: "Limited", value: 0, demand: 1, imageUrl: "https://i.postimg.cc/dt3ZNLLY/Parrot.png" },
  { id: "red-lightning", name: "Red Lightning", type: "Limited", value: 3180000000, demand: 10, imageUrl: "https://i.postimg.cc/s2DmjTkH/Red-Lightning.png" },
  { id: "yellow-lightning", name: "Yellow Lightning", type: "Limited", value: 1890000000, demand: 9, imageUrl: "https://i.postimg.cc/cLwx2XPV/Yellow-Lightning.png" },
  { id: "green-lightning", name: "Green Lightning", type: "Limited", value: 410000000, demand: 7, imageUrl: "https://i.postimg.cc/MKcKbW5Z/Green-Lightning.png" },
  { id: "werewolf", name: "Werewolf", type: "Limited", value: 1010000000, demand: 8, imageUrl: "https://i.postimg.cc/mr2jLmv5/Werewolf.png" },
  { id: "rose-quartz-diamond", name: "Rose Quartz Diamond", type: "Limited", value: 350000000, demand: 8, imageUrl: "https://i.postimg.cc/02PQqRHR/Rose-Quartz.webp" },
  { id: "emerald-diamond", name: "Emerald Diamond", type: "Limited", value: 220000000, demand: 5, imageUrl: "https://i.postimg.cc/8zCzjdSZ/Emerald.webp" },
  { id: "topaz-diamond", name: "Topaz Diamond", type: "Limited", value: 220000000, demand: 5, imageUrl: "https://i.postimg.cc/VLgNfG3S/Topaz.webp" },
  { id: "ruby-diamond", name: "Ruby Diamond", type: "Limited", value: 160000000, demand: 5, imageUrl: "https://i.postimg.cc/9XGMSFbY/Ruby.webp" },
  { id: "dragon-token", name: "Dragon Token", type: "Limited", value: 0, demand: 4, imageUrl: "https://i.postimg.cc/hPYzkcd7/Dragon-Token.png" },
  { id: "eclipse", name: "Eclipse", type: "Limited", value: 0, demand: 10, imageUrl: "https://i.postimg.cc/65MLTkG9/Eclipse.png" },
  { id: "super-spirit-pain", name: "Super Spirit Pain", type: "Limited", value: 3680000000, demand: 10, imageUrl: "https://i.postimg.cc/Xv7LjsRD/Super-Spirit-Pain.png" },
  { id: "torment-pain", name: "Torment Pain", type: "Limited", value: 170000000, demand: 6, imageUrl: "https://i.postimg.cc/T1qGN3Q0/Torment.png" },
  { id: "sadness-pain", name: "Sadness Pain", type: "Limited", value: 920000000, demand: 7, imageUrl: "https://i.postimg.cc/C5VS4qCd/Sadness.png" },
  { id: "frustration-pain", name: "Frustration Pain", type: "Limited", value: 980000000, demand: 8, imageUrl: "https://i.postimg.cc/26WCvwZP/Frustration.png" },
  { id: "celestial-pain", name: "Celestial Pain", type: "Limited", value: 1100000000, demand: 8, imageUrl: "https://i.postimg.cc/RC7ZvC2r/Celestial-Pain.png" },
  { id: "eagle-requiem", name: "Eagle Requiem", type: "Limited", value: 160000000, demand: 4, imageUrl: "https://i.postimg.cc/7P3ZqPjr/Eagle-Requiem.png" },
  { id: "eagle-glacier", name: "Eagle Glacier", type: "Limited", value: 20000000, demand: 2, imageUrl: "https://i.postimg.cc/qBsvpBWV/Eagle-Glacier.png" },
  { id: "eagle-matrix", name: "Eagle Matrix", type: "Limited", value: 250000000, demand: 5, imageUrl: "https://i.postimg.cc/446xX4qD/Eagle-Matrix.png" },
  { id: "celebration-bomb", name: "Celebration Bomb", type: "Limited", value: 10000000, demand: 2, imageUrl: "https://i.postimg.cc/Jh4xrpf6/Celebration-Bomb.png" },
  { id: "azura-bomb", name: "Azura Bomb", type: "Limited", value: 600000000, demand: 6, imageUrl: "https://i.postimg.cc/PfW5df9K/Azura-Bomb.png" },
  { id: "thermite-bomb", name: "Thermite Bomb", type: "Limited", value: 600000000, demand: 6, imageUrl: "https://i.postimg.cc/T2V3T2Bf/Thermite-Bomb.png" },
  { id: "nuclear-bomb", name: "Nuclear Bomb", type: "Limited", value: 600000000, demand: 6, imageUrl: "https://i.postimg.cc/QNQdjNvs/Nuclear-Bomb.png" },
  { id: "orange-portal", name: "Orange Portal", type: "Limited", value: 0, demand: 0, imageUrl: "https://i.postimg.cc/RhvjdZB9/placeholder.png" },
  { id: "fruit-notifier", name: "Fruit Notifier", type: "Gamepass", value: 5170000000, demand: 9, imageUrl: "https://i.postimg.cc/Zqdr70sR/Fruit-Notifer.png" },
  { id: "dark-blade", name: "Dark Blade", type: "Gamepass", value: 1040000000, demand: 9, imageUrl: "https://i.postimg.cc/fLYfLkYF/Dark-Blade.png" },
  { id: "mythical-scrolls", name: "Mythical Scrolls", type: "Gamepass", value: 1520000000, demand: 4, imageUrl: "https://i.postimg.cc/d3HktKNp/Mythical-Scrolls.png" },
  { id: "legendary-scrolls", name: "Legendary Scrolls", type: "Gamepass", value: 680000000, demand: 3, imageUrl: "https://i.postimg.cc/YqDYtQJ0/Legendary-Scrolls.png" },
  { id: "1-fruit-storage", name: "+1 Fruit Storage", type: "Gamepass", value: 450000000, demand: 10, imageUrl: "https://i.postimg.cc/hj7pmcdF/1-Fruit-Storage.png" },
  { id: "2x-mastery", name: "2x Mastery", type: "Gamepass", value: 450000000, demand: 10, imageUrl: "https://i.postimg.cc/0jdntrQm/2x-Mastery.png" },
  { id: "2x-money", name: "2x Money", type: "Gamepass", value: 450000000, demand: 10, imageUrl: "https://i.postimg.cc/rsLgC58M/2x-Money.png" },
  { id: "2x-boss-drops", name: "2x Boss Drops", type: "Gamepass", value: 300000000, demand: 8, imageUrl: "https://i.postimg.cc/HxMBy616/2x-Boss-Drops.png" },
  { id: "fast-boats", name: "Fast Boats", type: "Gamepass", value: 300000000, demand: 9, imageUrl: "https://i.postimg.cc/NjV6kR4S/Fast-Boats.png" }
];

export const formatValue = (value: number): string => {
  if (value === 0) return '0';
  if (value >= 1e9) return (value / 1e9).toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1') + 'B';
  if (value >= 1e6) return (value / 1e6).toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1') + 'M';
  if (value >= 1e3) return (value / 1e3).toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1') + 'K';
  return value.toString();
};

export const calculateTradeStatus = (yourOffer: BloxFruitItem[], theirOffer: BloxFruitItem[]) => {
  const yourValue = yourOffer.reduce((sum, item) => sum + item.value, 0);
  const theirValue = theirOffer.reduce((sum, item) => sum + item.value, 0);
  
  if (yourValue === 0 && theirValue === 0) {
    return { status: 'Neutral', diff: 0, warning: null };
  }
  
  const diff = theirValue - yourValue;
  const threshold = Math.max(yourValue, theirValue) * 0.1;

  let status = 'Fair';
  if (diff > threshold) status = 'Win';
  else if (diff < -threshold) status = 'Lose';

  // Smart Anti-Scam / Downgrade Logic based on community feedback
  // Detect if someone is offering 3-4 low demand items for 1 high demand item
  let warning = null;
  const yourMaxDemand = yourOffer.length ? Math.max(...yourOffer.map(i => i.demand)) : 0;
  const theirMaxDemand = theirOffer.length ? Math.max(...theirOffer.map(i => i.demand)) : 0;
  
  if (yourOffer.length >= 1 && theirOffer.length >= 3 && yourMaxDemand >= 9 && theirMaxDemand <= 7) {
    warning = "You are downgrading a top-tier item for multiple lower-tier items. Most players will reject this in-game regardless of the calculated value.";
  } else if (theirOffer.length >= 1 && yourOffer.length >= 3 && theirMaxDemand >= 9 && yourMaxDemand <= 7) {
    warning = "You are offering multiple lower-tier items for a top-tier item. This trade is highly likely to be rejected in-game.";
  }

  return { status, diff, warning };
};
