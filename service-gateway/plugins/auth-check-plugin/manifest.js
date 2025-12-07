module.exports = {
  version: '1.0.0',
  init: function (pluginContext) {
    const policy = require('./auth-check');
    pluginContext.registerPolicy(policy);
  },
  policies: ['auth-check']
};
