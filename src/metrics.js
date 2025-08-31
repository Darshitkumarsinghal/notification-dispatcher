// Very small in-memory metrics system
const counters = {
  events_received: 0,
  notifications_sent: { email: 0, sms: 0, slack: 0 },
  failures: 0,
  retries: 0
};

function increment(key, channel) {
  if (key === 'notifications_sent' && channel) counters.notifications_sent[channel] = (counters.notifications_sent[channel] || 0) + 1;
  else counters[key] = (counters[key] || 0) + 1;
}

function getMetrics() {
  return JSON.parse(JSON.stringify(counters));
}

module.exports = { increment, getMetrics, counters };
