export interface ReasonItem {
  id: number;
  frontTitle: string;
  backSentence: string;
}

export interface JourneyMilestone {
  id: string;
  title: string;
  date: string;
  summary: string;
  details: string;
  icon: string;
}

export interface OpenWhenNote {
  id: string;
  title: string;
  subtitle: string;
  message: string;
  iconName: string;
}

export interface PromiseItem {
  id: number;
  title: string;
  promise: string;
}

export const SITE_CONTENT = {
  hero: {
    title: "Happy Girlfriend's Day",
    subtitle: "Distance means so little when someone means so much.",
    buttonText: "Open My Heart",
    targetDate: "August 1st • Long Distance Edition",
  },

  ldrTracker: {
    yourLocation: "My Side of the World",
    herLocation: "Your Side of the World",
    distanceSubtitle: "Miles apart, but sharing the exact same moon and stars ✨",
  },

  favoritePerson: {
    heading: "To My Favorite Person",
    messageParagraph1: "Even with miles separating us, there isn't a single day where you aren't the first thing on my mind when I wake up and the last thought before I fall asleep. Distance is tough, but loving you is the easiest thing I have ever done.",
    messageParagraph2: "First, I want to say from the bottom of my heart: I am so deeply sorry for acting like an asshole today. You deserve endless gentleness, patience, and warmth, and I hate that I disappointed you. Thank you for your grace and for continuing to be my favorite person in the entire world.",
    signature: "Forever & Always yours ♡",
  },

  reasons: [
    { id: 1, frontTitle: "Your Radiant Smile", backSentence: "It brightens even my darkest days whenever I see photos of you." },
    { id: 2, frontTitle: "Your Gentle Forgiveness", backSentence: "The patience and grace you show me when I slip up." },
    { id: 3, frontTitle: "Your Heartfelt Laugh", backSentence: "My absolute favorite sound in the whole universe." },
    { id: 4, frontTitle: "How You Care", backSentence: "Checking up on me and remembering every small detail of my day." },
    { id: 5, frontTitle: "Your Calming Voice", backSentence: "Listening to you talk instantly melts away all my stress." },
    { id: 6, frontTitle: "Your Sparkling Eyes", backSentence: "They reflect so much warmth, intelligence, and sweet mischief." },
    { id: 7, frontTitle: "Our Late Night Texts", backSentence: "Talking into the late hours and sharing secret dreams." },
    { id: 8, frontTitle: "Your Passion & Dreams", backSentence: "Watching you chase your goals inspires me to be better every day." },
    { id: 9, frontTitle: "Your Cute Good Morning Texts", backSentence: "Waking up to your messages makes every morning feel special." },
    { id: 10, frontTitle: "Your Sense of Humor", backSentence: "Sending silly memes back and forth and laughing uncontrollably." },
    { id: 11, frontTitle: "Your Quiet Strength", backSentence: "Handling the distance with so much maturity and poise." },
    { id: 12, frontTitle: "How You Support Me", backSentence: "Being my biggest cheerleader no matter how far away you are." },
    { id: 13, frontTitle: "Your Sweet Surprises", backSentence: "Sending random cute texts just to remind me I am loved." },
    { id: 14, frontTitle: "Your Infinite Patience", backSentence: "Listening with an open heart and helping me become a better partner." },
    { id: 15, frontTitle: "Your Generous Soul", backSentence: "You give love so freely and make me feel like the luckiest person." },
    { id: 16, frontTitle: "Our Inside Jokes", backSentence: "Secrets and funny references only the two of us understand." },
    { id: 17, frontTitle: "Your Thoughtful Gestures", backSentence: "The way you remember things I mentioned weeks ago." },
    { id: 18, frontTitle: "How You Comfort Me", backSentence: "Knowing exactly what to say to make me feel safe." },
    { id: 19, frontTitle: "Your Honest Heart", backSentence: "With you, I can be 100% my authentic self." },
    { id: 20, frontTitle: "Your Cute Reactions", backSentence: "The adorable way you get excited about little things." },
    { id: 21, frontTitle: "Our Shared Future", backSentence: "Dreaming about the day we won't ever have to say goodbye." },
    { id: 22, frontTitle: "Your Warmth", backSentence: "You make every message feel like a warm physical hug." },
    { id: 23, frontTitle: "Your Devotion", backSentence: "Proving every day that distance is just a test of how strong love can be." },
    { id: 24, frontTitle: "How You Light Up My Day", backSentence: "A simple notification from you changes my entire mood." },
    { id: 25, frontTitle: "Your Pure Love", backSentence: "Loving me unconditionally, even when I'm flawed." },
    { id: 26, frontTitle: "Our Virtual Date Nights", backSentence: "Sharing meals, watching shows together, and staying connected." },
    { id: 27, frontTitle: "Your Romantic Soul", backSentence: "Making our distance feel like a beautiful love story." },
    { id: 28, frontTitle: "Your Sweet Goodnights", backSentence: "Ending every day knowing I am loved by the most amazing girl." },
    { id: 29, frontTitle: "The Way You Say My Name", backSentence: "It sounds sweeter coming from your lips than anywhere else." },
    { id: 30, frontTitle: "Simply Being You", backSentence: "Because you are my soulmate, my best friend, and my whole heart." },
  ] as ReasonItem[],

  journey: [
    {
      id: "j-1",
      title: "The First Hello",
      date: "The Spark",
      summary: "When our worlds connected across the distance.",
      details: "A simple conversation that turned into hours of talking, realizing how deeply our souls aligned.",
      icon: "Sparkles",
    },
    {
      id: "j-2",
      title: "Late Night Conversations",
      date: "Endless Talks",
      summary: "Talking until the early morning hours.",
      details: "Texting and sharing our deepest thoughts, secrets, and dreams long after the rest of the world went to sleep.",
      icon: "Heart",
    },
    {
      id: "j-3",
      title: "Counting Days Together",
      date: "Reunion Dreams",
      summary: "Planning every detail of our next trip.",
      details: "Marking calendars, making plans, and holding onto the excitement of our next warm hug.",
      icon: "Compass",
    },
    {
      id: "j-4",
      title: "Forever Chapter",
      date: "August 1st",
      summary: "Celebrating you today and always.",
      details: "A digital sanctuary made just for you to remind you how cherished you are every single day.",
      icon: "Crown",
    },
  ] as JourneyMilestone[],

  music: {
    title: "Belong Together",
    artist: "Mark Ambor",
    // Local audio file placed in public/belong-together.mp3 or public/audio.mp3
    audioSrc: "/audio.mp3",
  },

  letter: {
    salutation: "My Dearest,",
    paragraphs: [
      "I sat down to build this page because words across a screen never feel quite big enough to hold everything I feel for you.",
      "First and most importantly: I am so deeply sorry for being an asshole today. I let my frustration get the better of me, and you were on the receiving end of something you never deserved. You bring nothing but light, kindness, and sweetness into my life, and I hate that I made you feel anything less than adored.",
      "Long distance is hard, but what makes it worth every single mile is the incredible girl waiting on the other end of the line. Thank you for your patience, your grace, and for forgiving me when I stumble.",
      "Happy Girlfriend's Day, my love. We belong together, today and forever.",
    ],
    closing: "With all my love & apologies,",
    signature: "Yours Always ♡",
  },

  openWhen: [
    {
      id: "ow-1",
      title: "Open when you miss me",
      subtitle: "For when the distance feels extra heavy",
      message: "Close your eyes and take a deep breath. Right now, under the exact same sky, I am thinking of you, loving you, and counting down the seconds until I can wrap my arms around you.",
      iconName: "Heart",
    },
    {
      id: "ow-2",
      title: "Open when we had an argument",
      subtitle: "For when things feel off",
      message: "I am so sorry. No matter how silly or frustrating things got, my love for you never wobbled for a second. You are my team, my partner, and I am always ready to listen and hold you close.",
      iconName: "Apology",
    },
    {
      id: "ow-3",
      title: "Open when you can't sleep",
      subtitle: "For quiet, restless nights",
      message: "Put on your favorite blanket, play 'Belong Together' by Mark Ambor on low, and remember that I am wrapping you in a big warm virtual hug right now. Sleep tight, my sweet girl.",
      iconName: "Moon",
    },
    {
      id: "ow-4",
      title: "Open when you need a smile",
      subtitle: "A quick boost of joy",
      message: "Remember that goofy voice note I sent you? Or how I stumbled over my words? You have the sweetest laugh in the world—never let a bad day steal your shine!",
      iconName: "Smile",
    },
  ] as OpenWhenNote[],

  promises: [
    { id: 1, title: "The Reunion Hug", promise: "I promise to hug you for at least 60 seconds straight the moment I see you at the airport." },
    { id: 2, title: "No Distractions", promise: "I promise our first date night together will be 100% phone-free, just looking into your eyes." },
    { id: 3, title: "Breakfast in Bed", promise: "I promise to wake up early and make your favorite coffee and breakfast when we are under one roof." },
    { id: 4, title: "Patience & Growth", promise: "I promise to communicate better, manage my temper, and treat your heart with the delicacy it deserves." },
    { id: 5, title: "Hand Holding", promise: "I promise to interlock fingers with you and never let go while walking through the city." },
  ] as PromiseItem[],

  starCompliments: [
    "You make every single room brighter across the miles.",
    "Your laugh is my absolute favorite sound in the universe.",
    "I am so sorry for acting like an asshole today—you deserve the world.",
    "Your gentleness and patience inspire me to be a better man every day.",
    "Distance is temporary, but my love for you is permanent.",
    "You look breathtaking even in photos with messy hair.",
    "My heart still skips a beat whenever I see your notification pop up.",
    "Thank you for being my safe space when the world feels overwhelming.",
    "I love how your eyes crinkle when you laugh uncontrollably.",
    "You give the absolute best virtual hugs when I need them most.",
    "I am so proud of everything you are becoming and accomplishing.",
    "You make the simplest chat feel like a romantic date.",
    "Your voice is my favorite soothing sound before going to sleep.",
    "Everything is more fun when I am sharing it with you.",
    "I love how thoughtful you are with your words and sweet texts.",
    "You are my best friend and my dream girl all rolled into one.",
    "I cherish every message we share and can't wait until we never have to say goodbye.",
    "Your smile cured every bad day I've ever had.",
    "I love you more today than yesterday, but not as much as tomorrow.",
    "Thank you for forgiving me and holding my hand through everything.",
    "We belong together.",
    "You are remarkably resilient and handle long distance with such grace.",
    "I miss your touch, your scent, and your gentle presence.",
    "You are the best decision I ever made.",
    "Forever and always, it will always be you.",
  ] as string[],

  easterEggs: {
    konamiMessage: "🎉 Secret Unlocked: Distance means nothing! You are 100% the love of my life forever!",
    catMessage: "🐾 Secret Kitten says: 'He is really sorry for today, and he loves you more than words can say!'",
    hiddenDrawerMessage: "P.S. Double click any title for secret love confetti!",
  }
};
