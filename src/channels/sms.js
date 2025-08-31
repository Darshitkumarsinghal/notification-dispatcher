const Channel = require('./channel');

class SMSChannel extends Channel {
  constructor() {
    super('sms');
  }

  async send(userId, event, payload) {
    await new Promise(r => setTimeout(r, 30));
    if (payload && payload.failSms) throw new Error('sms failed');
    console.log(`[sms] delivered to ${userId} for ${event.event_type} - ${JSON.stringify(payload || {})}`);
    return true;
  }
}

module.exports = SMSChannel;
