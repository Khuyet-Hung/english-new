// Popup script for the vocabulary extension
document.addEventListener('DOMContentLoaded', function() {
  const showNowBtn = document.getElementById('showNow');
  const toggleBtn = document.getElementById('toggleWidget');
  const frequencySelect = document.getElementById('frequencySelect');
  const autoHideSelect = document.getElementById('autoHideSelect');
  const statusDiv = document.getElementById('status');
  
  // Load current settings
  loadSettings();
  
  // Show vocabulary immediately
  showNowBtn.addEventListener('click', function() {
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
      if (tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, {action: 'showVocab'}, function(response) {
          if (chrome.runtime.lastError) {
            // If content script not ready, reload the tab
            updateStatus('Reloading page...', 'enabled');
            chrome.tabs.reload(tabs[0].id, function() {
              setTimeout(() => {
                chrome.tabs.sendMessage(tabs[0].id, {action: 'showVocab'}, function(response) {
                  if (response && response.success) {
                    updateStatus('Vocabulary displayed!', 'enabled');
                  } else {
                    updateStatus('Please refresh the page manually', 'disabled');
                  }
                });
              }, 1000);
            });
          } else if (response && response.success) {
            updateStatus('Vocabulary displayed!', 'enabled');
            setTimeout(() => loadSettings(), 2000);
          }
        });
      }
    });
  });
  
  // Toggle widget on/off
  toggleBtn.addEventListener('click', function() {
    chrome.storage.sync.get(['enabled'], function(result) {
      const newEnabled = !result.enabled;
      chrome.storage.sync.set({enabled: newEnabled}, function() {
        loadSettings();
      });
    });
  });
  
  // Update frequency setting
  frequencySelect.addEventListener('change', function() {
    const frequency = parseInt(this.value);
    chrome.storage.sync.set({frequency: frequency}, function() {
      updateStatus('Settings saved!', 'enabled');
      setTimeout(() => loadSettings(), 2000);
    });
  });
  
  // Update auto-hide setting
  autoHideSelect.addEventListener('change', function() {
    const autoHideTime = parseInt(this.value);
    console.log('Popup: Setting autoHideTime to:', autoHideTime);
    chrome.storage.sync.set({autoHideTime: autoHideTime}, function() {
      updateStatus('Settings saved!', 'enabled');
      // Temporarily removed auto-reload to prevent override
      // setTimeout(() => loadSettings(), 2000);
    });
  });
  
  function loadSettings() {
    chrome.storage.sync.get(['frequency', 'enabled', 'autoHideTime'], function(result) {
      const frequency = result.frequency || 10;
      const enabled = result.enabled !== false;
      const autoHideTime = result.autoHideTime !== undefined ? result.autoHideTime : 10;
      
      console.log('Popup: Loading settings:', result);
      console.log('Popup: Parsed autoHideTime:', autoHideTime);
      
      // Update frequency selector
      frequencySelect.value = frequency;
      
      // Update auto-hide selector
      autoHideSelect.value = autoHideTime;
      
      // Update toggle button
      if (enabled) {
        toggleBtn.textContent = 'Disable Widget';
        toggleBtn.style.background = 'rgba(255, 182, 193, 0.3)';
        updateStatus('Widget is enabled', 'enabled');
      } else {
        toggleBtn.textContent = 'Enable Widget';
        toggleBtn.style.background = 'rgba(144, 238, 144, 0.3)';
        updateStatus('Widget is disabled', 'disabled');
      }
    });
  }
  
  function updateStatus(message, type) {
    statusDiv.textContent = message;
    statusDiv.className = `status ${type}`;
  }
  
  // Check if extension is properly loaded
  function checkExtensionStatus() {
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
      if (tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, {action: 'ping'}, function(response) {
          if (chrome.runtime.lastError) {
            updateStatus('Extension loading... Refresh page if needed', 'disabled');
          }
        });
      }
    });
  }
  
  // Check status on popup open
  checkExtensionStatus();
});
