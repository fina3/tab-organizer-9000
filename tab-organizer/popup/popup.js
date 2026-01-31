// Get reference to the button
const button = document.getElementById('organize-btn');

// Add click handler
button.addEventListener('click', async () => {
  // Disable button and show loading state
  button.disabled = true;
  button.textContent = 'Organizing...';

  try {
    // Send message to background script
    const response = await chrome.runtime.sendMessage({ action: 'organize' });

    if (response.success) {
      // Show success state
      button.textContent = 'Done!';
      button.classList.add('success');

      // Reset after 1 second
      setTimeout(() => {
        button.textContent = 'Organize Tabs';
        button.classList.remove('success');
        button.disabled = false;
      }, 1000);

    } else {
      throw new Error(response.error || 'Unknown error');
    }

  } catch (error) {
    // Show error state
    console.error('Error:', error);
    button.textContent = 'Error - Retry';
    button.classList.add('error');

    // Reset after 2 seconds
    setTimeout(() => {
      button.textContent = 'Organize Tabs';
      button.classList.remove('error');
      button.disabled = false;
    }, 2000);
  }
});
