// Vocabulary database with English words, Vietnamese meanings, and examples
const vocabulary = [
  {
    word: "Ambitious",
    meaning: "tham vọng, có tham vọng",
    examples: [
      "She is ambitious and wants to become a CEO.",
      "His ambitious plan impressed everyone."
    ]
  },
  {
    word: "Resilient",
    meaning: "kiên cường, bền bỉ",
    examples: [
      "She remained resilient despite the challenges.",
      "The resilient team overcame all obstacles."
    ]
  },
  {
    word: "Innovate",
    meaning: "đổi mới, sáng tạo",
    examples: [
      "Companies must innovate to stay competitive.",
      "We need to innovate our approach to this problem."
    ]
  },
  {
    word: "Collaborate",
    meaning: "hợp tác, cộng tác",
    examples: [
      "Let's collaborate on this project.",
      "Teams that collaborate effectively achieve better results."
    ]
  },
  {
    word: "Perspective",
    meaning: "quan điểm, góc nhìn",
    examples: [
      "Everyone has a different perspective on this issue.",
      "Try to see things from her perspective."
    ]
  },
  {
    word: "Efficient",
    meaning: "hiệu quả, có hiệu suất cao",
    examples: [
      "This new system is more efficient than the old one.",
      "She works in an efficient manner."
    ]
  },
  {
    word: "Profound",
    meaning: "sâu sắc, uyên thâm",
    examples: [
      "He made a profound impact on her life.",
      "The book contains profound wisdom."
    ]
  },
  {
    word: "Versatile",
    meaning: "đa năng, linh hoạt",
    examples: [
      "She is a versatile actress who can play many roles.",
      "This tool is versatile and can be used in many ways."
    ]
  },
  {
    word: "Authentic",
    meaning: "chính thống, thật, đích thực",
    examples: [
      "She prefers authentic Italian cuisine.",
      "His authentic personality attracts many friends."
    ]
  },
  {
    word: "Meticulous",
    meaning: "tỉ mỉ, cẩn thận",
    examples: [
      "He is meticulous about every detail in his work.",
      "The meticulous planning ensured the event's success."
    ]
  }
];

// Widget display settings
let isWidgetVisible = false;
let currentWidget = null;
let displayInterval = null;

// Create and show vocabulary widget
function createVocabularyWidget() {
  if (currentWidget) {
    currentWidget.remove();
  }

  // Get random vocabulary item
  const randomIndex = Math.floor(Math.random() * vocabulary.length);
  const vocabItem = vocabulary[randomIndex];
  const randomExample = vocabItem.examples[Math.floor(Math.random() * vocabItem.examples.length)];

  // Create widget container
  const widget = document.createElement('div');
  widget.className = 'vocab-widget';
  widget.innerHTML = `
    <div class="vocab-content">
      <button class="close-btn" onclick="this.parentElement.parentElement.remove()">×</button>
      <div class="vocab-word">${vocabItem.word}</div>
      <div class="vocab-meaning">${vocabItem.meaning}</div>
      <div class="vocab-example">"${randomExample}"</div>
      <div class="vocab-actions">
        <button class="next-btn" onclick="showNextWord()">Next Word</button>
        <button class="settings-btn" onclick="toggleSettings()">Settings</button>
      </div>
    </div>
  `;

  document.body.appendChild(widget);
  currentWidget = widget;

  // Auto-hide based on settings
  chrome.storage.sync.get(['autoHideTime'], function(result) {
    const autoHideTime = result.autoHideTime !== undefined ? result.autoHideTime : 10;
    
    if (autoHideTime > 0) {
      setTimeout(() => {
        if (widget && widget.parentElement) {
          widget.classList.add('fade-out');
          setTimeout(() => {
            if (widget && widget.parentElement) {
              widget.remove();
            }
          }, 500);
        }
      }, autoHideTime * 1000);
    }
  });
}

// Show next word
function showNextWord() {
  createVocabularyWidget();
}

// Settings panel
function toggleSettings() {
  let settingsPanel = document.querySelector('.vocab-settings');
  
  if (settingsPanel) {
    settingsPanel.remove();
    return;
  }

  settingsPanel = document.createElement('div');
  settingsPanel.className = 'vocab-settings';
  settingsPanel.innerHTML = `
    <div class="settings-content">
      <h3>Vocabulary Widget Settings</h3>
      <div class="setting-item">
        <label for="frequency">Display frequency (minutes):</label>
        <select id="frequency">
          <option value="5">Every 5 minutes</option>
          <option value="10" selected>Every 10 minutes</option>
          <option value="15">Every 15 minutes</option>
          <option value="30">Every 30 minutes</option>
          <option value="60">Every hour</option>
        </select>
      </div>
      <div class="setting-item">
        <label for="autoHideTime">Auto hide after:</label>
        <select id="autoHideTime">
          <option value="5">5 seconds</option>
          <option value="10" selected>10 seconds</option>
          <option value="15">15 seconds</option>
          <option value="20">20 seconds</option>
          <option value="30">30 seconds</option>
          <option value="60">1 minute</option>
          <option value="0">Never hide</option>
        </select>
      </div>
      <div class="setting-item">
        <label>
          <input type="checkbox" id="enableWidget" checked> Enable vocabulary widget
        </label>
      </div>
      <div class="settings-actions">
        <button onclick="saveSettings()">Save</button>
        <button onclick="this.parentElement.parentElement.parentElement.remove()">Cancel</button>
      </div>
    </div>
  `;

  document.body.appendChild(settingsPanel);
  
  // Load current settings
  chrome.storage.sync.get(['frequency', 'enabled', 'autoHideTime'], (result) => {
    const frequency = result.frequency || 10;
    const enabled = result.enabled !== false;
    const autoHideTime = result.autoHideTime !== undefined ? result.autoHideTime : 10;
    
    document.getElementById('frequency').value = frequency;
    document.getElementById('autoHideTime').value = autoHideTime;
    document.getElementById('enableWidget').checked = enabled;
  });
}

// Save settings
function saveSettings() {
  const frequency = document.getElementById('frequency').value;
  const autoHideTime = document.getElementById('autoHideTime').value;
  const enabled = document.getElementById('enableWidget').checked;

  console.log('Saving settings:', {
    frequency: parseInt(frequency),
    autoHideTime: parseInt(autoHideTime),
    enabled: enabled
  });

  chrome.storage.sync.set({
    frequency: parseInt(frequency),
    autoHideTime: parseInt(autoHideTime),
    enabled: enabled
  }, () => {
    console.log('Settings saved successfully');
    document.querySelector('.vocab-settings').remove();
    
    // Restart timer with new frequency
    if (displayInterval) {
      clearInterval(displayInterval);
    }
    
    if (enabled) {
      startVocabularyTimer(parseInt(frequency));
    }
  });
}

// Start vocabulary display timer
function startVocabularyTimer(minutes = 10) {
  if (displayInterval) {
    clearInterval(displayInterval);
  }
  
  displayInterval = setInterval(() => {
    createVocabularyWidget();
  }, minutes * 60 * 1000);
}

// Load settings and start
function initializeWidget() {
  chrome.storage.sync.get(['frequency', 'enabled', 'autoHideTime'], (result) => {
    const frequency = result.frequency || 10;
    const enabled = result.enabled !== false; // Default to true
    const autoHideTime = result.autoHideTime !== undefined ? result.autoHideTime : 10;
    
    if (enabled) {
      startVocabularyTimer(frequency);
      
      // Show first widget after 30 seconds
      setTimeout(() => {
        createVocabularyWidget();
      }, 30000);
    }
  });
}

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'showVocab') {
    try {
      createVocabularyWidget();
      sendResponse({success: true});
    } catch (error) {
      console.error('Error showing vocabulary:', error);
      sendResponse({success: false, error: error.message});
    }
  } else if (request.action === 'ping') {
    sendResponse({status: 'ready'});
  }
  return true; // Keep message channel open for async response
});

// Ensure extension is ready
if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.id) {
  // Initialize when page loads
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeWidget);
  } else {
    initializeWidget();
  }
}
