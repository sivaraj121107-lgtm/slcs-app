// ── Data ──────────────────────────────────────────────────────────────────

const TIPS = [
  { icon: '🧘‍♀️', category: 'Mind', text: 'Take 5 minutes to breathe deeply. Inhale for 4 counts, hold for 4, exhale for 6.' },
  { icon: '💧', category: 'Body', text: 'Start your morning with a full glass of water before anything else.' },
  { icon: '📵', category: 'Digital', text: 'Give yourself a 30-minute phone-free window before bed tonight.' },
  { icon: '🌿', category: 'Nature', text: 'Step outside for a short walk — even 10 minutes lifts your mood.' },
  { icon: '📓', category: 'Reflection', text: 'Write down three things you\'re grateful for, no matter how small.' },
  { icon: '🛁', category: 'Body', text: 'Treat yourself to a warm bath or shower with your favorite scent.' },
  { icon: '🎵', category: 'Joy', text: 'Play a song that makes you feel alive and let yourself dance.' },
  { icon: '🌙', category: 'Sleep', text: 'Aim for a consistent bedtime — your body loves a rhythm.' },
  { icon: '🍓', category: 'Nourish', text: 'Eat something colorful today. Your body is worth nourishing.' },
  { icon: '💌', category: 'Connection', text: 'Send a kind message to someone you love — it lifts you both.' },
  { icon: '🎨', category: 'Creativity', text: 'Spend 15 minutes on something creative just for fun, no pressure.' },
  { icon: '🌸', category: 'Self-Love', text: 'Look in the mirror and say one kind thing to yourself today.' },
  { icon: '🧴', category: 'Body', text: 'Moisturize your skin slowly and intentionally — it\'s a small ritual of care.' },
  { icon: '☕', category: 'Pause', text: 'Make your favorite drink and sit with it, no screens, just you.' },
  { icon: '🌬️', category: 'Mind', text: 'Notice one thing you can see, hear, smell, taste, and touch right now.' },
  { icon: '📚', category: 'Growth', text: 'Read a few pages of something that inspires or delights you.' },
];

const QUOTES = [
  { text: 'You yourself, as much as anybody in the entire universe, deserve your love and affection.', author: 'Buddha' },
  { text: 'Owning our story and loving ourselves through that process is the bravest thing we\'ll ever do.', author: 'Brené Brown' },
  { text: 'You are enough. You have enough. You do enough.', author: 'Unknown' },
  { text: 'She remembered who she was and the game changed.', author: 'Lalah Delia' },
  { text: 'The most powerful thing you can do is to be exactly who you are.', author: 'Unknown' },
  { text: 'Rest is not idleness. It is the key to a life well-lived.', author: 'Unknown' },
  { text: 'You don\'t have to earn rest. You don\'t have to earn joy. You are worthy of both.', author: 'Unknown' },
  { text: 'A woman who knows what she brings to the table is not afraid to eat alone.', author: 'Unknown' },
  { text: 'Nourishing yourself in a way that helps you blossom in the direction you want to go is attainable.', author: 'Deborah Day' },
  { text: 'You are not a drop in the ocean. You are the entire ocean in a drop.', author: 'Rumi' },
  { text: 'The most courageous act is still to think for yourself. Aloud.', author: 'Coco Chanel' },
  { text: 'I am not afraid of storms, for I am learning how to sail my ship.', author: 'Louisa May Alcott' },
  { text: 'Above all, be the heroine of your life, not the victim.', author: 'Nora Ephron' },
  { text: 'You are allowed to be both a masterpiece and a work in progress simultaneously.', author: 'Sophia Bush' },
  { text: 'Caring for myself is not self-indulgence, it is self-preservation.', author: 'Audre Lorde' },
  { text: 'She is water. Powerful enough to drown you, soft enough to cleanse you.', author: 'Unknown' },
];

const PROMPTS = [
  'What made you smile today, even briefly?',
  'What is one thing your body did for you today that you\'re grateful for?',
  'Describe a moment this week when you felt truly yourself.',
  'What would you tell your younger self right now?',
  'What does your ideal peaceful morning look like?',
  'What are three words that describe how you want to feel this week?',
  'What is something you\'ve been putting off that you could do just for yourself?',
  'Who in your life makes you feel most seen and why?',
  'What does "enough" mean to you today?',
  'Write about a challenge you overcame that made you stronger.',
  'What boundaries do you want to set or honor this week?',
  'What does your body need more of right now?',
  'Describe your happiest memory from the past month.',
  'What are you learning to let go of?',
  'What does self-love look like for you today?',
];

const MOOD_MESSAGES = {
  radiant: 'You\'re glowing today. Carry that energy with you. 🌟',
  happy:   'Love that for you. Keep smiling. 😊',
  calm:    'Calm is a superpower. Enjoy this peace. 😌',
  tired:   'Rest is productive too. Be gentle with yourself. 💤',
  anxious: 'Take a slow breath. You\'ve handled hard things before. 🤍',
  sad:     'It\'s okay to feel this. You\'re not alone. 💙',
};

// ── State ─────────────────────────────────────────────────────────────────

let currentQuoteIndex = 0;
let currentPromptIndex = 0;
let moodLog = JSON.parse(localStorage.getItem('bloom_moods') || '[]');
let journalEntries = JSON.parse(localStorage.getItem('bloom_journal') || '[]');

// ── Init ──────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  setHeroDate();
  renderTips();
  renderMoodHistory();
  renderJournalList();
  renderQuote();
  renderQuoteGrid();
  renderPrompt();
  bindNav();
  bindMood();
  bindJournal();
  bindQuotes();
  bindTips();
});

// ── Hero Date ─────────────────────────────────────────────────────────────

function setHeroDate() {
  const now = new Date();
  document.getElementById('hero-date').textContent = now.toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
}

// ── Navigation ────────────────────────────────────────────────────────────

function bindNav() {
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.section).classList.add('active');
    });
  });
}

// ── Tips ──────────────────────────────────────────────────────────────────

function getRandomTips(count = 6) {
  const shuffled = [...TIPS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function renderTips() {
  const grid = document.getElementById('tips-grid');
  grid.innerHTML = getRandomTips().map(tip => `
    <div class="tip-card">
      <div class="tip-icon">${tip.icon}</div>
      <div class="tip-category">${tip.category}</div>
      <div class="tip-text">${tip.text}</div>
    </div>
  `).join('');
}

function bindTips() {
  document.getElementById('refresh-tips').addEventListener('click', renderTips);
}

// ── Mood ──────────────────────────────────────────────────────────────────

function bindMood() {
  document.querySelectorAll('.mood-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      const mood = btn.dataset.mood;
      document.getElementById('mood-label').textContent = MOOD_MESSAGES[mood];
      logMood(mood, btn.textContent.trim());
    });
  });
}

function logMood(mood, emoji) {
  const entry = { mood, emoji, time: new Date().toISOString() };
  moodLog.unshift(entry);
  if (moodLog.length > 14) moodLog = moodLog.slice(0, 14);
  localStorage.setItem('bloom_moods', JSON.stringify(moodLog));
  renderMoodHistory();
}

function renderMoodHistory() {
  const container = document.getElementById('mood-history');
  if (!moodLog.length) {
    container.innerHTML = '<p style="color:var(--muted);font-size:.875rem;font-style:italic;">Your mood log will appear here.</p>';
    return;
  }
  container.innerHTML = moodLog.map(entry => {
    const d = new Date(entry.time);
    const timeStr = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
      + ' · ' + d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    return `
      <div class="mood-entry">
        <span class="mood-emoji">${entry.emoji}</span>
        <div class="mood-info">
          <div class="mood-name">${entry.mood}</div>
          <div class="mood-time">${timeStr}</div>
        </div>
      </div>`;
  }).join('');
}

// ── Journal ───────────────────────────────────────────────────────────────

function renderPrompt() {
  document.getElementById('journal-prompt').textContent = PROMPTS[currentPromptIndex];
}

function bindJournal() {
  document.getElementById('new-prompt').addEventListener('click', () => {
    currentPromptIndex = (currentPromptIndex + 1) % PROMPTS.length;
    renderPrompt();
  });

  document.getElementById('save-entry').addEventListener('click', () => {
    const text = document.getElementById('journal-entry').value.trim();
    if (!text) return;
    const entry = { text, date: new Date().toISOString() };
    journalEntries.unshift(entry);
    localStorage.setItem('bloom_journal', JSON.stringify(journalEntries));
    document.getElementById('journal-entry').value = '';
    const status = document.getElementById('save-status');
    status.textContent = 'Saved ✓';
    setTimeout(() => status.textContent = '', 2000);
    renderJournalList();
  });
}

function renderJournalList() {
  const list = document.getElementById('journal-list');
  if (!journalEntries.length) {
    list.innerHTML = '<p style="color:var(--muted);font-size:.875rem;font-style:italic;">Your entries will appear here.</p>';
    return;
  }
  list.innerHTML = journalEntries.map(entry => {
    const d = new Date(entry.date);
    const dateStr = d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    const preview = entry.text.length > 120 ? entry.text.slice(0, 120) + '…' : entry.text;
    return `
      <div class="journal-item">
        <div class="j-date">${dateStr}</div>
        <div class="j-preview">${preview}</div>
      </div>`;
  }).join('');
}

// ── Quotes ────────────────────────────────────────────────────────────────

function renderQuote() {
  const q = QUOTES[currentQuoteIndex];
  document.getElementById('quote-text').textContent = q.text;
  document.getElementById('quote-author').textContent = '— ' + q.author;
}

function renderQuoteGrid() {
  const grid = document.getElementById('quotes-grid');
  const sample = [...QUOTES].sort(() => Math.random() - 0.5).slice(0, 6);
  grid.innerHTML = sample.map(q => `
    <div class="quote-mini">
      ${q.text}
      <span>— ${q.author}</span>
    </div>
  `).join('');
}

function bindQuotes() {
  document.getElementById('next-quote').addEventListener('click', () => {
    currentQuoteIndex = (currentQuoteIndex + 1) % QUOTES.length;
    renderQuote();
  });
}
