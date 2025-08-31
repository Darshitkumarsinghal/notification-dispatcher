class Channel {
  constructor(name) {
    this.name = name;
  }

  // send should return a Promise that resolves on success and rejects on failure
  async send(userId, event, payload) {
    throw new Error('send() not implemented');
  }
}

module.exports = Channel;
