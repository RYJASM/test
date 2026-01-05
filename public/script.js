// ===========================
// DOM Elements
// ===========================
const messageForm = document.getElementById('message-form');
const messageInput = document.getElementById('message-input');
const passwordInput = document.getElementById('password-input');
const messageCounter = document.getElementById('message-counter');
const formError = document.getElementById('form-error');
const formSuccess = document.getElementById('form-success');
const messagesContainer = document.getElementById('messages-container');
const loadingIndicator = document.getElementById('loading-indicator');
const refreshBtn = document.getElementById('refresh-btn');

// ===========================
// Character Counter
// ===========================
messageInput.addEventListener('input', () => {
  const length = messageInput.value.length;
  messageCounter.textContent = `${length}/500`;

  // Update counter color based on length
  if (length > 450) {
    messageCounter.style.color = 'var(--color-error)';
  } else if (length > 400) {
    messageCounter.style.color = 'var(--color-text)';
  } else {
    messageCounter.style.color = 'var(--color-text-light)';
  }
});

// ===========================
// Form Submission
// ===========================
messageForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  // Clear previous messages
  hideMessage(formError);
  hideMessage(formSuccess);

  // Get form values
  const message = messageInput.value.trim();
  const password = passwordInput.value;

  // Client-side validation
  if (!message) {
    showMessage(formError, 'Please enter a message');
    messageInput.focus();
    return;
  }

  if (message.length > 500) {
    showMessage(formError, 'Message is too long (max 500 characters)');
    messageInput.focus();
    return;
  }

  if (!password) {
    showMessage(formError, 'Please enter the password');
    passwordInput.focus();
    return;
  }

  // Disable form while submitting
  const submitBtn = messageForm.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Posting...';

  try {
    const response = await fetch('/api/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to post message');
    }

    // Success!
    showMessage(formSuccess, 'Message posted successfully!');
    messageForm.reset();
    messageCounter.textContent = '0/500';
    messageCounter.style.color = 'var(--color-text-light)';

    // Reload messages
    await loadMessages();

    // Clear password field
    passwordInput.value = '';

    // Focus on message input for next post
    setTimeout(() => {
      messageInput.focus();
      hideMessage(formSuccess);
    }, 3000);

  } catch (error) {
    showMessage(formError, error.message);
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Post Message';
  }
});

// ===========================
// Load Messages
// ===========================
async function loadMessages() {
  showLoading();

  try {
    const response = await fetch('/api/messages');

    if (!response.ok) {
      throw new Error('Failed to load messages');
    }

    const messages = await response.json();
    displayMessages(messages);

  } catch (error) {
    messagesContainer.innerHTML = `
      <div class="error-message show" role="alert">
        Failed to load messages. Please try again.
      </div>
    `;
  } finally {
    hideLoading();
  }
}

// ===========================
// Display Messages
// ===========================
function displayMessages(messages) {
  if (!messages || messages.length === 0) {
    messagesContainer.innerHTML = '<p class="no-messages">No messages yet. Be the first to post!</p>';
    return;
  }

  messagesContainer.innerHTML = messages.map((msg, index) => {
    const date = new Date(msg.timestamp);
    const formattedDate = formatDate(date);

    return `
      <article class="message-card" role="article">
        <p class="message-text">${escapeHtml(msg.text)}</p>
        <div class="message-footer">
          <time class="message-time" datetime="${msg.timestamp}">
            ${formattedDate}
          </time>
          <button
            class="message-delete"
            data-id="${msg.id}"
            aria-label="Delete this message"
          >
            Delete
          </button>
        </div>
      </article>
    `;
  }).join('');

  // Add delete event listeners
  const deleteButtons = messagesContainer.querySelectorAll('.message-delete');
  deleteButtons.forEach(btn => {
    btn.addEventListener('click', handleDelete);
  });

  // Announce to screen readers
  announceToScreenReader(`${messages.length} ${messages.length === 1 ? 'message' : 'messages'} loaded`);
}

// ===========================
// Delete Message
// ===========================
async function handleDelete(e) {
  const messageId = e.target.dataset.id;

  // Confirm deletion
  if (!confirm('Are you sure you want to delete this message? You will need to enter the password.')) {
    return;
  }

  // Prompt for password
  const password = prompt('Enter the password to delete this message:');

  if (!password) {
    return;
  }

  e.target.disabled = true;
  e.target.textContent = 'Deleting...';

  try {
    const response = await fetch(`/api/messages/${messageId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to delete message');
    }

    // Success - reload messages
    await loadMessages();
    announceToScreenReader('Message deleted successfully');

  } catch (error) {
    alert(`Error: ${error.message}`);
    e.target.disabled = false;
    e.target.textContent = 'Delete';
  }
}

// ===========================
// Utility Functions
// ===========================
function showMessage(element, text) {
  element.textContent = text;
  element.classList.add('show');
}

function hideMessage(element) {
  element.textContent = '';
  element.classList.remove('show');
}

function showLoading() {
  loadingIndicator.classList.add('show');
}

function hideLoading() {
  loadingIndicator.classList.remove('show');
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function formatDate(date) {
  const now = new Date();
  const diff = now - date;

  // Less than 1 minute
  if (diff < 60000) {
    return 'Just now';
  }

  // Less than 1 hour
  if (diff < 3600000) {
    const minutes = Math.floor(diff / 60000);
    return `${minutes} ${minutes === 1 ? 'minute' : 'minutes'} ago`;
  }

  // Less than 24 hours
  if (diff < 86400000) {
    const hours = Math.floor(diff / 3600000);
    return `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`;
  }

  // Less than 7 days
  if (diff < 604800000) {
    const days = Math.floor(diff / 86400000);
    return `${days} ${days === 1 ? 'day' : 'days'} ago`;
  }

  // Older - show full date
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

// Announce messages to screen readers
function announceToScreenReader(message) {
  const announcement = document.createElement('div');
  announcement.setAttribute('role', 'status');
  announcement.setAttribute('aria-live', 'polite');
  announcement.className = 'sr-only';
  announcement.textContent = message;
  document.body.appendChild(announcement);

  setTimeout(() => {
    document.body.removeChild(announcement);
  }, 1000);
}

// ===========================
// Refresh Button
// ===========================
refreshBtn.addEventListener('click', async () => {
  refreshBtn.disabled = true;
  await loadMessages();
  refreshBtn.disabled = false;
  announceToScreenReader('Messages refreshed');
});

// ===========================
// Keyboard Shortcuts
// ===========================
document.addEventListener('keydown', (e) => {
  // Ctrl/Cmd + R to refresh (prevent default browser refresh)
  if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
    e.preventDefault();
    loadMessages();
  }
});

// ===========================
// Auto-refresh every 30 seconds
// ===========================
let autoRefreshInterval;

function startAutoRefresh() {
  autoRefreshInterval = setInterval(() => {
    loadMessages();
  }, 30000); // 30 seconds
}

function stopAutoRefresh() {
  if (autoRefreshInterval) {
    clearInterval(autoRefreshInterval);
  }
}

// Stop auto-refresh when page is not visible
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    stopAutoRefresh();
  } else {
    startAutoRefresh();
    loadMessages();
  }
});

// ===========================
// Initialize
// ===========================
document.addEventListener('DOMContentLoaded', () => {
  loadMessages();
  startAutoRefresh();

  // Focus on message input on load
  messageInput.focus();
});
