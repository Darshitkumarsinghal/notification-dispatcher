const { getUserPreferences } = require('./preferences');
const EmailChannel = require('./channels/email');
const SMSChannel = require('./channels/sms');
const SlackChannel = require('./channels/slack');
const { retry } = require('./retry');
const Metrics = require('./metrics');

class Dispatcher {
  constructor(options = {}) {
    // register available channels
    this.channels = {
      email: new EmailChannel(),
      sms: new SMSChannel(),
      slack: new SlackChannel()
    };

    // retry configuration
    this.retryOptions = options.retryOptions || { retries: 3, baseDelay: 100 };
  }

  async handleEvent(event) {
    if (!event || !event.user_id || !event.event_type) throw new Error('invalid event');

    const prefs = getUserPreferences(event.user_id);
    if (!prefs.enabled) return; // user opted out

    const channels = (prefs.channels && prefs.channels[event.event_type]) || [];
    // if no channel is configured, do nothing
    if (channels.length === 0) return;

    // dispatch to each channel per preference
    const results = await Promise.allSettled(
      channels.map(ch => this._dispatchToChannel(ch, event))
    );

    return results;
  }

  async _dispatchToChannel(channelName, event) {
    const ch = this.channels[channelName];
    if (!ch) throw new Error(`unknown channel: ${channelName}`);

    try {
      await retry(() => ch.send(event.user_id, event, event.payload), this.retryOptions);
      Metrics.increment('notifications_sent', channelName);
      console.log(`dispatched ${event.event_type} to ${channelName} for ${event.user_id}`);
      return { channel: channelName, success: true };
    } catch (err) {
      Metrics.increment('failures');
      console.error(`failed to dispatch ${event.event_type} to ${channelName} for ${event?.user_id}:`, err?.message);
      return { channel: channelName, success: false, error: err.message };
    }
  }
}

module.exports = Dispatcher;
