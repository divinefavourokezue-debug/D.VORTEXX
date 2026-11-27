import React, { useState } from 'react';
import { Sparkles, Send, Loader2, Terminal, Copy, Check } from 'lucide-react';
import { SoundlessVideoPlayer } from './SoundlessVideoPlayer';
import { motion, AnimatePresence } from 'framer-motion';

export const VortexAiSandbox: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [mode, setMode] = useState<'architect' | 'idea' | 'code'>('architect');
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const samplePrompts = [
    'Architect a real-time WhatsApp marketplace API for low-bandwidth mobile networks.',
    'Design a SaaS workforce management platform data schema.',
    'Synthesize a full-stack React + Express boilerplate with Gemini AI proxy.',
  ];

  const handleGenerate = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!prompt.trim() || loading) return;

    setLoading(true);
    setOutput(null);

    try {
      const res = await fetch('/api/vortex-ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, mode }),
      });
      const data = await res.json();

      if (data.success) {
        setOutput(data.output);
      } else {
        setOutput(`Error: ${data.error || 'Failed to synthesize response.'}`);
      }
    } catch (err: any) {
      setOutput(`Connection Error: ${err.message || 'Server unreachable.'}`);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="vortex-ai" className="py-24 bg-transparent relative border-t border-slate-800/80 overflow-hidden text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Intro */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/80 border border-red-500/40 text-xs font-mono font-bold text-red-300 shadow-md">
              <Sparkles className="w-3.5 h-3.5 text-red-400" />
              <span>★ VORTEX STUDIO — RUBY AI ENGINE</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black font-heading text-white tracking-tight">
              INTERACTIVE AI ENGINE SANDBOX
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              Experience D.VORTEXX AI engineering in real time. Test our live Gemini-powered AI sandbox to generate software architecture blueprints, creative SaaS concepts, or code structures.
            </p>

            <div className="p-4 rounded-xl bg-slate-900/80 backdrop-blur-md border border-slate-800 hover:border-red-500/50 shadow-xl space-y-3 transition-colors">
              <span className="text-xs font-mono text-red-400 font-bold uppercase tracking-wider block">
                Sample AI Prompts
              </span>
              <div className="space-y-2">
                {samplePrompts.map((sp) => (
                  <motion.button
                    whileHover={{ scale: 1.01, x: 2 }}
                    key={sp}
                    onClick={() => {
                      setPrompt(sp);
                    }}
                    className="w-full text-left p-2.5 rounded bg-slate-950/80 hover:bg-red-950/60 border border-slate-800 hover:border-red-500/50 text-xs text-slate-200 hover:text-white transition-all flex items-center justify-between group font-medium cursor-pointer"
                  >
                    <span className="truncate pr-2 font-normal">{sp}</span>
                    <Sparkles className="w-3.5 h-3.5 text-red-400 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive AI Terminal */}
          <div className="lg:col-span-7">
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="bg-slate-900 rounded-2xl border border-red-500/40 overflow-hidden shadow-2xl relative card-tilt-hover"
            >
              {/* Soundless Cyber Grid Motion Background Overlay */}
              <SoundlessVideoPlayer type="code-grid" overlayOpacity={0.2} className="absolute inset-0 z-0 pointer-events-none" />

              <div className="relative z-10">
                {/* Terminal Header */}
                <div className="p-4 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-rose-500 animate-pulse" />
                      <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                      <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    </div>
                    <span className="text-xs font-mono text-red-400 pl-2 font-extrabold">VORTEX_STUDIO_RUBY_AI_v2.5</span>
                  </div>

                  {/* Mode Selectors */}
                  <div className="flex gap-1 bg-slate-900 p-1 rounded-md border border-slate-800">
                    {(['architect', 'idea', 'code'] as const).map((m) => (
                      <button
                        key={m}
                        onClick={() => setMode(m)}
                        className={`px-2.5 py-1 text-[11px] font-mono rounded transition-colors capitalize cursor-pointer ${
                          mode === m ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white font-bold' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Terminal Body */}
                <div className="p-6 space-y-4">
                  <form onSubmit={handleGenerate} className="space-y-3">
                    <div className="relative">
                      <textarea
                        rows={3}
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Type a technical request or product problem to synthesize..."
                        className="w-full bg-slate-950 border border-slate-800 focus:border-red-500 rounded-xl p-3.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-red-500 resize-none font-mono transition-all"
                      />
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={loading || !prompt.trim()}
                      className="btn-shimmer-red w-full py-3 px-5 text-xs font-bold text-white bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-700 hover:to-rose-800 disabled:opacity-50 rounded-xl transition-all shadow-md shadow-red-500/25 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin text-white" />
                          <span>Synthesizing in VORTEX AI Engine...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Synthesize Response</span>
                        </>
                      )}
                    </motion.button>
                  </form>

                  {/* Output Area */}
                  <AnimatePresence mode="wait">
                    {output && (
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.3 }}
                        className="pt-4 border-t border-slate-800 space-y-2"
                      >
                        <div className="flex items-center justify-between text-xs font-mono text-red-400 font-bold">
                          <span className="flex items-center gap-1.5">
                            <Terminal className="w-3.5 h-3.5 text-red-500" />
                            <span>Synthesized Output</span>
                          </span>
                          <button
                            onClick={handleCopy}
                            className="p-1 rounded hover:bg-slate-800 text-slate-300 flex items-center gap-1 text-[11px] cursor-pointer"
                          >
                            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{copied ? 'Copied' : 'Copy'}</span>
                          </button>
                        </div>

                        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-200 leading-relaxed whitespace-pre-wrap max-h-60 overflow-y-auto">
                          {output}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
