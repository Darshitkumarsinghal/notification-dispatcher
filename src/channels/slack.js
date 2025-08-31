const Channel = require('./channel');

class SlackChannel extends Channel {
  constructor() {
    super('slack');
  }

  async send(userId, event, payload) {
    await new Promise(r => setTimeout(r, 20));
    if (payload && payload.failSlack) throw new Error('slack failed');
    // Slack formatting example
    const text = `*${event.event_type}* for user ${userId}\nPayload: ${JSON.stringify(payload || {})}`;
    console.log(`[slack] ${text}`);
    return true;
  }
}

module.exports = SlackChannel;
