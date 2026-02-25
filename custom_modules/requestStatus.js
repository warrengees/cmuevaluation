var statusCode = {

    forbidden: function() {
        return 403;
    },
    badrequest: function() {
        return 400;
    },
    unauthorized: function() {
        return 401;
    },
    ok: function() {
        return 200;
    },
    notfound: function() {
        return 404;
    },
    internalerror: function() {
        return 500;
    },
}
module.exports = statusCode;