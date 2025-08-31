# Notification Dispatcher (Node.js)

## Overview

A lightweight, extensible **Notification Dispatcher** built with Node.js. It processes incoming events and routes them to users through different notification channels (Email, SMS, Slack) based on user preferences and rules. The system includes retry handling, observability (logging & metrics), test coverage, and clear abstractions for extensibility.

---

## Features

- ✅ **Event Ingestion** via Express (`POST /events`)
- ✅ **Per-user notification preferences** (mocked for now)
- ✅ **Pluggable channels**: Email, SMS, Slack
- ✅ **Retry mechanism** with exponential backoff
- ✅ **Observability**: logs + in-memory metrics (`GET /metrics`)
- ✅ **Unit tests** with Jest

---

## Project Structure

```
notification-dispatcher-nodejs/
├─ package.json
├─ README.md
├─ src/
│  ├─ index.js           # Express server + event ingestion
│  ├─ dispatcher.js      # Core dispatch logic + rule evaluation
│  ├─ preferences.js     # Mocked per-user preferences
│  ├─ channels/
│  │   ├─ channel.js     # Channel interface (base class)
│  │   ├─ email.js       # Email channel
│  │   ├─ sms.js         # SMS channel
│  │   └─ slack.js       # Slack channel
│  ├─ retry.js           # Retry helper with exponential backoff
│  └─ metrics.js         # Simple in-memory metrics & logging
└─ tests/
   ├─ dispatcher.test.js
   ├─ retry.test.js
   └─ preferences.test.js
```

---

## Installation & Setup

1. Clone the repository:
   ```bash
   git clone <repo_url>
   cd notification-dispatcher-nodejs
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run tests:
   ```bash
   npm test
   ```

4. Start the service:
   ```bash
   npm start
   ```

---

## Usage

### Event Ingestion

Send an event using cURL:
```bash
curl -X POST http://localhost:3000/events \
  -H 'Content-Type: application/json' \
  -d '{"event_type":"order_placed","user_id":"user-1","payload":{"orderId":"123"}}'
```

### Health & Metrics
- **Health Check** → `GET /health`
- **Metrics** → `GET /metrics`

Example metrics response:
```json
{
  "events_received": 5,
  "notifications_sent": { "email": 3, "sms": 2, "slack": 1 },
  "failures": 1,
  "retries": 2
}
```

---

## Design Decisions & Tradeoffs

- **Preferences**: Mocked for now, but can be replaced with DB/service lookup.
- **Channels**: Implemented as classes extending a base `Channel` interface → easy to add new channels.
- **Retry**: Simple exponential backoff with configurable retries.
- **Metrics**: In-memory counters; production would use Prometheus/Datadog.
- **Scalability**: For larger scale, events should be pushed to a queue (RabbitMQ/SQS/Kafka) with workers consuming.

---

## Tests

Covered with Jest:
- **Preferences** evaluation
- **Retry** success/failure logic
- **Dispatcher** flow & metrics update

Run tests:
```bash
npm test
```

---

## Future Improvements

- Persistent metrics storage
- Configurable quiet hours / conditional rules
- Add authentication & rate limiting for ingestion
- Use a durable queue for guaranteed delivery
- Structured logging with JSON for better observability

---

## Author

Darshit Singhal
