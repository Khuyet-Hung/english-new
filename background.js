// Background script for the vocabulary extension
chrome.runtime.onInstalled.addListener(() => {
  console.log('English Vocabulary Widget installed');
  
  // Set default settings only if they don't exist
  chrome.storage.sync.get(['frequency', 'enabled', 'autoHideTime'], (result) => {
    const defaults = {};
    
    if (result.frequency === undefined) defaults.frequency = 10;
    if (result.enabled === undefined) defaults.enabled = true;
    if (result.autoHideTime === undefined) defaults.autoHideTime = 10;
    
    if (Object.keys(defaults).length > 0) {
      chrome.storage.sync.set(defaults);
      console.log('Setting defaults:', defaults);
    }
  });
});

// Handle messages from content script or popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getSettings') {
    chrome.storage.sync.get(['frequency', 'enabled'], (result) => {
      sendResponse(result);
    });
    return true; // Keep message channel open for async response
  }
});
