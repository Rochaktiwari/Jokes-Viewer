import React, { useState, useEffect } from 'react';
import { Copy, Heart, ChevronDown, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const JokeCard = ({ joke, isFavorite, onToggleFavorite }) => {
  const [showPunchline, setShowPunchline] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setShowPunchline(false);
    setCopied(false);
  }, [joke]);

  const handleCopy = () => {
    const text = `${joke.content || joke.setup}\n${joke.punchline || ''}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="glass w-full max-w-lg rounded-2xl p-8 relative overflow-hidden group"
    >
      <div className="flex justify-between items-start mb-6">
        <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-xs font-bold rounded-full uppercase tracking-wider">
          Joke #{typeof joke.id === 'number' ? joke.id % 1000 : (joke.id || '???').toString().slice(-3)}
        </span>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Copy to clipboard"
          >
            {copied ? <CheckCircle2 className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5 text-slate-400" />}
          </button>
          <button
            onClick={() => onToggleFavorite(joke)}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Favorite"
          >
            <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-slate-400'}`} />
          </button>
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-xl md:text-2xl font-semibold leading-relaxed text-slate-800 dark:text-slate-100">
          {joke.content || joke.setup}
        </h3>

        <div className="border-t border-slate-100 dark:border-slate-800 pt-6">
          {joke.punchline ? (
            <>
              <button
                onClick={() => setShowPunchline(!showPunchline)}
                className="flex items-center gap-2 text-primary-600 font-medium hover:text-primary-700 transition-colors"
              >
                {showPunchline ? 'Hide punchline' : 'Show punchline'}
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showPunchline ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {showPunchline && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="mt-4 text-lg md:text-xl text-slate-600 dark:text-slate-400 font-medium italic">
                      {joke.punchline}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          ) : (
            <p className="text-slate-400 text-sm italic">Single-liner joke</p>
          )}
        </div>
      </div>
      
      <div className="absolute top-0 right-0 -mr-10 -mt-10 w-32 h-32 bg-primary-500/5 rounded-full blur-3xl group-hover:bg-primary-500/10 transition-colors duration-500"></div>
    </motion.div>
  );
};

export default JokeCard;
