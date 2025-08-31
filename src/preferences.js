// Mocked per-user preferences. In real life, this data comes from a DB or service.
// Each user has: enabled (boolean) and mapping event_type -> channels array

const USER_PREFERENCES = {
  'user-1': {
    enabled: true,
    channels: {
      order_placed: ['email', 'sms'],
      system_alert: ['email', 'slack']
    }
  },
  'user-2': {
    enabled: true,
    channels: {
      order_placed: ['email'],
      system_alert: ['slack']
    }
  },
  'user-3': {
    enabled: false,
    channels: {}
  }
};

function getUserPreferences(userId) {
  // Return defaults when missing
  return USER_PREFERENCES[userId] || { enabled: true, channels: {} };
}

module.exports = { getUserPreferences };
