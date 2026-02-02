const apiPrefix = '/api/v1';

module.exports = app => {
    app.use(`${apiPrefix}/user`, require('./user/index/index.js'));
    app.use(`${apiPrefix}/cerebral`, require('./cerebral/index/index.js'));
    app.use(`${apiPrefix}/hospital`, require('./hospital/index/index.js'));
    app.use(`${apiPrefix}/transfer`, require('./transfer/index/index.js'));
}