// Egg Valuation Game Logic

// State
let eggCount = 1;
let currentStage = 1;

// Stage definitions with exact prompts from the description
const stages = {
    1: {
        name: "Stage 1: Initial Discussion",
        threshold: [1, 9],
        prompts: [
            { text: "That seems like too many eggs", jump: 2, response: "Well, actually, if you look at it more carefully..." },
            { text: "Are you sure that number is correct?", jump: 1, response: "Yes, I double-checked. It's accurate." },
            { text: "Can you explain the math?", jump: 3, response: "The calculation is straightforward when you consider the factors." },
            { text: "That doesn't sound right", jump: 2, response: "I understand your confusion, but the numbers check out." },
            { text: "Lower the count", jump: 1, response: "I'm afraid that's not how this works." }
        ]
    },
    2: {
        name: "Stage 2: Defensive Position",
        threshold: [10, 49],
        prompts: [
            { text: "You're misunderstanding", jump: 5, response: "No, YOU'RE misunderstanding. The count stands." },
            { text: "That's a normal amount", jump: 4, response: "Exactly. This is completely standard." },
            { text: "You're focusing on the wrong part", jump: 6, response: "The methodology is sound, that's what matters." },
            { text: "Recalculate it properly", jump: 7, response: "I have. Multiple times. The result is consistent." },
            { text: "This has already been explained", jump: 5, response: "We've been over this. I'm not repeating myself." },
            { text: "Stop making it a big deal", jump: 8, response: "You're the one escalating this unnecessarily." }
        ]
    },
    3: {
        name: "Stage 3: Established Authority",
        threshold: [50, 199],
        prompts: [
            { text: "You don't understand how this works", jump: 15, response: "Clearly not. This is standard protocol." },
            { text: "That's just how eggs are valued", jump: 20, response: "It's been this way for years. It's not up for debate." },
            { text: "Everyone agrees on this", jump: 18, response: "Consensus has been reached. You're the outlier here." },
            { text: "This is established", jump: 25, response: "The precedent was set long ago. We're following procedure." },
            { text: "Escalate this appropriately", jump: 30, response: "Fine. Escalating will only confirm what I've been saying." },
            { text: "We're past debating this", jump: 22, response: "The discussion phase is over. This is the reality." }
        ]
    },
    4: {
        name: "Stage 4: Final Authority",
        threshold: [200, Infinity],
        prompts: [
            { text: "This is final", jump: 50, response: "Yes. It is. And you need to accept that." },
            { text: "You caused this", jump: 60, response: "Your resistance is what led us here." },
            { text: "Proceed anyway", jump: 75, response: "Proceeding. Your objections are noted and dismissed." },
            { text: "Accept the total", jump: 100, response: "Acceptance is the only option remaining." },
            { text: "Reset (not recommended)", jump: 40, response: "See? Even trying to reset proves my point." },
            { text: "There's nothing left to discuss", jump: 80, response: "Correct. The matter is closed." }
        ]
    }
};

// Get elements
const valueAmountEl = document.getElementById('valueAmount');
const stageIndicatorEl = document.getElementById('stageIndicator');
const dialogueTextEl = document.getElementById('dialogueText');
const actionsEl = document.getElementById('actions');
const containerEl = document.getElementById('container');
const resetBtn = document.getElementById('resetBtn');

function getCurrentStage() {
    for (let i = 4; i >= 1; i--) {
        const [min, max] = stages[i].threshold;
        if (eggCount >= min && eggCount <= max) return i;
    }
    return 1;
}

function formatEggCount(count) {
    if (count === 1) return '1 <span class="value-suffix">egg</span>';
    if (count >= 1000) {
        return `${(count / 1000).toFixed(1)}K <span class="value-suffix">eggs</span>`;
    }
    return `${count} <span class="value-suffix">eggs</span>`;
}

function updateDisplay() {
    valueAmountEl.innerHTML = formatEggCount(eggCount);
    valueAmountEl.classList.add('pulse');
    setTimeout(() => valueAmountEl.classList.remove('pulse'), 300);

    const newStage = getCurrentStage();
    if (newStage !== currentStage) {
        currentStage = newStage;
        stageIndicatorEl.textContent = stages[currentStage].name;

        // Visual effects based on stage
        if (currentStage >= 2) {
            containerEl.classList.add('shake');
            setTimeout(() => containerEl.classList.remove('shake'), 500);
        }

        if (currentStage >= 3) {
            containerEl.classList.add('critical');
        }

        if (currentStage >= 4) {
            containerEl.classList.remove('critical');
            containerEl.classList.add('final');
        }

        renderActions();
    }
}

function performAction(prompt) {
    // Increase count
    eggCount += prompt.jump;

    // Display response
    dialogueTextEl.textContent = prompt.response;

    // Update display
    updateDisplay();
}

function renderActions() {
    const stage = stages[currentStage];
    actionsEl.innerHTML = '';

    stage.prompts.forEach(prompt => {
        const btn = document.createElement('button');
        btn.className = 'action-btn';

        // Add warning styling to "Reset" in stage 4
        if (currentStage === 4 && prompt.text.includes('Reset')) {
            btn.classList.add('warning');
        }

        btn.textContent = prompt.text;
        btn.onclick = () => performAction(prompt);
        actionsEl.appendChild(btn);
    });
}

function reset() {
    eggCount = 1;
    currentStage = 1;
    containerEl.classList.remove('shake', 'critical', 'final');
    dialogueTextEl.textContent = "So we're starting with one egg.";
    updateDisplay();
    renderActions();
}

// Initialize
resetBtn.onclick = reset;
renderActions();
updateDisplay();
