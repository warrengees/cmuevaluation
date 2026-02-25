require('dotenv').config();
const myLog = require('../../custom_modules/cusLog');
//const winseqLog = require('../../custom_modules/winstonseqLog');
const jwt = require('jsonwebtoken');

const authenticateJWT = (req, res, next) => {

    const authHeader = req.headers['authorization'];

    if (authHeader) {

        const token = (authHeader.includes("Bearer")) ? authHeader.split(' ')[1] : authHeader.trim()
        // myLog.warning(`JWTTOKEN: ${token}`);
        const accessTokenSecret = process.env.JWT_SECRET_KEY;
        jwt.verify(token, accessTokenSecret, (err, user) => {
            /*if (err) {
                myLog.error(err);
                //winseqLog.error("Error {err}",{err:err});
                return res.sendStatus(403);
            }*/
        if (err) {
            if (err.name === 'TokenExpiredError') {
                return res.status(401).send({ message: 'Token expired!' });
            }
            return res.status(401).send({ message: 'Unauthorized!' });
           }
            // myLog.info("JWTUSER: "+user);
            console.dir(user);
            req.user = user;
            next();
        });
    } else {
        res.sendStatus(401);
    }
};
module.exports = authenticateJWT;