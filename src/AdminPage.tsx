import React, { useState } from 'react';
import { Link as LinkIcon, CheckCircle2, Copy } from 'lucide-react';

export default function AdminPage() {
  const [prefix, setPrefix] = useState('');
  const [guestName, setGuestName] = useState('');
  const [generatedLink, setGeneratedLink] = useState<{prefix: string, guestName: string, url: string} | null>(null);
  const [copiedType, setCopiedType] = useState<'link' | 'message' | null>(null);

  const handleGenerate = () => {
    if (!guestName.trim()) return;
    const url = `${window.location.origin}/?prefix=${encodeURIComponent(prefix)}&guest=${encodeURIComponent(guestName.trim())}`;
    setGeneratedLink({
      prefix,
      guestName: guestName.trim(),
      url
    });
    setGuestName('');
  };

  const getFullMessage = () => {
    if (!generatedLink) return '';
    const prefixText = generatedLink.prefix ? `${generatedLink.prefix} ` : '';
    return `Dear ${prefixText}${generatedLink.guestName} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${generatedLink.url}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ Methushal & Jeshka`;
  };

  const copyToClipboard = (type: 'link' | 'message') => {
    if (!generatedLink) return;
    const textToCopy = type === 'message' ? getFullMessage() : generatedLink.url;
    
    navigator.clipboard.writeText(textToCopy);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] flex flex-col items-center py-12 px-6">
      <div className="w-full max-w-lg bg-white rounded-[2rem] shadow-xl border border-[#EAE1D3] p-8 md:p-10">
        <div className="flex flex-col items-center mb-10">
          <div className="w-12 h-12 bg-[#F7E7CE] rounded-full flex items-center justify-center mb-4 shadow-inner">
            <LinkIcon className="text-[#8B7355] w-6 h-6" />
          </div>
          <h1 className="serif text-3xl md:text-4xl text-[#3D2B1F] tracking-widest uppercase font-bold text-center">Link Generator</h1>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-[12px] uppercase tracking-[0.2em] font-bold text-[#8B7355] mb-2">Select Prefix</label>
            <select 
              value={prefix} 
              onChange={(e) => setPrefix(e.target.value)}
              className="w-full p-4 border border-zinc-200 rounded-xl bg-[#FAF7F2] focus:outline-none focus:ring-2 focus:ring-[#C8B29E] font-serif text-[#3D2B1F] text-xl"
            >
              <option value="">No Prefix</option>
              <option value="Mr.">Mr.</option>
              <option value="Mrs.">Mrs.</option>
              <option value="Miss">Miss</option>
              <option value="Mr. & Mrs.">Mr. & Mrs.</option>
              <option value="Family">Family</option>
              <option value="Dear">Dear</option>
            </select>
          </div>

          <div>
            <label className="block text-[12px] uppercase tracking-[0.2em] font-bold text-[#8B7355] mb-2">Guest Name</label>
            <input 
              type="text" 
              placeholder="e.g. Sanjaya" 
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              className="w-full p-4 border border-zinc-200 rounded-xl bg-[#FAF7F2] focus:outline-none focus:ring-2 focus:ring-[#C8B29E] font-serif text-[#3D2B1F] text-xl"
            />
          </div>

          <button 
            onClick={handleGenerate}
            disabled={!guestName.trim()}
            className="w-full py-4 bg-[#C8B29E] text-white rounded-xl uppercase tracking-widest font-bold text-base hover:bg-[#b09780] transition-colors disabled:opacity-50 shadow-md"
          >
            Generate Link
          </button>
        </div>
      </div>

      {generatedLink && (
        <div className="w-full max-w-lg mt-12 bg-white rounded-[2rem] shadow-xl border border-[#EAE1D3] p-8 md:p-10 transition-all">
          <h2 className="serif text-2xl text-[#3D2B1F] uppercase tracking-widest font-bold mb-6 text-center">Generated Message</h2>
          
          <div className="bg-[#FAF7F2] p-6 rounded-xl whitespace-pre-wrap font-sans text-[#3D2B1F] text-sm md:text-base border border-[#EAE1D3] mb-8 shadow-inner overflow-x-auto">
            {getFullMessage()}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => copyToClipboard('link')}
              className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-bold uppercase tracking-wider rounded-xl transition-colors ${copiedType === 'link' ? 'bg-green-100 text-green-600' : 'bg-[#FAF7F2] text-[#8B7355] border border-[#EAE1D3] hover:bg-[#EAE1D3]'}`}
            >
              {copiedType === 'link' ? <CheckCircle2 className="w-5 h-5" /> : <LinkIcon className="w-5 h-5" />}
              {copiedType === 'link' ? 'Copied!' : 'Copy Link Only'}
            </button>
            <button 
              onClick={() => copyToClipboard('message')}
              className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-bold uppercase tracking-wider rounded-xl transition-colors ${copiedType === 'message' ? 'bg-green-100 text-green-600' : 'bg-[#C8B29E] text-white hover:bg-[#b09780]'}`}
            >
              {copiedType === 'message' ? <CheckCircle2 className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
              {copiedType === 'message' ? 'Copied!' : 'Copy Full Message'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
