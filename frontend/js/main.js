/* Main JavaScript for Navigation and Common Functions */

document.addEventListener('DOMContentLoaded', function() {
    setupMobileMenu();
    populateFaq();
    setupQAAccordion();
    loadUserStatus();
    initializeFlashcards();
    initializeChatbot();
});

// Mobile Menu Setup
function setupMobileMenu() {
    // Simple mobile menu toggle if needed
    const nav = document.querySelector('nav');
    if (nav) {
        // Add mobile menu functionality if required
    }
}

// Populate FAQ from qa-data.js
function populateFaq() {
    const faqContainer = document.getElementById('faq-container');
    if (!faqContainer || typeof qaData === 'undefined') return;
    
    const faqLimit = 8;
    const faqItems = qaData.slice(0, faqLimit).map(item => `
        <div class="item">
            <button class="toggle">
                <span>${item.question}</span>
                <span class="icon">+</span>
            </button>
            <div class="content">
                <p>${item.answer}</p>
            </div>
        </div>
    `).join('');
    
    faqContainer.innerHTML = faqItems;
}

// Q&A Accordion Toggle
function setupQAAccordion() {
    const toggles = document.querySelectorAll('.toggle');
    
    toggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            const item = this.closest('.item');
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items
            document.querySelectorAll('.item').forEach(entry => {
                entry.classList.remove('active');
            });
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// Load User Status (check if user is logged in)
function loadUserStatus() {
    const user = localStorage.getItem('currentUser');
    if (user) {
        const userData = JSON.parse(user);
        updateNavForLoggedInUser(userData);
    }
}

function updateNavForLoggedInUser(userData) {
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) {
        // Check if logout link already exists
        if (!document.querySelector('.logout-link')) {
            const userNameSpan = document.createElement('li');
            userNameSpan.innerHTML = `<span class="nav-text">Welcome, ${userData.name}</span>`;
            navMenu.appendChild(userNameSpan);

            const logoutLi = document.createElement('li');
            logoutLi.innerHTML = '<a href="#" class="nav-link logout-link">Logout</a>';
            navMenu.appendChild(logoutLi);

            document.querySelector('.logout-link').addEventListener('click', function(e) {
                e.preventDefault();
                logout();
            });
        }
    }
}

function logout() {
    localStorage.removeItem('currentUser');
    alert('Logged out successfully');
    // Redirect to index.html from any location
    if (window.location.pathname.includes('/pages/')) {
        window.location.href = '../index.html';
    } else {
        window.location.href = 'index.html';
    }
}

// Navigation Functions
function redirectToCourses() {
    window.location.href = 'pages/courses.html';
}

function scrollToCourses() {
    const coursesSection = document.getElementById('courses-section');
    if (coursesSection) {
        coursesSection.scrollIntoView({ behavior: 'smooth' });
    } else {
        window.location.href = 'pages/courses.html';
    }
}

// API Configuration
const API_URL = 'https://edubee-portal.onrender.com/api';

// Fetch function with error handling
async function fetchAPI(endpoint, options = {}) {
    try {
        const user = localStorage.getItem('currentUser');
        const headers = {
            'Content-Type': 'application/json',
            ...options.headers
        };

        if (user) {
            const userData = JSON.parse(user);
            headers['Authorization'] = `Bearer ${userData.token}`;
        }

        const response = await fetch(`${API_URL}${endpoint}`, {
            ...options,
            headers
        });

        if (response.status === 401) {
            // Token expired or unauthorized
            logout();
            return null;
        }

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'API Error');
        }

        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        showAlert('An error occurred: ' + error.message, 'danger');
        return null;
    }
}

// Show Alert Messages
function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    document.body.insertBefore(alertDiv, document.body.firstChild);

    setTimeout(() => {
        alertDiv.remove();
    }, 4000);
}

// Modal Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

// Close modal when clicking outside
document.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
    }
});

// Format Date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Validate Email
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Check Authentication
function requireLogin() {
    // Login removed: allow access for all users
    return true;
}

// Check Admin Access
function requireAdmin() {
    const user = localStorage.getItem('currentUser');
    if (!user) {
        alert('Access denied. Admin privileges required.');
        if (window.location.pathname.includes('/pages/')) {
            window.location.href = '../index.html';
        } else {
            window.location.href = 'index.html';
        }
        return false;
    }
    const userData = JSON.parse(user);
    if (userData.role !== 'admin') {
        alert('Access denied. Admin privileges required.');
        if (window.location.pathname.includes('/pages/')) {
            window.location.href = '../index.html';
        } else {
            window.location.href = 'index.html';
        }
        return false;
    }
    return true;
}

// Store navigation state
sessionStorage.setItem('lastPage', window.location.href);

// Q&A Accordion Toggle (kept for backwards compatibility if list exists)
function toggleQA(button) {
    const qaItem = button.closest('.qa-item');
    const isActive = qaItem.classList.contains('active');
    
    // Close all other Q&A items
    document.querySelectorAll('.qa-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Toggle current item
    if (!isActive) {
        qaItem.classList.add('active');
    }
}

function initializeFlashcards() {
    if (typeof qaData !== 'undefined' && Array.isArray(qaData)) {
        cardsData = qaData.slice();
    } else {
        cardsData = [];
    }
    originalOrder = [...Array(cardsData.length).keys()];
    updateTotalCards();
    loadCard(0);
    renderGrid();
    setDesign('carousel');
}

function loadCard(index) {
    if (cardsData.length === 0) return;
    currentCardIndex = ((index % cardsData.length) + cardsData.length) % cardsData.length;
    const card = cardsData[currentCardIndex];
    document.getElementById('card-question').textContent = card ? card.question : '';
    document.getElementById('card-answer').textContent = card ? card.answer : '';
    document.getElementById('current-card').textContent = currentCardIndex + 1;
    const flashcard = document.getElementById('flashcard-main');
    if (flashcard) flashcard.classList.remove('flipped');
    updateProgressBar();
}

function flipCard() {
    const flashcard = document.getElementById('flashcard-main');
    if (flashcard) flashcard.classList.toggle('flipped');
}

function nextCard() { loadCard(currentCardIndex + 1); }
function previousCard() { loadCard(currentCardIndex - 1); }

function markAsKnown() {
    const idx = currentCardIndex;
    if (!masteredCards.includes(idx)) masteredCards.push(idx);
    difficultCards = difficultCards.filter(i => i !== idx);
    updateStats();
    nextCard();
}

function markAsHard() {
    const idx = currentCardIndex;
    if (!difficultCards.includes(idx)) difficultCards.push(idx);
    masteredCards = masteredCards.filter(i => i !== idx);
    updateStats();
    nextCard();
}

function shuffleFlashcards() {
    const shuffled = [...Array(cardsData.length).keys()];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    cardsData = shuffled.map(i => cardsData[i]);
    masteredCards = [];
    difficultCards = [];
    loadCard(0);
}

function resetFlashcards() {
    if (typeof qaData !== 'undefined' && Array.isArray(qaData)) {
        cardsData = qaData.slice();
    }
    masteredCards = [];
    difficultCards = [];
    currentCardIndex = 0;
    loadCard(0);
    updateStats();
}

function updateProgressBar() {
    const total = cardsData.length || 1;
    const progress = ((currentCardIndex + 1) / total) * 100;
    const bar = document.getElementById('progress-bar');
    if (bar) bar.style.width = progress + '%';
}

function updateStats() {
    document.getElementById('mastered-count').textContent = masteredCards.length;
    document.getElementById('difficult-count').textContent = difficultCards.length;
    const remaining = cardsData.length - masteredCards.length - difficultCards.length;
    document.getElementById('remaining-count').textContent = Math.max(0, remaining);
}

function updateTotalCards() {
    const el = document.getElementById('total-cards');
    if (el) el.textContent = cardsData.length;
}

function setDesign(mode) {
    const carouselView = document.getElementById('carousel-view');
    const gridView = document.getElementById('grid-view');
    const carouselControls = document.getElementById('carousel-controls');
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    if (mode === 'grid') {
        carouselView && carouselView.classList.add('hidden');
        carouselControls && carouselControls.classList.add('hidden');
        gridView && gridView.classList.remove('hidden');
    } else {
        carouselView && carouselView.classList.remove('hidden');
        carouselControls && carouselControls.classList.remove('hidden');
        gridView && gridView.classList.add('hidden');
    }
    toggleButtons.forEach(btn => {
        btn.classList.toggle('active', btn.textContent.toLowerCase().includes(mode));
    });
}

function renderGrid() {
    const gridContainer = document.getElementById('flashcard-grid');
    if (!gridContainer) return;
    gridContainer.innerHTML = '';
    cardsData.forEach(card => {
        const cardWrapper = document.createElement('div');
        cardWrapper.className = 'grid-card';
        cardWrapper.addEventListener('click', () => cardWrapper.classList.toggle('flipped'));
        const inner = document.createElement('div'); inner.className = 'grid-card-inner';
        const front = document.createElement('div'); front.className = 'grid-front'; front.textContent = card.question;
        const back = document.createElement('div'); back.className = 'grid-back'; back.textContent = card.answer;
        inner.appendChild(front);
        inner.appendChild(back);
        cardWrapper.appendChild(inner);
        gridContainer.appendChild(cardWrapper);
    });
}

// ===== Flashcard state =====
let cardsData = [];
let currentCardIndex = 0;
let masteredCards = [];
let difficultCards = [];
let originalOrder = [];

// ===== CHATBOT =====
let chatData = [];

function initializeChatbot() {
    // populate from external data source
    if (typeof qaData !== 'undefined' && Array.isArray(qaData)) {
        chatData = qaData.slice();
    } else {
        chatData = [];
    }

    const sendBtn = document.getElementById('chat-send');
    const input = document.getElementById('chat-input');
    if (sendBtn && input) {
        sendBtn.addEventListener('click', handleChat);
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                handleChat();
            }
        });
    }
    // initial greeting
    addChatMessage("Hello! Ask me anything about GATE or our courses.", "bot");
}

function toggleChatbot() {
    const container = document.getElementById('chatbot-container');
    if (!container) return;
    container.classList.toggle('visible');
    // focus input when opened
    if (container.classList.contains('visible')) {
        const input = document.getElementById('chat-input');
        if (input) input.focus();
    }
}

function handleChat() {
    const input = document.getElementById('chat-input');
    if (!input) return;
    const query = input.value.trim();
    if (!query) return;
    addChatMessage(query, 'user');
    const response = getChatAnswer(query);
    addChatMessage(response, 'bot');
    input.value = '';
    const win = document.getElementById('chat-window');
    if (win) win.scrollTop = win.scrollHeight;
}

function getChatAnswer(query) {
    const lower = query.toLowerCase().trim();

    // ---- Greeting shortcuts ----
    if (/^(hi|hello|hey|howdy|good\s*(morning|afternoon|evening))/.test(lower)) {
        return "Hello! 👋 I'm MrBee, your GATE assistant. Ask me anything about GATE exam, courses, or study materials!";
    }
    if (/\b(thank|thanks|thank you)\b/.test(lower)) {
        return "You're welcome! Feel free to ask me more questions anytime. 😊";
    }
    if (/\b(bye|goodbye|see you|exit)\b/.test(lower)) {
        return "Goodbye! Best of luck with your GATE preparation! 🐝";
    }

    // ---- Score every QA item by keyword overlap ----
    const queryWords = lower.split(/\W+/).filter(w => w.length > 2);

    let bestScore = 0;
    let bestAnswer = null;

    for (const item of chatData) {
        const questionLower = item.question.toLowerCase();
        const answerLower   = item.answer.toLowerCase();
        let score = 0;

        // Exact substring match in question = high weight
        if (questionLower.includes(lower)) score += 20;
        if (answerLower.includes(lower))   score += 10;

        // Word-level overlap
        for (const word of queryWords) {
            if (questionLower.includes(word)) score += 3;
            if (answerLower.includes(word))   score += 1;
        }

        if (score > bestScore) {
            bestScore = score;
            bestAnswer = item.answer;
        }
    }

    // ---- Topic-based fallback answers ----
    const topicMap = [
        {
            keywords: ['eligib', 'qualify', 'who can', 'criteria', 'degree', 'bachelor'],
            answer: "To appear for GATE, you need a Bachelor's degree in Engineering/Technology (4 years) or a Master's degree in any relevant science subject. Final year students of qualifying programmes are also eligible."
        },
        {
            keywords: ['syllabus', 'topics', 'subject', 'portion', 'curriculum'],
            answer: "GATE syllabus varies by paper. For Civil Engineering (CE) it includes Engineering Mathematics, Structural Analysis, Geotechnical Engineering, Fluid Mechanics, Transportation, and more. Visit the official GATE website for branch-specific syllabi."
        },
        {
            keywords: ['fees', 'fee', 'registration fee', 'cost', 'price'],
            answer: "GATE registration fee is typically ₹1,800 for General/OBC candidates and ₹900 for SC/ST/PwD/Female candidates. Fees may change slightly each year—always check the official GATE notification."
        },
        {
            keywords: ['score', 'scorecard', 'validity', 'valid', 'how long'],
            answer: "A GATE score is valid for 3 years from the year of examination. You can use it for PSU recruitment and M.Tech admissions during this period."
        },
        {
            keywords: ['psu', 'public sector', 'job', 'recruitment', 'ntpc', 'bhel', 'ongc'],
            answer: "Many PSUs like NTPC, BHEL, ONGC, GAIL, IOCL, and SAIL recruit through GATE scores. Each PSU sets its own cutoff and conducts GD/PI rounds after the initial shortlisting."
        },
        {
            keywords: ['iit', 'nit', 'mtech', 'm.tech', 'admission', 'college', 'masters'],
            answer: "A good GATE score opens doors to M.Tech admissions at IITs, NITs, IIITs and other top engineering colleges. Each institute sets its own intake criteria and interview rounds."
        },
        {
            keywords: ['prepare', 'preparation', 'study', 'plan', 'strategy', 'tips', 'how to'],
            answer: "Tips for GATE preparation:\n1️⃣ Understand the syllabus thoroughly.\n2️⃣ Study standard textbooks for each subject.\n3️⃣ Practice previous year papers (at least 10 years).\n4️⃣ Take full-length mock tests.\n5️⃣ Revise formulas and concepts regularly.\nCheck our courses section for expert PDF notes!"
        },
        {
            keywords: ['cutoff', 'cut off', 'cut-off', 'pass mark', 'passing'],
            answer: "GATE cutoff varies by paper and year. General category cutoff for popular papers typically ranges between 25–45 marks (out of 100). For OBC it is 90% and SC/ST/PwD it is 66.67% of the General cutoff."
        },
        {
            keywords: ['civil', 'ce', 'rcc', 'structural', 'geotechnical', 'surveying', 'fluid', 'transportation', 'environmental'],
            answer: "Civil Engineering (GATE CE) covers: Engineering Mathematics, Structural Analysis, Concrete Structures (RCC), Steel Structures, Geotechnical Engineering, Fluid Mechanics & Hydraulics, Environmental Engineering, Transportation Engineering, and Surveying."
        },
        {
            keywords: ['mathematics', 'maths', 'engineering math', 'linear algebra', 'calculus', 'differential'],
            answer: "Engineering Mathematics is common across all GATE papers and typically carries 13-15 marks. Key topics: Linear Algebra, Calculus, Differential Equations, Complex Variables, Probability & Statistics, and Numerical Methods."
        },
        {
            keywords: ['pdf', 'notes', 'material', 'download', 'study material', 'resource'],
            answer: "You can find premium PDF study materials in our Courses section. We have comprehensive notes for GATE Civil Engineering subjects curated by experts. Head to the Courses page and select your subject!"
        },
        {
            keywords: ['contact', 'email', 'reach', 'support', 'help'],
            answer: "You can reach us at: 📧 edubeeportal@gmail.com. We're happy to help with any queries about courses or study materials!"
        },
        {
            keywords: ['edubee', 'portal', 'about', 'who are you', 'what is this', 'website'],
            answer: "EDUBEE PORTAL is a premium platform offering GATE study materials — comprehensive PDF notes curated by exam experts, organized by engineering branch and subject. Our goal is to help you ace your GATE exam!"
        }
    ];

    // Check topic map if QA score is low
    if (bestScore < 5) {
        for (const topic of topicMap) {
            for (const kw of topic.keywords) {
                if (lower.includes(kw)) {
                    return topic.answer;
                }
            }
        }
    }

    if (bestScore >= 3 && bestAnswer) {
        return bestAnswer;
    }

    return "🤔 I'm not sure about that one. Try asking about GATE eligibility, exam pattern, syllabus, preparation tips, or our study materials. You can also email us at edubeeportal@gmail.com!";
}

function addChatMessage(text, sender) {
    const win = document.getElementById('chat-window');
    if (!win) return;
    const msg = document.createElement('div');
    msg.className = 'chat-message ' + sender;
    const txt = document.createElement('div');
    txt.className = 'message-text';
    // Render newlines as line breaks
    txt.innerText = text;
    msg.appendChild(txt);
    win.appendChild(msg);
}
