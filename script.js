// ==========================================
// 1. UI ELEMENTS & UPDATED FLATTERY ARRAYS
// ==========================================
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const questionScreen = document.getElementById('question-screen');
const stepPlace = document.getElementById('step-place');
const stepFood = document.getElementById('step-food');
const stepDate = document.getElementById('step-date');
const finalScreen = document.getElementById('final-screen');

const nextToFoodBtn = document.getElementById('next-to-food-btn');
const nextToDateBtn = document.getElementById('next-to-date-btn');
const submitBtn = document.getElementById('submit-plan-btn');

// Using 'let' so JavaScript is allowed to delete items as she plays
let phrases = [
    "You look way too stunning tonight to say no! ✨",
    "Come on, my day is always 10x better with you! 😊",
    "A gorgeous girl like you deserves an amazing date night! 🌹",
    "I love how stubborn you are, but try the green button! 😉",
    "Don't deny us the best date of the year! 🫣",
    "You're blushing, I can see it from here! 🥰"
];

const sweetEmojis = ["💖", "✨", "🥰", "👑", "🌹", "🫶"];

// ==========================================
// 2. RUNAWAY NO BUTTON LOGIC (WITH SPLICE)
// ==========================================
noBtn.addEventListener('mouseover', () => {
    // Teleport the button coordinates
    const x = Math.floor(Math.random() * (window.innerWidth - 120));
    const y = Math.floor(Math.random() * (window.innerHeight - 80));
    noBtn.style.position = 'absolute';
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';

    const guiltTripText = document.getElementById('guilt-trip');
    let chosenPhrase = "";

    // If there are still unique phrases left in our pool
    if (phrases.length > 0) {
        // Pick a random index location
        const randomIndex = Math.floor(Math.random() * phrases.length);
        
        // Pull the phrase out of the array completely so it cannot repeat
        chosenPhrase = phrases.splice(randomIndex, 1)[0];
    } else {
        // Fallback message once she has successfully seen every single flattery line
        chosenPhrase = "Okay, you've dodged me enough! Time to say yes! 🏹";
    }

    // Pick a random sweet emoji sticker
    const randomEmoji = sweetEmojis[Math.floor(Math.random() * sweetEmojis.length)];

    // Target the smaller paragraph subtitle without touching the main heading
    guiltTripText.innerHTML = `${chosenPhrase} <span style="font-size: 1.5rem; display: block; margin-top: 5px;">${randomEmoji}</span>`;
});

// ==========================================
// 3. STEPPED PAGE TRANSITIONS 
// ==========================================
yesBtn.addEventListener('click', () => {
    questionScreen.style.display = 'none';
    stepPlace.style.display = 'block';
});

nextToFoodBtn.addEventListener('click', () => {
    stepPlace.style.display = 'none';
    stepFood.style.display = 'block';
});

nextToDateBtn.addEventListener('click', () => {
    stepFood.style.display = 'none';
    stepDate.style.display = 'block';
});

submitBtn.addEventListener('click', () => {
    const food = document.getElementById('food-choice').value;
    const place = document.getElementById('place-choice').value;
    const date = document.getElementById('date-choice').value;
    const time = document.getElementById('time-choice').value;

    if (!date || !time) {
        alert('Please pick a date and time so I can match your schedule! 😊');
        return;
    }

    document.getElementById('summary-box').innerHTML = `
        <p><strong>📍 Where:</strong> ${place}</p>
        <p><strong>🍔 Food:</strong> ${food}</p>
        <p><strong>📅 Date:</strong> ${date}</p>
        <p><strong>⏰ Time:</strong> ${time}</p>
    `;

    stepDate.style.display = 'none';
    finalScreen.style.display = 'block';
});


