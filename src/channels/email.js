const Channel = require('./channel');

class EmailChannel extends Channel {
  constructor() {
    super('email');
  }

  async send(userId, event, payload) {
    // Simulate delivery latency and occasional failure
    await new Promise(r => setTimeout(r, 50));
    if (payload && payload.failEmail) {
      // simulate failure
      throw new Error('email delivery failed');
    }
    console.log(`[email] delivered to ${userId} for ${event.event_type} - ${JSON.stringify(payload || {})}`);
    return true;
  }
}

module.exports = EmailChannel;
