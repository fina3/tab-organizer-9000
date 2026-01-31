// URL patterns for each category
// Order matters! First match wins.
const CATEGORIES = [
  {
    name: 'Gmail',
    patterns: ['mail.google.com']
  },
  {
    name: 'Calendar',
    patterns: ['calendar.google.com']
  },
  {
    name: 'Google Docs',
    patterns: ['docs.google.com/document']
  },
  {
    name: 'Google Sheets',
    patterns: ['docs.google.com/spreadsheets']
  },
  {
    name: 'Google Slides',
    patterns: ['docs.google.com/presentation']
  },
  {
    name: 'Google Drive',
    patterns: ['drive.google.com']
  },
  {
    name: 'Educational',
    patterns: ['canvas', 'instructure', 'blackboard', 'moodle', 'schoology', 'edpuzzle', 'kami']
  }
];

// "Other" category is implied - any tab not matching above

/**
 * Determines which category a URL belongs to.
 * @param {string} url - The full URL of a tab
 * @returns {number} - Category index (0-6) or 7 for "Other"
 */
function getCategoryIndex(url) {
  // Handle empty, invalid, or chrome:// URLs
  if (!url || url.startsWith('chrome://') || url.startsWith('chrome-extension://')) {
    return CATEGORIES.length; // "Other" category
  }

  // Convert to lowercase for case-insensitive matching
  const lowerUrl = url.toLowerCase();

  // Check each category in order
  for (let i = 0; i < CATEGORIES.length; i++) {
    const category = CATEGORIES[i];

    // Check if URL contains any of the patterns
    for (const pattern of category.patterns) {
      if (lowerUrl.includes(pattern)) {
        return i;
      }
    }
  }

  // No match found - return "Other" category index
  return CATEGORIES.length;
}

/**
 * Main function to organize all tabs in current window.
 * @returns {Promise<{success: boolean, error?: string}>}
 */
async function organizeTabs() {
  try {
    // Step 1: Get all tabs in the current window
    const tabs = await chrome.tabs.query({ currentWindow: true });

    // Step 2: Remember which tab is currently active
    const activeTab = tabs.find(tab => tab.active);

    // Step 3: Separate pinned tabs (we won't move these)
    const pinnedTabs = tabs.filter(tab => tab.pinned);
    const unpinnedTabs = tabs.filter(tab => !tab.pinned);

    // Step 4: Sort unpinned tabs by category
    const sortedTabs = unpinnedTabs.sort((tabA, tabB) => {
      const categoryA = getCategoryIndex(tabA.url);
      const categoryB = getCategoryIndex(tabB.url);
      return categoryA - categoryB;
    });

    // Step 5: Move tabs to their new positions
    // Start after pinned tabs
    let newIndex = pinnedTabs.length;

    for (const tab of sortedTabs) {
      await chrome.tabs.move(tab.id, { index: newIndex });
      newIndex++;
    }

    // Step 6: Re-focus the originally active tab
    if (activeTab) {
      await chrome.tabs.update(activeTab.id, { active: true });
    }

    return { success: true };

  } catch (error) {
    console.error('Error organizing tabs:', error);
    return { success: false, error: error.message };
  }
}

// Listen for messages from popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'organize') {
    // Run organizeTabs and send response when done
    organizeTabs().then(result => {
      sendResponse(result);
    });

    // Return true to indicate we'll send response asynchronously
    return true;
  }
});

// Listen for keyboard shortcut
chrome.commands.onCommand.addListener((command) => {
  if (command === 'organize-tabs') {
    organizeTabs();
  }
});
