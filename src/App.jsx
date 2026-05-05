import { useEffect, useState, useCallback } from "react";
import { Moon, Sun, RefreshCw, Heart, LayoutGrid, Timer, TimerOff } from "lucide-react";
import JokeCard from "./components/JokeCard";
import Loader from "./components/Loader";
import { motion, AnimatePresence } from "framer-motion";

function App() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorite-jokes");
    return saved ? JSON.parse(saved) : [];
  });
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark" || 
           (!localStorage.getItem("theme") && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });
  const [showFavorites, setShowFavorites] = useState(false);
  const [autoFetch, setAutoFetch] = useState(false);

  const fetchJoke = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("https://api.freeapi.app/api/v1/public/randomjokes");
      const json = await res.json();
      if (json.success && json.data && json.data.data && json.data.data.length > 0) {
        setJoke(json.data.data[0]);
      } else if (json.data && !Array.isArray(json.data)) {
        // Fallback for different structures
        setJoke(json.data);
      }
    } catch (err) {
      console.error("Failed to fetch joke:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchJoke();
  }, [fetchJoke]);

  useEffect(() => {
    let interval;
    if (autoFetch && !showFavorites) {
      interval = setInterval(fetchJoke, 10000);
    }
    return () => clearInterval(interval);
  }, [autoFetch, fetchJoke, showFavorites]);

  useEffect(() => {
    localStorage.setItem("favorite-jokes", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const toggleFavorite = (j) => {
    setFavorites(prev => {
      const isFav = prev.find(f => f.id === j.id);
      if (isFav) {
        return prev.filter(f => f.id !== j.id);
      } else {
        return [j, ...prev];
      }
    });
  };

  const isJokeFavorite = (id) => favorites.some(f => f.id === id);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-500">
      <header className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">😂</span>
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
              JokeVault
            </h1>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => setAutoFetch(!autoFetch)}
              className={`p-2 rounded-lg transition-colors ${autoFetch ? 'bg-primary-100 text-primary-600 dark:bg-primary-900/30' : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400'}`}
              title={autoFetch ? "Stop Auto-refresh" : "Auto-refresh (10s)"}
            >
              {autoFetch ? <Timer className="w-5 h-5" /> : <TimerOff className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setShowFavorites(!showFavorites)}
              className={`p-2 rounded-lg transition-colors ${showFavorites ? 'bg-primary-100 text-primary-600 dark:bg-primary-900/30' : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400'}`}
              title="Toggle Favorites"
            >
              <Heart className={`w-5 h-5 ${showFavorites ? 'fill-primary-600' : ''}`} />
            </button>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 transition-colors"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-12 px-4 flex flex-col items-center">
        <AnimatePresence mode="wait">
          {showFavorites ? (
            <motion.div
              key="favorites"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full max-w-4xl"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                  <Heart className="w-6 h-6 text-red-500 fill-red-500" />
                  Favorite Jokes ({favorites.length})
                </h2>
                <button
                  onClick={() => setShowFavorites(false)}
                  className="btn-secondary py-2 text-sm"
                >
                  Back to Discovery
                </button>
              </div>

              {favorites.length === 0 ? (
                <div className="glass p-12 text-center rounded-2xl">
                  <p className="text-slate-500">You haven't favorited any jokes yet. Go find some funny ones!</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6">
                  {favorites.map(favJoke => (
                    <JokeCard
                      key={favJoke.id}
                      joke={favJoke}
                      isFavorite={true}
                      onToggleFavorite={toggleFavorite}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="discover"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="w-full max-w-lg flex flex-col items-center"
            >
              <div className="text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
                  Need a laugh?
                </h2>
                <p className="text-slate-500 dark:text-slate-400">
                  Discover random jokes from across the web.
                </p>
              </div>

              <div className="min-h-[300px] w-full flex items-center justify-center mb-8">
                {loading ? (
                  <Loader />
                ) : (
                  joke && (
                    <JokeCard
                      joke={joke}
                      isFavorite={isJokeFavorite(joke.id)}
                      onToggleFavorite={toggleFavorite}
                    />
                  )
                )}
              </div>

              <div className="flex flex-wrap justify-center gap-4">
                <button
                  onClick={fetchJoke}
                  disabled={loading}
                  className="btn-primary flex items-center gap-2"
                >
                  <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
                  Next Joke
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>



    </div>
  );
}

export default App;
