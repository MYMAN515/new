import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  TreePine, Droplets, Castle, Flag, Star, 
  Sparkles, Heart, Menu, Volume2, VolumeX,
  Sun, Cloud, Bird
} from 'lucide-react';
import { islands } from './data';
import LessonModal from './LessonModal';

// =========================================
// PUBERTY BUDDY - THE HERO'S MAP
// =========================================

function App() {
  const [selectedIsland, setSelectedIsland] = useState(null);
  const [progress, setProgress] = useState(() => {
    const saved = localStorage.getItem('puberty-buddy-progress');
    return saved ? JSON.parse(saved) : {};
  });
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showWelcome, setShowWelcome] = useState(() => {
    return !localStorage.getItem('puberty-buddy-welcomed');
  });

  // Save progress to localStorage
  useEffect(() => {
    localStorage.setItem('puberty-buddy-progress', JSON.stringify(progress));
  }, [progress]);

  // Calculate total stars
  const totalStars = Object.values(progress).reduce((sum, arr) => sum + arr.length, 0);
  const maxStars = islands.reduce((sum, island) => sum + island.topics.length, 0);

  // Check if island is complete
  const isIslandComplete = (islandId) => {
    const island = islands.find(i => i.id === islandId);
    return (progress[islandId] || []).length === island.topics.length;
  };

  // Get icon component for island
  const getIslandIcon = (iconName) => {
    switch (iconName) {
      case 'trees': return TreePine;
      case 'droplets': return Droplets;
      case 'castle': return Castle;
      default: return Star;
    }
  };

  // Welcome Modal
  const WelcomeModal = () => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 modal-overlay flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: 'spring', damping: 20 }}
        className="bg-white rounded-3xl p-8 max-w-lg w-full text-center shadow-2xl"
      >
        <motion.div
          animate={{ rotate: [0, -5, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-7xl mb-4"
        >
          🗺️
        </motion.div>
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">
          Welcome, Hero!
        </h1>
        <p className="text-gray-600 text-lg mb-6">
          Your adventure begins! Explore the magical islands to learn new skills and collect stars! ⭐
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setShowWelcome(false);
            localStorage.setItem('puberty-buddy-welcomed', 'true');
          }}
          className="game-button bg-gradient-to-r from-purple-500 to-pink-500 text-white w-full"
        >
          Start Adventure! 🚀
        </motion.button>
      </motion.div>
    </motion.div>
  );

  // Floating Island Component
  const Island = ({ island, index }) => {
    const IconComponent = getIslandIcon(island.icon);
    const isComplete = isIslandComplete(island.id);
    const completedCount = (progress[island.id] || []).length;
    const totalTopics = island.topics.length;

    return (
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ 
          opacity: 1, 
          y: 0,
        }}
        transition={{ 
          delay: index * 0.3,
          duration: 0.8,
          type: 'spring'
        }}
        className="island"
        style={{
          left: `${island.position.x}%`,
          top: `${island.position.y}%`,
          transform: 'translate(-50%, -50%)'
        }}
      >
        {/* Floating animation wrapper */}
        <motion.div
          animate={{ 
            y: [0, -15, 0],
          }}
          transition={{ 
            duration: 3 + index * 0.5,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        >
          {/* Golden Flag for completed islands */}
          <AnimatePresence>
            {isComplete && (
              <motion.div
                initial={{ scale: 0, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                className="golden-flag"
              >
                <div className="flag-pole" />
                <div className="flag-banner" />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                  className="absolute -top-2 -right-1"
                >
                  <Sparkles className="w-6 h-6 text-yellow-400" />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Island Base */}
          <motion.button
            whileHover={{ 
              scale: 1.1,
              boxShadow: '0 30px 60px -15px rgba(0, 0, 0, 0.4)'
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedIsland(island)}
            className={`island-base w-48 h-36 md:w-56 md:h-44 bg-gradient-to-br ${island.color} relative group`}
            style={{
              transformStyle: 'preserve-3d',
              perspective: '1000px'
            }}
          >
            {/* Island Glow on Hover */}
            <motion.div
              className="absolute inset-0 rounded-[40%_60%_50%_40%/50%_40%_60%_50%] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                boxShadow: `0 0 40px 10px ${island.id === 'emotions' ? 'rgba(34, 197, 94, 0.5)' : island.id === 'hygiene' ? 'rgba(6, 182, 212, 0.5)' : 'rgba(168, 85, 247, 0.5)'}`
              }}
            />

            {/* Island Details */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
              {/* Emoji */}
              <motion.span 
                className="text-4xl md:text-5xl mb-2"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {island.emoji}
              </motion.span>

              {/* Name */}
              <h3 className="text-white font-bold text-sm md:text-base text-center drop-shadow-lg leading-tight">
                {island.name}
              </h3>

              {/* Progress Stars */}
              <div className="flex items-center gap-1 mt-2 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                <Star className="w-4 h-4 text-yellow-300 fill-yellow-300" />
                <span className="text-white text-sm font-bold">
                  {completedCount}/{totalTopics}
                </span>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute bottom-2 left-4 w-3 h-3 bg-white/30 rounded-full" />
            <div className="absolute bottom-4 left-8 w-2 h-2 bg-white/20 rounded-full" />
            <div className="absolute bottom-3 right-6 w-4 h-4 bg-white/25 rounded-full" />
          </motion.button>
        </motion.div>
      </motion.div>
    );
  };

  // Animated Clouds
  const CloudElement = ({ delay, scale, top, duration }) => (
    <motion.div
      initial={{ x: '-100%' }}
      animate={{ x: '100vw' }}
      transition={{ 
        duration, 
        repeat: Infinity, 
        delay,
        ease: 'linear'
      }}
      className="absolute"
      style={{ top: `${top}%` }}
    >
      <Cloud 
        className="text-white/50" 
        style={{ width: `${60 * scale}px`, height: `${40 * scale}px` }}
        fill="rgba(255,255,255,0.3)"
      />
    </motion.div>
  );

  // Animated Birds
  const BirdElement = ({ delay, top }) => (
    <motion.div
      initial={{ x: '-50px' }}
      animate={{ x: 'calc(100vw + 50px)' }}
      transition={{ 
        duration: 15 + Math.random() * 10, 
        repeat: Infinity, 
        delay,
        ease: 'linear'
      }}
      className="absolute"
      style={{ top: `${top}%` }}
    >
      <Bird className="w-6 h-6 text-white/40" />
    </motion.div>
  );

  return (
    <div className="w-full h-screen ocean-bg relative overflow-hidden">
      {/* Sun */}
      <motion.div
        animate={{ 
          scale: [1, 1.05, 1],
          opacity: [0.9, 1, 0.9]
        }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-8 right-12 z-0"
      >
        <div className="relative">
          <Sun className="w-24 h-24 text-yellow-300" fill="#fde047" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="w-32 h-32 rounded-full border-4 border-dashed border-yellow-200/30" />
          </motion.div>
        </div>
      </motion.div>

      {/* Clouds */}
      <div className="clouds">
        <CloudElement delay={0} scale={1.2} top={5} duration={40} />
        <CloudElement delay={10} scale={0.8} top={12} duration={35} />
        <CloudElement delay={20} scale={1} top={8} duration={45} />
        <CloudElement delay={30} scale={0.6} top={15} duration={30} />
      </div>

      {/* Birds */}
      <BirdElement delay={0} top={20} />
      <BirdElement delay={8} top={25} />
      <BirdElement delay={15} top={18} />

      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-20 p-4 md:p-6">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          {/* Logo */}
          <motion.div 
            className="flex items-center gap-3"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            <motion.div
              animate={{ rotate: [0, -10, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="hero-badge"
            >
              <span className="text-2xl">🦸</span>
            </motion.div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-white drop-shadow-lg">
                Puberty Buddy
              </h1>
              <p className="text-xs md:text-sm text-white/70">The Hero's Journey</p>
            </div>
          </motion.div>

          {/* Stats & Controls */}
          <motion.div 
            className="flex items-center gap-4"
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            {/* Star Counter */}
            <div className="bg-white/20 backdrop-blur-md rounded-full px-4 py-2 flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-300 fill-yellow-300" />
              <span className="text-white font-bold">{totalStars}/{maxStars}</span>
            </div>

            {/* Sound Toggle */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="bg-white/20 backdrop-blur-md rounded-full p-3 text-white hover:bg-white/30 transition-colors"
            >
              {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </motion.button>
          </motion.div>
        </div>
      </header>

      {/* Map Title */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute top-24 md:top-28 left-1/2 transform -translate-x-1/2 z-10 text-center"
      >
        <h2 className="text-3xl md:text-5xl font-bold title-gradient">
          🗺️ The Hero's Map
        </h2>
        <p className="text-white/80 mt-2 text-sm md:text-base">
          Click an island to begin your adventure!
        </p>
      </motion.div>

      {/* Islands */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="relative w-full h-full max-w-6xl mx-auto pointer-events-auto">
          {islands.map((island, index) => (
            <Island key={island.id} island={island} index={index} />
          ))}
        </div>
      </div>

      {/* Waves */}
      <div className="waves">
        <div className="wave" />
        <div className="wave" />
        <div className="wave" />
      </div>

      {/* Floating Decorative Elements */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-white/20 pointer-events-none"
          initial={{ 
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
          }}
          animate={{ 
            y: [null, Math.random() * window.innerHeight],
            x: [null, Math.random() * window.innerWidth],
          }}
          transition={{ 
            duration: 20 + Math.random() * 20,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut'
          }}
          style={{ fontSize: 30 + Math.random() * 30 }}
        >
          {['🐟', '🐠', '🐳', '🦀', '🐚', '⚓', '🌊', '✨'][i % 8]}
        </motion.div>
      ))}

      {/* Lesson Modal */}
      <AnimatePresence>
        {selectedIsland && (
          <LessonModal
            island={selectedIsland}
            onClose={() => setSelectedIsland(null)}
            progress={progress}
            setProgress={setProgress}
          />
        )}
      </AnimatePresence>

      {/* Welcome Modal */}
      <AnimatePresence>
        {showWelcome && <WelcomeModal />}
      </AnimatePresence>

      {/* Achievement Toast (when all stars collected) */}
      <AnimatePresence>
        {totalStars === maxStars && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50"
          >
            <div className="bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 rounded-2xl px-8 py-4 flex items-center gap-4 shadow-2xl">
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="text-4xl"
              >
                🏆
              </motion.span>
              <div>
                <h3 className="text-white font-bold text-xl">True Hero!</h3>
                <p className="text-white/80">You completed all lessons!</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
