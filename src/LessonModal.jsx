import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, Star, ChevronRight, ChevronLeft, 
  Sparkles, Trophy, Heart, Zap,
  CheckCircle, ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';

// =========================================
// LESSON MODAL - The Learning Experience
// =========================================

const LessonModal = ({ island, onClose, progress, setProgress }) => {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [stage, setStage] = useState('select'); // 'select', 'teach', 'quiz', 'reward'
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [showingFeedback, setShowingFeedback] = useState(false);

  // Play sound effect
  const playSound = useCallback((type) => {
    const sounds = {
      correct: 'https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3',
      wrong: 'https://assets.mixkit.co/active_storage/sfx/2003/2003-preview.mp3',
      complete: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3',
      click: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3'
    };
    const audio = new Audio(sounds[type]);
    audio.volume = 0.5;
    audio.play().catch(() => {});
  }, []);

  // Fire confetti
  const fireConfetti = useCallback(() => {
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      zIndex: 9999
    };

    function fire(particleRatio, opts) {
      confetti({
        ...defaults,
        particleCount: Math.floor(count * particleRatio),
        spread: 26,
        startVelocity: 55,
        ...opts
      });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  }, []);

  // Handle topic selection
  const handleTopicSelect = (topic) => {
    playSound('click');
    setSelectedTopic(topic);
    setStage('teach');
    setSelectedAnswer(null);
    setIsCorrect(null);
  };

  // Handle quiz answer
  const handleAnswer = (option, index) => {
    if (showingFeedback) return;
    
    setSelectedAnswer(index);
    setShowingFeedback(true);

    if (option.correct) {
      setIsCorrect(true);
      playSound('correct');
      fireConfetti();
      
      // Update progress
      setTimeout(() => {
        const islandProgress = progress[island.id] || [];
        if (!islandProgress.includes(selectedTopic.id)) {
          setProgress({
            ...progress,
            [island.id]: [...islandProgress, selectedTopic.id]
          });
        }
        setStage('reward');
        setShowingFeedback(false);
      }, 1500);
    } else {
      setIsCorrect(false);
      playSound('wrong');
      setTimeout(() => {
        setSelectedAnswer(null);
        setIsCorrect(null);
        setShowingFeedback(false);
      }, 1000);
    }
  };

  // Check if topic is completed
  const isTopicCompleted = (topicId) => {
    return (progress[island.id] || []).includes(topicId);
  };

  // Calculate island completion percentage
  const completionPercentage = Math.round(
    ((progress[island.id] || []).length / island.topics.length) * 100
  );

  // Modal variants for animation
  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  };

  const modalVariants = {
    hidden: { scale: 0.8, opacity: 0, y: 50 },
    visible: { 
      scale: 1, 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', damping: 25, stiffness: 300 }
    },
    exit: { scale: 0.8, opacity: 0, y: 50 }
  };

  // Topic Selection View
  const TopicSelectView = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="h-full flex flex-col"
    >
      {/* Header */}
      <div className="text-center mb-6">
        <motion.div 
          className="text-6xl mb-4"
          animate={{ rotate: [0, -10, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        >
          {island.emoji}
        </motion.div>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
          {island.name}
        </h2>
        <p className="text-white/80 text-lg">{island.description}</p>
        
        {/* Progress Bar */}
        <div className="mt-4 max-w-md mx-auto">
          <div className="flex justify-between text-sm text-white/70 mb-1">
            <span>Progress</span>
            <span>{completionPercentage}%</span>
          </div>
          <div className="progress-track h-4">
            <motion.div 
              className="progress-fill"
              initial={{ width: 0 }}
              animate={{ width: `${completionPercentage}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>

      {/* Topics Grid */}
      <div className="flex-1 overflow-y-auto px-2">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pb-4">
          {island.topics.map((topic, index) => {
            const completed = isTopicCompleted(topic.id);
            return (
              <motion.button
                key={topic.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleTopicSelect(topic)}
                className={`topic-card relative text-left ${completed ? 'completed' : ''}`}
                style={{ borderColor: completed ? '#22c55e' : 'transparent' }}
              >
                {completed && (
                  <motion.div 
                    className="absolute -top-2 -right-2 bg-green-500 rounded-full p-1"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring' }}
                  >
                    <CheckCircle className="w-5 h-5 text-white" />
                  </motion.div>
                )}
                <div className="aspect-square rounded-xl overflow-hidden mb-2 bg-gray-100">
                  <img 
                    src={topic.teach.image} 
                    alt={topic.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = `https://placehold.co/200x200/e2e8f0/64748b?text=${topic.title}`;
                    }}
                  />
                </div>
                <h3 className="font-bold text-gray-800 text-center">{topic.title}</h3>
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );

  // Teach View
  const TeachView = () => (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="h-full flex flex-col items-center justify-center px-4"
    >
      {/* Image */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: 'spring' }}
        className="relative mb-6"
      >
        <img 
          src={selectedTopic.teach.image}
          alt={selectedTopic.title}
          className="lesson-image w-full max-w-sm"
          onError={(e) => {
            e.target.src = `https://placehold.co/400x300/e2e8f0/64748b?text=${selectedTopic.title}`;
          }}
        />
        <motion.div
          className="absolute -top-4 -right-4"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        >
          <Sparkles className="w-10 h-10 text-yellow-400" />
        </motion.div>
      </motion.div>

      {/* Text */}
      <motion.h2
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-4xl md:text-5xl font-bold text-white text-center mb-4"
      >
        {selectedTopic.teach.text}
      </motion.h2>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-xl text-white/80 text-center max-w-lg mb-8"
      >
        {selectedTopic.teach.description}
      </motion.p>

      {/* Next Button */}
      <motion.button
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          playSound('click');
          setStage('quiz');
        }}
        className="game-button bg-gradient-to-r from-yellow-400 to-orange-500 text-white flex items-center gap-3"
      >
        <span>Let's Play!</span>
        <ArrowRight className="w-6 h-6" />
      </motion.button>
    </motion.div>
  );

  // Quiz View
  const QuizView = () => (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="h-full flex flex-col items-center justify-center px-4"
    >
      {/* Question */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-8"
      >
        <div className="flex items-center justify-center gap-2 mb-4">
          <Zap className="w-8 h-8 text-yellow-400" />
          <span className="text-yellow-400 font-bold text-xl">QUIZ TIME!</span>
          <Zap className="w-8 h-8 text-yellow-400" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          {selectedTopic.quiz.question}
        </h2>
      </motion.div>

      {/* Options */}
      <div className="grid grid-cols-3 gap-4 md:gap-6 max-w-3xl w-full">
        {selectedTopic.quiz.options.map((option, index) => (
          <motion.button
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            whileHover={{ scale: showingFeedback ? 1 : 1.05 }}
            whileTap={{ scale: showingFeedback ? 1 : 0.95 }}
            onClick={() => handleAnswer(option, index)}
            disabled={showingFeedback}
            className={`quiz-option bg-white aspect-square ${
              selectedAnswer === index 
                ? isCorrect 
                  ? 'correct' 
                  : 'wrong shake'
                : ''
            }`}
          >
            <img 
              src={option.image}
              alt={option.label}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = `https://placehold.co/200x200/e2e8f0/64748b?text=${option.label}`;
              }}
            />
            <div className="absolute bottom-0 left-0 right-0 bg-black/50 backdrop-blur-sm py-2">
              <span className="text-white font-bold">{option.label}</span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Feedback */}
      <AnimatePresence>
        {selectedAnswer !== null && !isCorrect && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-6 text-center"
          >
            <p className="text-2xl text-white font-bold">
              Oops! Try again! 💪
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );

  // Reward View
  const RewardView = () => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="h-full flex flex-col items-center justify-center px-4"
    >
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', damping: 10, stiffness: 100 }}
        className="reward-star mb-6"
      >
        ⭐
      </motion.div>

      <motion.h2
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-4xl md:text-5xl font-bold text-white text-center mb-4"
      >
        Amazing! 🎉
      </motion.h2>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-2xl text-white/80 text-center mb-8"
      >
        You earned a star for learning about {selectedTopic.title}!
      </motion.p>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex gap-4"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            playSound('click');
            setStage('select');
            setSelectedTopic(null);
          }}
          className="game-button bg-gradient-to-r from-green-400 to-emerald-500 text-white flex items-center gap-2"
        >
          <Trophy className="w-6 h-6" />
          <span>More Lessons!</span>
        </motion.button>
      </motion.div>

      {/* Floating stars background */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-yellow-300"
          initial={{ 
            x: Math.random() * window.innerWidth - window.innerWidth / 2,
            y: window.innerHeight,
            opacity: 0
          }}
          animate={{ 
            y: -window.innerHeight,
            opacity: [0, 1, 1, 0],
            rotate: 360
          }}
          transition={{ 
            duration: 3 + Math.random() * 2,
            delay: Math.random() * 2,
            repeat: Infinity
          }}
          style={{ fontSize: 20 + Math.random() * 20 }}
        >
          ✨
        </motion.div>
      ))}
    </motion.div>
  );

  return (
    <AnimatePresence>
      <motion.div
        variants={overlayVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
        className="fixed inset-0 z-50 modal-overlay flex items-center justify-center p-4"
        onClick={(e) => e.target === e.currentTarget && stage === 'select' && onClose()}
      >
        <motion.div
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className={`w-full max-w-4xl h-[90vh] max-h-[800px] rounded-3xl overflow-hidden bg-gradient-to-br ${island.color} relative`}
          style={{ boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}
        >
          {/* Close Button */}
          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              if (stage === 'select') {
                onClose();
              } else {
                setStage('select');
                setSelectedTopic(null);
                setSelectedAnswer(null);
                setIsCorrect(null);
              }
            }}
            className="absolute top-4 right-4 z-10 bg-white/20 backdrop-blur-sm rounded-full p-3 text-white hover:bg-white/30 transition-colors"
          >
            {stage === 'select' ? <X className="w-6 h-6" /> : <ChevronLeft className="w-6 h-6" />}
          </motion.button>

          {/* Content */}
          <div className="h-full p-6 pt-16">
            <AnimatePresence mode="wait">
              {stage === 'select' && <TopicSelectView key="select" />}
              {stage === 'teach' && <TeachView key="teach" />}
              {stage === 'quiz' && <QuizView key="quiz" />}
              {stage === 'reward' && <RewardView key="reward" />}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default LessonModal;
