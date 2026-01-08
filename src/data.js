// =========================================
// PUBERTY BUDDY - THE HERO'S MAP DATA
// Complete Asset Mapping with All Images
// =========================================

export const islands = [
  {
    id: 'emotions',
    name: 'The Forest of Feelings',
    emoji: '🌲',
    description: 'Learn to recognize emotions!',
    color: 'from-emerald-400 to-green-600',
    bgColor: 'bg-emerald-500',
    shadowColor: 'shadow-emerald-600/50',
    glowColor: 'shadow-emerald-400/60',
    position: { x: 15, y: 20 },
    icon: 'trees',
    topics: [
      {
        id: 'happy',
        title: 'Happy',
        teach: {
          image: '/images/Screenshot_20260108_233847_Gallery.jpg',
          text: 'This is HAPPY! 😊',
          description: 'When we feel happy, we smile big and feel warm inside! Happiness is a wonderful feeling!'
        },
        quiz: {
          question: 'Click the HAPPY face!',
          options: [
            { image: '/images/Screenshot_20260108_233847_Gallery.jpg', correct: true, label: 'Happy' },
            { image: '/images/Screenshot_20260108_233823_Gallery.jpg', correct: false, label: 'Sad' },
            { image: '/images/Screenshot_20260108_233740_Gallery.jpg', correct: false, label: 'Angry' }
          ]
        }
      },
      {
        id: 'sad',
        title: 'Sad',
        teach: {
          image: '/images/Screenshot_20260108_233823_Gallery.jpg',
          text: 'This is SAD 😢',
          description: 'When we feel sad, we might frown or cry. It\'s okay to feel sad sometimes - everyone does!'
        },
        quiz: {
          question: 'Click the SAD face!',
          options: [
            { image: '/images/Screenshot_20260108_233847_Gallery.jpg', correct: false, label: 'Happy' },
            { image: '/images/Screenshot_20260108_233823_Gallery.jpg', correct: true, label: 'Sad' },
            { image: '/images/Screenshot_20260108_233722_Gallery.jpg', correct: false, label: 'Calm' }
          ]
        }
      },
      {
        id: 'angry',
        title: 'Angry',
        teach: {
          image: '/images/Screenshot_20260108_233740_Gallery.jpg',
          text: 'This is ANGRY 😠',
          description: 'When we feel angry, our face might turn red and we feel hot inside. Take deep breaths to calm down!'
        },
        quiz: {
          question: 'Click the ANGRY face!',
          options: [
            { image: '/images/Screenshot_20260108_233740_Gallery.jpg', correct: true, label: 'Angry' },
            { image: '/images/Screenshot_20260108_233847_Gallery.jpg', correct: false, label: 'Happy' },
            { image: '/images/Screenshot_20260108_233926_Gallery.jpg', correct: false, label: 'Shy' }
          ]
        }
      },
      {
        id: 'calm',
        title: 'Calm',
        teach: {
          image: '/images/Screenshot_20260108_233722_Gallery.jpg',
          text: 'This is CALM 😌',
          description: 'When we feel calm, we are relaxed and peaceful. Our body feels good and our mind is quiet.'
        },
        quiz: {
          question: 'Click the CALM face!',
          options: [
            { image: '/images/Screenshot_20260108_233904_Gallery.jpg', correct: false, label: 'Worried' },
            { image: '/images/Screenshot_20260108_233722_Gallery.jpg', correct: true, label: 'Calm' },
            { image: '/images/Screenshot_20260108_234007_Gallery.jpg', correct: false, label: 'Shocked' }
          ]
        }
      },
      {
        id: 'tired',
        title: 'Tired',
        teach: {
          image: '/images/Screenshot_20260108_233946_Gallery.jpg',
          text: 'This is TIRED 😫',
          description: 'When we feel tired, our body is telling us we need rest. It\'s important to listen to your body!'
        },
        quiz: {
          question: 'Click the TIRED face!',
          options: [
            { image: '/images/Screenshot_20260108_233946_Gallery.jpg', correct: true, label: 'Tired' },
            { image: '/images/Screenshot_20260108_233759_Gallery.jpg', correct: false, label: 'Sleepy' },
            { image: '/images/Screenshot_20260108_233847_Gallery.jpg', correct: false, label: 'Happy' }
          ]
        }
      },
      {
        id: 'sleepy',
        title: 'Sleepy',
        teach: {
          image: '/images/Screenshot_20260108_233759_Gallery.jpg',
          text: 'This is SLEEPY 💤',
          description: 'When we feel sleepy, we yawn and our eyes want to close. Time to get some good sleep!'
        },
        quiz: {
          question: 'Click the SLEEPY face!',
          options: [
            { image: '/images/Screenshot_20260108_233759_Gallery.jpg', correct: true, label: 'Sleepy' },
            { image: '/images/Screenshot_20260108_233946_Gallery.jpg', correct: false, label: 'Tired' },
            { image: '/images/Screenshot_20260108_233722_Gallery.jpg', correct: false, label: 'Calm' }
          ]
        }
      },
      {
        id: 'shy',
        title: 'Shy',
        teach: {
          image: '/images/Screenshot_20260108_233926_Gallery.jpg',
          text: 'This is SHY 🙈',
          description: 'When we feel shy, our cheeks might turn pink and we feel nervous. It\'s normal during puberty!'
        },
        quiz: {
          question: 'Click the SHY face!',
          options: [
            { image: '/images/Screenshot_20260108_233926_Gallery.jpg', correct: true, label: 'Shy' },
            { image: '/images/Screenshot_20260108_233722_Gallery.jpg', correct: false, label: 'Calm' },
            { image: '/images/Screenshot_20260108_233904_Gallery.jpg', correct: false, label: 'Worried' }
          ]
        }
      },
      {
        id: 'shocked',
        title: 'Shocked',
        teach: {
          image: '/images/Screenshot_20260108_234007_Gallery.jpg',
          text: 'This is SHOCKED 😲',
          description: 'When we feel shocked, our eyes go wide! Something surprising happened. Changes can be surprising!'
        },
        quiz: {
          question: 'Click the SHOCKED face!',
          options: [
            { image: '/images/Screenshot_20260108_233740_Gallery.jpg', correct: false, label: 'Angry' },
            { image: '/images/Screenshot_20260108_234007_Gallery.jpg', correct: true, label: 'Shocked' },
            { image: '/images/Screenshot_20260108_233946_Gallery.jpg', correct: false, label: 'Tired' }
          ]
        }
      },
      {
        id: 'worried',
        title: 'Worried',
        teach: {
          image: '/images/Screenshot_20260108_233904_Gallery.jpg',
          text: 'This is WORRIED 😟',
          description: 'When we feel worried, we think about things that might go wrong. Talk to someone you trust!'
        },
        quiz: {
          question: 'Click the WORRIED face!',
          options: [
            { image: '/images/Screenshot_20260108_233823_Gallery.jpg', correct: false, label: 'Sad' },
            { image: '/images/Screenshot_20260108_233759_Gallery.jpg', correct: false, label: 'Sleepy' },
            { image: '/images/Screenshot_20260108_233904_Gallery.jpg', correct: true, label: 'Worried' }
          ]
        }
      }
    ]
  },
  {
    id: 'hygiene',
    name: 'The Sparkling Falls',
    emoji: '💧',
    description: 'Keep your body clean and healthy!',
    color: 'from-cyan-400 to-blue-500',
    bgColor: 'bg-cyan-500',
    shadowColor: 'shadow-cyan-600/50',
    glowColor: 'shadow-cyan-400/60',
    position: { x: 55, y: 35 },
    icon: 'droplets',
    topics: [
      {
        id: 'deodorant',
        title: 'Deodorant',
        teach: {
          image: '/images/DeodarantUse.jpg',
          text: 'Use DEODORANT! 🧴',
          description: 'During puberty, your body sweats more. Put deodorant under your arms every morning to smell fresh!'
        },
        quiz: {
          question: 'What helps you smell fresh?',
          options: [
            { image: '/images/DeodarantUse.jpg', correct: true, label: 'Deodorant' },
            { image: '/images/f88f9062a3edc3cf74bcd2184269aa0d.jpg', correct: false, label: 'Fast Food' },
            { image: '/images/Exercise gif.gif', correct: false, label: 'Exercise' }
          ]
        }
      },
      {
        id: 'exercise',
        title: 'Exercise',
        teach: {
          image: '/images/Exercise gif.gif',
          text: 'Let\'s EXERCISE! 💪',
          description: 'Moving your body makes you strong and happy! Exercise helps your muscles grow and keeps you healthy!'
        },
        quiz: {
          question: 'Click the picture showing EXERCISE!',
          options: [
            { image: '/images/c1e10dec70d2ac1abc48cc0f70b5d25a.jpg', correct: false, label: 'Sleeping' },
            { image: '/images/Exercise gif.gif', correct: true, label: 'Exercise' },
            { image: '/images/beacab0300882784e1d97eb56393125f.jpg', correct: false, label: 'Food' }
          ]
        }
      },
      {
        id: 'healthy-food',
        title: 'Healthy Eating',
        teach: {
          image: '/images/beacab0300882784e1d97eb56393125f.jpg',
          text: 'Eat HEALTHY! 🥗',
          description: 'A balanced plate has vegetables, protein, and grains. Eating healthy helps your body grow strong!'
        },
        quiz: {
          question: 'Click the HEALTHY food!',
          options: [
            { image: '/images/f88f9062a3edc3cf74bcd2184269aa0d.jpg', correct: false, label: 'Sometimes Food' },
            { image: '/images/beacab0300882784e1d97eb56393125f.jpg', correct: true, label: 'Healthy Plate' },
            { image: '/images/9775da3c2a4161a31f942e557f542796.jpg', correct: false, label: 'Snacks' }
          ]
        }
      },
      {
        id: 'sometimes-food',
        title: 'Sometimes Food',
        teach: {
          image: '/images/f88f9062a3edc3cf74bcd2184269aa0d.jpg',
          text: 'Sometimes Food 🍔',
          description: 'Burgers, fries, and soda are "sometimes foods" - they\'re okay as a treat, but not every day!'
        },
        quiz: {
          question: 'Which is a "SOMETIMES" food?',
          options: [
            { image: '/images/beacab0300882784e1d97eb56393125f.jpg', correct: false, label: 'Healthy Plate' },
            { image: '/images/5b6a07949f03f5e67ed3a1b98ded2755.jpg', correct: false, label: 'Vegetables' },
            { image: '/images/f88f9062a3edc3cf74bcd2184269aa0d.jpg', correct: true, label: 'Fast Food' }
          ]
        }
      },
      {
        id: 'vegetables',
        title: 'Vegetables',
        teach: {
          image: '/images/5b6a07949f03f5e67ed3a1b98ded2755.jpg',
          text: 'Eat your VEGGIES! 🥦',
          description: 'Vegetables give you superpowers! Carrots, broccoli, and corn help your body grow and fight germs!'
        },
        quiz: {
          question: 'Click the VEGETABLES!',
          options: [
            { image: '/images/5b6a07949f03f5e67ed3a1b98ded2755.jpg', correct: true, label: 'Vegetables' },
            { image: '/images/9775da3c2a4161a31f942e557f542796.jpg', correct: false, label: 'Snacks' },
            { image: '/images/f88f9062a3edc3cf74bcd2184269aa0d.jpg', correct: false, label: 'Fast Food' }
          ]
        }
      },
      {
        id: 'good-manners',
        title: 'Eating Well',
        teach: {
          image: '/images/fe8a316ac3d16987fa5bf71283d3154c.jpg',
          text: 'Eat at the Table! 🍽️',
          description: 'Eating at a table with good manners is important. Sit nicely and enjoy your healthy meal!'
        },
        quiz: {
          question: 'Click the picture showing GOOD eating habits!',
          options: [
            { image: '/images/fe8a316ac3d16987fa5bf71283d3154c.jpg', correct: true, label: 'At the Table' },
            { image: '/images/f88f9062a3edc3cf74bcd2184269aa0d.jpg', correct: false, label: 'Fast Food' },
            { image: '/images/9775da3c2a4161a31f942e557f542796.jpg', correct: false, label: 'Snacks' }
          ]
        }
      },
      {
        id: 'nap-time',
        title: 'Nap Time',
        teach: {
          image: '/images/c1e10dec70d2ac1abc48cc0f70b5d25a.jpg',
          text: 'Rest is Important! 😴',
          description: 'When you feel tired during the day, a short nap can help you feel better and have more energy!'
        },
        quiz: {
          question: 'Click the picture showing NAP time!',
          options: [
            { image: '/images/Exercise gif.gif', correct: false, label: 'Exercise' },
            { image: '/images/c1e10dec70d2ac1abc48cc0f70b5d25a.jpg', correct: true, label: 'Nap Time' },
            { image: '/images/DeodarantUse.jpg', correct: false, label: 'Hygiene' }
          ]
        }
      },
      {
        id: 'bedtime',
        title: 'Bedtime',
        teach: {
          image: '/images/9be86e95b8871a4e5f1609045f9dcd62.jpg',
          text: 'Sleep Well at Night! 🌙',
          description: 'Going to bed early helps your body grow! Aim for 8-10 hours of sleep every night.'
        },
        quiz: {
          question: 'Click the picture showing BEDTIME!',
          options: [
            { image: '/images/c1e10dec70d2ac1abc48cc0f70b5d25a.jpg', correct: false, label: 'Nap' },
            { image: '/images/9be86e95b8871a4e5f1609045f9dcd62.jpg', correct: true, label: 'Bedtime' },
            { image: '/images/Exercise gif.gif', correct: false, label: 'Exercise' }
          ]
        }
      }
    ]
  },
  {
    id: 'confidence',
    name: "The Hero's Castle",
    emoji: '🏰',
    description: 'Believe in yourself!',
    color: 'from-purple-400 to-violet-600',
    bgColor: 'bg-purple-500',
    shadowColor: 'shadow-purple-600/50',
    glowColor: 'shadow-purple-400/60',
    position: { x: 35, y: 60 },
    icon: 'castle',
    topics: [
      {
        id: 'morning-salute',
        title: 'Morning Greeting',
        teach: {
          image: '/images/IMG-20260108-WA0001.jpg',
          text: 'Good Morning, Hero! 🌅',
          description: 'Start your day by looking in the mirror and greeting yourself with a smile. You are amazing!'
        },
        quiz: {
          question: 'Click the picture showing a MORNING greeting!',
          options: [
            { image: '/images/IMG-20260108-WA0001.jpg', correct: true, label: 'Morning Salute' },
            { image: '/images/IMG-20260108-WA0010.jpg', correct: false, label: 'Self Love' },
            { image: '/images/IMG-20260108-WA0004.jpg', correct: false, label: 'Inner Hero' }
          ]
        }
      },
      {
        id: 'joyful-reflection',
        title: 'Joyful Reflection',
        teach: {
          image: '/images/IMG-20260108-WA0002.jpg',
          text: 'Love What You See! 😄',
          description: 'When you look in the mirror, celebrate yourself! Clap and smile - you are wonderful!'
        },
        quiz: {
          question: 'Click the picture showing JOYFUL reflection!',
          options: [
            { image: '/images/IMG-20260108-WA0001.jpg', correct: false, label: 'Salute' },
            { image: '/images/IMG-20260108-WA0002.jpg', correct: true, label: 'Joyful' },
            { image: '/images/IMG-20260108-WA0006.jpg', correct: false, label: 'Future' }
          ]
        }
      },
      {
        id: 'inner-hero',
        title: 'Inner Hero',
        teach: {
          image: '/images/IMG-20260108-WA0004.jpg',
          text: 'You are a SUPERHERO! 🦸',
          description: 'There is a hero inside you! You have special powers and strengths that make you unique!'
        },
        quiz: {
          question: 'Click the INNER HERO picture!',
          options: [
            { image: '/images/IMG-20260108-WA0004.jpg', correct: true, label: 'Inner Hero' },
            { image: '/images/IMG-20260108-WA0005.jpg', correct: false, label: 'Champion' },
            { image: '/images/IMG-20260108-WA0007.jpg', correct: false, label: 'Mountain' }
          ]
        }
      },
      {
        id: 'champion',
        title: 'Be a Champion',
        teach: {
          image: '/images/IMG-20260108-WA0005.jpg',
          text: 'You Can WIN! 🏆',
          description: 'Imagine yourself succeeding! When you believe in yourself, you can achieve great things!'
        },
        quiz: {
          question: 'Click the CHAMPION picture!',
          options: [
            { image: '/images/IMG-20260108-WA0004.jpg', correct: false, label: 'Superhero' },
            { image: '/images/IMG-20260108-WA0005.jpg', correct: true, label: 'Champion' },
            { image: '/images/IMG-20260108-WA0008.jpg', correct: false, label: 'Trophy' }
          ]
        }
      },
      {
        id: 'future-dreams',
        title: 'Future Dreams',
        teach: {
          image: '/images/IMG-20260108-WA0006.jpg',
          text: 'Dream BIG! 👩‍⚕️',
          description: 'You can be anything you want! A doctor, a teacher, an artist - your dreams can come true!'
        },
        quiz: {
          question: 'Click the picture about FUTURE dreams!',
          options: [
            { image: '/images/IMG-20260108-WA0011.jpg', correct: false, label: 'Power Cards' },
            { image: '/images/IMG-20260108-WA0006.jpg', correct: true, label: 'Future Doctor' },
            { image: '/images/IMG-20260108-WA0010.jpg', correct: false, label: 'Self Love' }
          ]
        }
      },
      {
        id: 'courage',
        title: 'Be Brave',
        teach: {
          image: '/images/IMG-20260108-WA0007.jpg',
          text: 'You Can Do ANYTHING! 🏔️',
          description: 'Be brave like a superhero on a mountain! You can overcome any challenge in your life!'
        },
        quiz: {
          question: 'Click the BRAVE hero!',
          options: [
            { image: '/images/IMG-20260108-WA0001.jpg', correct: false, label: 'Salute' },
            { image: '/images/IMG-20260108-WA0010.jpg', correct: false, label: 'Love' },
            { image: '/images/IMG-20260108-WA0007.jpg', correct: true, label: 'Brave Hero' }
          ]
        }
      },
      {
        id: 'girl-champion',
        title: 'Girl Power',
        teach: {
          image: '/images/IMG-20260108-WA0008.jpg',
          text: 'Girls Can WIN Too! 🏆',
          description: 'Girls are champions too! Imagine yourself holding a trophy - you can achieve anything!'
        },
        quiz: {
          question: 'Click the GIRL CHAMPION!',
          options: [
            { image: '/images/IMG-20260108-WA0008.jpg', correct: true, label: 'Girl Champion' },
            { image: '/images/IMG-20260108-WA0005.jpg', correct: false, label: 'Boy Champion' },
            { image: '/images/IMG-20260108-WA0002.jpg', correct: false, label: 'Joyful' }
          ]
        }
      },
      {
        id: 'self-love',
        title: 'Self Love',
        teach: {
          image: '/images/IMG-20260108-WA0010.jpg',
          text: 'Love YOURSELF! 💖',
          description: 'You are special and amazing just the way you are! Look in the mirror and give yourself love!'
        },
        quiz: {
          question: 'Click the picture about SELF LOVE!',
          options: [
            { image: '/images/IMG-20260108-WA0010.jpg', correct: true, label: 'Self Love' },
            { image: '/images/IMG-20260108-WA0004.jpg', correct: false, label: 'Hero' },
            { image: '/images/IMG-20260108-WA0011.jpg', correct: false, label: 'Cards' }
          ]
        }
      },
      {
        id: 'power-cards',
        title: 'Power Feelings',
        teach: {
          image: '/images/IMG-20260108-WA0011.jpg',
          text: 'Feel Your Power! ⚡',
          description: 'Happy, Enough, Strong, Positive - these are power feelings! Which one are you feeling today?'
        },
        quiz: {
          question: 'Click the POWER CARDS!',
          options: [
            { image: '/images/IMG-20260108-WA0004.jpg', correct: false, label: 'Superman' },
            { image: '/images/IMG-20260108-WA0011.jpg', correct: true, label: 'Power Cards' },
            { image: '/images/IMG-20260108-WA0010.jpg', correct: false, label: 'Heart' }
          ]
        }
      },
      {
        id: 'affirmations',
        title: 'Positive Words',
        teach: {
          image: '/images/IMG-20260108-WA0012.jpg',
          text: 'Say Nice Things! 🌟',
          description: '"I am brave", "I am kind", "I am smart" - say these words every day. Positive words make you strong!'
        },
        quiz: {
          question: 'Click the AFFIRMATIONS picture!',
          options: [
            { image: '/images/IMG-20260108-WA0011.jpg', correct: false, label: 'Power Cards' },
            { image: '/images/IMG-20260108-WA0012.jpg', correct: true, label: 'Affirmations' },
            { image: '/images/IMG-20260108-WA0001.jpg', correct: false, label: 'Salute' }
          ]
        }
      }
    ]
  }
];

// Sound effects URLs (using free sounds)
export const sounds = {
  correct: 'https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3',
  wrong: 'https://assets.mixkit.co/active_storage/sfx/2003/2003-preview.mp3',
  complete: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3',
  click: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3'
};

// Image assets reference (all images should be placed in /public/images/)
export const imageAssets = {
  // Module 1: Emotions
  emotions: {
    tired: 'Screenshot_20260108_233946_Gallery.jpg',
    sleepy: 'Screenshot_20260108_233759_Gallery.jpg',
    sad: 'Screenshot_20260108_233823_Gallery.jpg',
    shy: 'Screenshot_20260108_233926_Gallery.jpg',
    shocked: 'Screenshot_20260108_234007_Gallery.jpg',
    worried: 'Screenshot_20260108_233904_Gallery.jpg',
    calm: 'Screenshot_20260108_233722_Gallery.jpg',
    happy: 'Screenshot_20260108_233847_Gallery.jpg',
    angry: 'Screenshot_20260108_233740_Gallery.jpg'
  },
  // Module 2: Hygiene & Health
  hygiene: {
    deodorant: 'DeodarantUse.jpg',
    exercise: 'Exercise gif.gif',
    healthyPlate: 'beacab0300882784e1d97eb56393125f.jpg',
    treatFood: 'f88f9062a3edc3cf74bcd2184269aa0d.jpg',
    snacks: '9775da3c2a4161a31f942e557f542796.jpg',
    vegetables: '5b6a07949f03f5e67ed3a1b98ded2755.jpg',
    eatingHabits: 'fe8a316ac3d16987fa5bf71283d3154c.jpg',
    readyToEat: '3e8d166c0b097476fe2960fee4c8269c.jpg',
    freshHarvest: '1dfe618f9e292ea130ef1fe95067d67b.jpg',
    napTime: 'c1e10dec70d2ac1abc48cc0f70b5d25a.jpg',
    nightSleep: '9be86e95b8871a4e5f1609045f9dcd62.jpg'
  },
  // Module 3: Confidence
  confidence: {
    morningSalute: 'IMG-20260108-WA0001.jpg',
    joyfulReflection: 'IMG-20260108-WA0002.jpg',
    innerHero: 'IMG-20260108-WA0004.jpg',
    boyChampion: 'IMG-20260108-WA0005.jpg',
    futureDoctor: 'IMG-20260108-WA0006.jpg',
    braveHero: 'IMG-20260108-WA0007.jpg',
    girlChampion: 'IMG-20260108-WA0008.jpg',
    selfLove: 'IMG-20260108-WA0010.jpg',
    powerCards: 'IMG-20260108-WA0011.jpg',
    affirmations: 'IMG-20260108-WA0012.jpg'
  }
};
