const Dispatcher = require('../src/dispatcher');
const Metrics = require('../src/metrics');

jest.setTimeout(10000);

describe('dispatcher', () => {
  it('dispatches to configured channels and increments metrics', async () => {
    const d = new Dispatcher({ retryOptions: { retries: 1, baseDelay: 5 } });
    // reset metrics
    Metrics.counters.events_received = 0;
    Metrics.counters.notifications_sent = { email: 0, sms: 0, slack: 0 };
    Metrics.counters.failures = 0;

    const event = { event_type: 'order_placed', user_id: 'user-1', payload: { orderId: 'abc' } };
    const res = await d.handleEvent(event);
    // expecting email + sms for user-1
    expect(Metrics.counters.notifications_sent.email).toBeGreaterThanOrEqual(1);
    expect(Metrics.counters.notifications_sent.sms).toBeGreaterThanOrEqual(1);
  });

  it('does not dispatch for disabled user', async () => {
    const d = new Dispatcher();
    const res = await d.handleEvent({ event_type: 'order_placed', user_id: 'user-3' });
    expect(res).toBeUndefined();
  });

  it('retries failed deliveries and reports failures', async () => {
    const d = new Dispatcher({ retryOptions: { retries: 2, baseDelay: 10 } });
    Metrics.counters.failures = 0;
    // craft payload to force email failure
    const event = { event_type: 'system_alert', user_id: 'user-1', payload: { failEmail: true } };
    const res = await d.handleEvent(event);
    // because email fails, failures should increment
    expect(Metrics.counters.failures).toBeGreaterThanOrEqual(1);
  });
});
