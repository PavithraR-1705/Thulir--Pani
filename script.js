const quotes = [
  "Life is like a camera 📸✨ Focus on the good times, develop from the negatives, and if things don’t work out, take another shot 🔄🌸",
  "Believe in yourself 💪💖 Even when nobody else does, your heart knows the way 🌈💫",
  "Happiness is not something ready-made 😊🏡 It comes from your own actions and little joys 🌻☀️",
  "Chase your dreams 🌟🚀 Even if the path is difficult, every step counts towards your own success 💛🛤️",
  "Be kind to everyone 🤗💛 You never know the battles they are fighting 🌪️🌸",
  "Love yourself first ❤️💖 Only then can you truly give love to others 🌹✨",
  "Keep smiling 😁🌞 Even on tough days, your smile can brighten someone’s world 🌼💫",
  "Life is a journey 🛤️🌿 Enjoy the little moments, they often mean the most 🍃🌺",
  "Stay positive 🌈💛 Bad days are just stepping stones to better ones 🌞🌸",
  "Adventure awaits 🌍🗺️ Don’t be afraid to explore the unknown, magic happens outside your comfort zone ✨🔥",
  "Embrace change 🍂💫 It’s the only way to grow and discover your true self 🌻💛",
  "Don’t let fear hold you back 🦁💪 Courage is doing what scares you anyway 🌟🌸",
  "Life is short 🌸⏳ So laugh often, love deeply, and never regret a single moment ❤️✨",
  "Gratitude makes life beautiful 🙏💛 Appreciate even the smallest blessings 🌿🌞",
  "Follow your heart 💓💫 It always knows the right path, even when your mind doubts 🌈🌼",
  "Every day is a new beginning 🌞🌸 Let go of yesterday and embrace today with joy 💖✨",
  "Success is not final 🏆💪 Failure is not fatal ❌🔥 It’s the courage to continue that counts 🌟💛",
  "Life is better with friends 👫💖 Treasure those who make your heart smile 🌸✨",
  "Don’t compare yourself to others 🌈💛 Your journey is unique, and so is your magic 🌟🌺",
  "Small steps every day 🐾💪 Lead to big results 🌸🚀 Patience is your superpower 💖✨",
  "You are stronger than you think 🦸‍♀️💫 Even storms 🌪️ will pass and make you shine brighter ✨🌻",
  "Let go of negativity 🌬️❌ It weighs you down, make space for love and happiness 💖🌿",
  "Kindness costs nothing 🤗💛 But its impact lasts forever 🌸💫",
  "Dream big 🌟💭 Even if others doubt you, your determination will pave the way 🚀💛",
  "Life is full of surprises 🎁✨ Some may challenge you, others will delight you 🌈🌻",
  "Take care of your mind 🧠💖 It’s the garden where your happiness grows 🌿🌞",
  "Be grateful for today 🙏🌸 Yesterday is history, tomorrow is a mystery 🌈✨",
  "Let your light shine ✨💛 Darkness can’t exist where there’s love and hope 💖🌻",
  "Joy is found in little things ☕🌸 A warm cup, a kind word, a gentle hug 🤗💫",
  "Mistakes are lessons 📖💛 Don’t fear them, they are stepping stones to wisdom 🌟🌿",
  "Be yourself 🌈💖 There’s no one better qualified than you to live your life 🌸✨",
  "Love without limits ❤️💫 True love doesn’t bind, it frees and empowers 🌿🌞",
  "Your smile is your superpower 😁🌸 Use it to brighten the world around you 💖✨",
  "Life is an adventure 🗺️💛 Don’t wait for perfect conditions, create them yourself 🌟🌈",
  "Happiness is contagious 🌞💖 Share it generously and watch it multiply 🌸✨",
  "Stay curious 🤔💫 Knowledge opens doors you didn’t even know existed 🌿🌈",
  "Hope is a little flame 🔥💛 Even in darkness, it guides your way ✨🌸",
  "Believe in magic 🪄🌙 Miracles happen when you least expect them 💖💫",
  "The best is yet to come 🌈💛 Keep moving forward, your story is still being written ✨🌸",
  "Laugh through the tears 😂💖 Life is a mix of rain 🌧️ and sunshine 🌞, enjoy both 🌿✨",
  "Be fearless 🦁🔥 Courage is not the absence of fear, it’s moving forward despite it 💫🌸",
  "Life rewards those who try 🌟💛 Take chances, fall, rise, and repeat 🔄✨",
  "Spread love everywhere ❤️🌸 Even small gestures can change someone’s day 💖🌿",
  "You are enough 💛✨ Never let anyone make you feel less than your worth 💫🌸",
  "Keep your head high 💪🌞 Confidence is silent but powerful 🌿💖",
  "Every sunset 🌅💛 Brings hope for a new dawn 🌞🌸 Life always continues 💫",
  "Music heals 🎶💖 Dance, sing, and let your soul breathe 🌿✨",
  "Patience is strength ⏳💛 Trust the process, good things take time 🌸🌈",
  "Life is a gift 🎁💖 Open it with gratitude and share it with love 🌟✨",
  "Shine in your own way ✨💛 Don’t dim your light to make others comfortable 💖🌿"
];


function generateQuote() {
  let randomIndex = Math.floor(Math.random() * quotes.length);
  let currentQuote = quotes[randomIndex];
  document.getElementById("quote").innerText = currentQuote;
}




