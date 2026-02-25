var cusLog = {

    info: function(info) {
        const timestamp = new Date().toISOString();
        console.log(`TIME: ${timestamp}  INFO: ${info}`);
        //console.log('INFO: %s ', info);
    },
    warning: function(warning) {
        const timestamp = new Date().toISOString();
        console.log(`TIME: ${timestamp}  WARNING: ${warning}`);
        //console.warn('WARNING: %s ', warning);
    },
    error: function(error) {
        const timestamp = new Date().toISOString();
        console.log(`TIME: ${timestamp}  ERROR: ${error}`);
        //console.error('ERROR: %s ', error);
    },
    dir: function(dir){
       console.dir(dir);
    }
    ,sqlError: function(err){
        let obj = {};
        obj.code =err.code;
        obj.errno =err.errno;
        obj.sqlState =err.sqlState;
        obj.sqlMessage=err.sqlMessage;
        obj.sql= err.sql;
        return obj;
    }
}
//const timestamp = new Date().toISOString();
    //console.log(`${timestamp}: ${message}`);
module.exports = cusLog;