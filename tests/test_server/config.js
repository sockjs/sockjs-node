'use strict';

const debug = require('debug')('sockjs:test-server:app');

exports.config = {
  server_opts: {
    sockjs_url: 'http://localhost:8080/lib/sockjs.js',
    websocket: true,
    // Hixie-76 is disabled by default since faye-websocket 0.12; the protocol suite still tests it.
    faye_server_options: { allowDrafts: true },
    log: (x, ...rest) => debug(`[${x}]`, ...rest)
  },

  port: 8081
};
