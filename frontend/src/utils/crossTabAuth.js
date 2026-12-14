const VERIFY_CHANNEL_NAME = 'tjd_auth_sync';
const VERIFY_STORAGE_KEY = 'tjd_email_verified';

/**
 * Notify other open tabs on the same origin that an email address was verified.
 */
export function broadcastEmailVerified(email = '') {
  const normalized = String(email || '').trim().toLowerCase();
  const payload = { type: 'EMAIL_VERIFIED', email: normalized, ts: Date.now() };

  try {
    if (typeof BroadcastChannel !== 'undefined') {
      const channel = new BroadcastChannel(VERIFY_CHANNEL_NAME);
      channel.postMessage(payload);
      channel.close();
    }
  } catch {
    // ignore BroadcastChannel errors
  }

  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(VERIFY_STORAGE_KEY, JSON.stringify(payload));
    }
  } catch {
    // ignore storage errors
  }
}

/**
 * Subscribe to cross-tab email verification events from BroadcastChannel and localStorage.
 */
export function subscribeEmailVerified(onVerified) {
  let channel = null;

  const handleBroadcast = (event) => {
    if (event?.data?.type === 'EMAIL_VERIFIED') {
      onVerified(event.data.email || '');
    }
  };

  const handleStorage = (event) => {
    if (event.key !== VERIFY_STORAGE_KEY || !event.newValue) return;
    try {
      const parsed = JSON.parse(event.newValue);
      if (parsed?.type === 'EMAIL_VERIFIED') {
        onVerified(parsed.email || '');
      }
    } catch {
      // ignore malformed storage payload
    }
  };

  try {
    if (typeof BroadcastChannel !== 'undefined') {
      channel = new BroadcastChannel(VERIFY_CHANNEL_NAME);
      channel.addEventListener('message', handleBroadcast);
    }
  } catch {
    channel = null;
  }

  if (typeof window !== 'undefined') {
    window.addEventListener('storage', handleStorage);
  }

  return () => {
    if (channel) {
      channel.removeEventListener('message', handleBroadcast);
      channel.close();
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('storage', handleStorage);
    }
  };
}
