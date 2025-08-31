const express = require('express');
const bodyParser = require('body-parser');
const Dispatcher = require('./dispatcher');
const Metrics = require('./metrics');

const app = express();
app.use(bodyParser.json());

// Instantiate dispatcher with default channels and preferences
const dispatcher = new Dispatcher();

// Simple health + metrics
app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.get('/metrics', (req, res) => res.json(Metrics.getMetrics()));

// Event ingestion endpoint
// Expects: { event_type: string, user_id: string, payload?: object }
app.post('/events', async (req, res) => {
  const event = req.body;
  try {
    Metrics.increment('events_received');
    await dispatcher.handleEvent(event);
    res.status(202).json({ status: 'accepted' });
  } catch (err) {
    console.error('Failed to handle event:', err);
    res.status(500).json({ error: 'failed to process event' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Notification Dispatcher listening on ${PORT}`));

module.exports = app; // for tests
