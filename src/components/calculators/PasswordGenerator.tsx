import React, { useState, useEffect, useCallback } from 'react';
import { KeyRound, Copy, RefreshCw, ShieldCheck, ShieldAlert, Check } from 'lucide-react';

const wordlist = [
  "apple", "brave", "crane", "dance", "eagle", "flame", "grape", "haste", "image", "jolly",
  "knife", "lemon", "mango", "noble", "ocean", "peach", "quilt", "river", "stone", "tiger",
  "union", "vocal", "water", "xenon", "yacht", "zebra", "cloud", "dream", "flash", "ghost",
  "heart", "light", "magic", "night", "power", "quiet", "robot", "space", "train", "voice"
];

const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()_+~`|}{[]:;?><,./-=';

export default function PasswordGenerator() {
  const [type, setType] = useState<'password' | 'passphrase'>('password');
  
  // Password settings
  const [length, setLength] = useState<number>(16);
  const [useUppercase, setUseUppercase] = useState<boolean>(true);
  const [useNumbers, setUseNumbers] = useState<boolean>(true);
  const [useSymbols, setUseSymbols] = useState<boolean>(true);

  // Passphrase settings
  const [wordCount, setWordCount] = useState<number>(4);
  const [separator, setSeparator] = useState<string>('-');
  const [capitalize, setCapitalize] = useState<boolean>(false);

  const [password, setPassword] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const generate = useCallback(() => {
    let newPassword = '';

    if (type === 'password') {
      let charset = LOWERCASE;
      if (useUppercase) charset += UPPERCASE;
      if (useNumbers) charset += NUMBERS;
      if (useSymbols) charset += SYMBOLS;

      // Ensure at least one of each required type if possible
      if (useUppercase) newPassword += UPPERCASE[Math.floor(Math.random() * UPPERCASE.length)];
      if (useNumbers) newPassword += NUMBERS[Math.floor(Math.random() * NUMBERS.length)];
      if (useSymbols) newPassword += SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];

      while (newPassword.length < length) {
        newPassword += charset[Math.floor(Math.random() * charset.length)];
      }

      // Shuffle
      newPassword = newPassword.split('').sort(() => 0.5 - Math.random()).join('');
      // Truncate in case forced inclusions made it longer (shouldn't happen if length > 3)
      newPassword = newPassword.substring(0, length);

    } else {
      const words = [];
      for (let i = 0; i < wordCount; i++) {
        let word = wordlist[Math.floor(Math.random() * wordlist.length)];
        if (capitalize) {
          word = word.charAt(0).toUpperCase() + word.slice(1);
        }
        words.push(word);
      }
      newPassword = words.join(separator);
    }

    setPassword(newPassword);
    setCopied(false);
  }, [type, length, useUppercase, useNumbers, useSymbols, wordCount, separator, capitalize]);

  useEffect(() => {
    generate();
  }, [generate]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(password).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  // Basic strength calculation
  let strength = 0;
  if (type === 'password') {
    if (length >= 12) strength += 1;
    if (length >= 16) strength += 1;
    if (useUppercase) strength += 1;
    if (useNumbers) strength += 1;
    if (useSymbols) strength += 1;
  } else {
    if (wordCount >= 3) strength += 2;
    if (wordCount >= 4) strength += 2;
    if (capitalize) strength += 1;
  }
  
  const strengthPercent = Math.min(100, (strength / 5) * 100);
  const getStrengthColor = () => {
    if (strengthPercent < 40) return 'bg-rose-500';
    if (strengthPercent < 80) return 'bg-amber-400';
    return 'bg-emerald-500';
  };
  const getStrengthLabel = () => {
    if (strengthPercent < 40) return 'Weak';
    if (strengthPercent < 80) return 'Good';
    return 'Strong';
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200">
        
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-6 border-b pb-4">
          <KeyRound className="w-6 h-6 text-sky-500" /> Secure Password Generator
        </h2>

        {/* Display */}
        <div className="relative mb-8 group">
          <div className="w-full bg-gray-900 rounded-2xl p-6 md:p-8 pr-16 md:pr-24 break-all min-h-[120px] flex items-center justify-center border-2 border-gray-800 shadow-inner">
             <span className="font-mono text-2xl md:text-3xl lg:text-4xl text-white tracking-wider text-center">{password}</span>
          </div>
          <div className="absolute top-1/2 right-4 -translate-y-1/2 flex flex-col gap-2">
            <button 
              onClick={copyToClipboard}
              className="p-3 bg-white/10 hover:bg-white/20 text-white rounded-xl backdrop-blur-sm transition-all"
              title="Copy to clipboard"
            >
              {copied ? <Check className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
            </button>
            <button 
              onClick={generate}
              className="p-3 bg-sky-500 hover:bg-sky-400 text-white rounded-xl shadow-lg transition-all"
              title="Generate new"
            >
              <RefreshCw className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Strength Meter */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-bold text-gray-500 uppercase tracking-wider">Password Strength</span>
            <span className={`text-sm font-bold flex items-center gap-1 ${strengthPercent === 100 ? 'text-emerald-500' : 'text-gray-700'}`}>
              {strengthPercent === 100 ? <ShieldCheck className="w-4 h-4"/> : <ShieldAlert className="w-4 h-4"/>}
              {getStrengthLabel()}
            </span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
             <div className={`h-3 transition-all duration-500 ${getStrengthColor()}`} style={{ width: `${strengthPercent}%` }}></div>
          </div>
        </div>

        {/* Controls */}
        <div className="space-y-6">
           
           <div className="flex p-1 bg-gray-100 rounded-xl mb-6">
             <button 
               onClick={() => setType('password')} 
               className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${type === 'password' ? 'bg-white text-gray-900 shadow' : 'text-gray-500 hover:text-gray-700'}`}
             >
               Random Password
             </button>
             <button 
               onClick={() => setType('passphrase')} 
               className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${type === 'passphrase' ? 'bg-white text-gray-900 shadow' : 'text-gray-500 hover:text-gray-700'}`}
             >
               Memorable Passphrase
             </button>
           </div>

           {type === 'password' ? (
             <div className="space-y-6 animate-in fade-in duration-300">
               <div>
                 <div className="flex justify-between mb-2">
                   <label className="font-bold text-gray-700">Length</label>
                   <span className="font-bold text-sky-600 bg-sky-50 px-2 py-1 rounded-md">{length}</span>
                 </div>
                 <input 
                   type="range" min="8" max="64" 
                   value={length} onChange={(e) => setLength(parseInt(e.target.value))}
                   className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-sky-500" 
                 />
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                 <label className="flex items-center gap-3 p-4 border-2 border-gray-100 rounded-xl cursor-pointer hover:border-sky-100 transition-all">
                   <input type="checkbox" className="w-5 h-5 text-sky-500 border-gray-300 rounded focus:ring-sky-500" checked={useUppercase} onChange={(e) => setUseUppercase(e.target.checked)} />
                   <span className="font-bold text-gray-700">A-Z (Uppercase)</span>
                 </label>
                 <label className="flex items-center gap-3 p-4 border-2 border-gray-100 rounded-xl cursor-pointer hover:border-sky-100 transition-all">
                   <input type="checkbox" className="w-5 h-5 text-sky-500 border-gray-300 rounded focus:ring-sky-500" checked={useNumbers} onChange={(e) => setUseNumbers(e.target.checked)} />
                   <span className="font-bold text-gray-700">0-9 (Numbers)</span>
                 </label>
                 <label className="flex items-center gap-3 p-4 border-2 border-gray-100 rounded-xl cursor-pointer hover:border-sky-100 transition-all">
                   <input type="checkbox" className="w-5 h-5 text-sky-500 border-gray-300 rounded focus:ring-sky-500" checked={useSymbols} onChange={(e) => setUseSymbols(e.target.checked)} />
                   <span className="font-bold text-gray-700">!@# (Symbols)</span>
                 </label>
               </div>
             </div>
           ) : (
             <div className="space-y-6 animate-in fade-in duration-300">
               <div>
                 <div className="flex justify-between mb-2">
                   <label className="font-bold text-gray-700">Number of Words</label>
                   <span className="font-bold text-sky-600 bg-sky-50 px-2 py-1 rounded-md">{wordCount}</span>
                 </div>
                 <input 
                   type="range" min="3" max="8" 
                   value={wordCount} onChange={(e) => setWordCount(parseInt(e.target.value))}
                   className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-sky-500" 
                 />
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Separator</label>
                    <select 
                      className="block w-full p-3 border-2 border-gray-200 rounded-xl focus:ring-sky-500 focus:border-sky-500 font-bold bg-white"
                      value={separator}
                      onChange={(e) => setSeparator(e.target.value)}
                    >
                      <option value="-">Hyphen (-)</option>
                      <option value="_">Underscore (_)</option>
                      <option value=".">Period (.)</option>
                      <option value=" ">Space ( )</option>
                      <option value="">None</option>
                    </select>
                 </div>
                 <label className="flex items-center gap-3 p-4 border-2 border-gray-100 rounded-xl cursor-pointer hover:border-sky-100 transition-all md:mt-7">
                   <input type="checkbox" className="w-5 h-5 text-sky-500 border-gray-300 rounded focus:ring-sky-500" checked={capitalize} onChange={(e) => setCapitalize(e.target.checked)} />
                   <span className="font-bold text-gray-700">Capitalize Words</span>
                 </label>
               </div>
             </div>
           )}

        </div>

      </div>

    </div>
  );
}
