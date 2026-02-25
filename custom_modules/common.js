//const { uuid } = require('v4');
const { v4: uuidv4 } = require('uuid');
const crypto = require('crypto');
var CommonJs = {

    encriptBas64:function(plaintext){
        let buff = Buffer.from(plaintext, 'base64');
        let base64data = buff.toString();
        return base64data;
    },
    encryptDataMini:function(plaintext){
        var encryptionKey = "RBvVScdbH22cLCgdQikrVK2fxt53Ce7J";
        //crypto.randomBytes(32);
        const iv = crypto.randomBytes(16); 
       console.log(`VI: ${iv}`);
        //crypto.randomBytes(16); // Generate a new Initialization Vector (IV) for each encryption
        const cipher = crypto.createCipheriv('aes-256-cbc', encryptionKey,iv);
        let encrypted = cipher.update(plaintext, 'utf8', 'hex');
        encrypted += cipher.final('hex');
        return `${iv.toString('hex')}:${encrypted}`;

    },
    encryptDataOld:function(plaintext){
        var encryptionKey = "RBvVScdbH22cLCgdQikrVK2fxt53Ce7J";
        //crypto.randomBytes(32);
        const iv = crypto.randomBytes(16); // Generate a new Initialization Vector (IV) for each encryption
        const cipher = crypto.createCipheriv('aes-256-cbc', encryptionKey, iv);
        let encrypted = cipher.update(plaintext, 'utf8', 'hex');
        encrypted += cipher.final('hex');
        return `${iv.toString('hex')}:${encrypted}`;

    },
    //const crypto = require('crypto');

    encryptData: function (plaintext) {
    const encryptionKey = 'RBvVScdbH22cLCgdQikrVK2fxt53Ce7J';
    const key = crypto.createHash('sha256').update(encryptionKey).digest();
    const iv = crypto.randomBytes(16); // 16 bytes for AES-256-CBC
    const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);

    let encrypted = cipher.update(plaintext, 'utf8', 'hex');
    encrypted += cipher.final('hex');

    return `${iv.toString('hex')}:${encrypted}`;;
    },


    decryptData: function (ciphertext) {
    const encryptionKey = 'RBvVScdbH22cLCgdQikrVK2fxt53Ce7J';
    const key = crypto.createHash('sha256').update(encryptionKey).digest();
    if (!ciphertext || typeof ciphertext !== 'string' || !ciphertext.includes(':')) {
    throw new Error('Invalid ciphertext format (expected iv:encrypted).');
    }

    let [ivHex, encrypted] = ciphertext.split(':');
    ivHex = ivHex.trim();
    encrypted = encrypted.trim();

    const iv = Buffer.from(ivHex, 'hex');
    const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv);

    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8'); // <- will fail if key/iv mismatch

    return decrypted;
    },

    decryptDataMini:function(ciphertext){
        const encryptionKey = "RBvVScdbH22cLCgdQikrVK2fxt53Ce7J";
        //crypto.randomBytes(32);
        const [ivHex, encrypted] = ciphertext.split(':');
        const iv = Buffer.from(ivHex, 'hex');
        const decipher = crypto.createDecipheriv('aes-256-cbc', encryptionKey, iv);
        let decrypted = decipher.update(encrypted, 'hex', 'utf8');
        decrypted += decipher.final('utf8');
        return decrypted;
    },
    decryptDataOld:function(ciphertext){
        const encryptionKey = 'RBvVScdbH22cLCgdQikrVK2fxt53Ce7J';
        //crypto.randomBytes(32);
        const [ivHex, encrypted] = ciphertext.split(':');
        const iv = Buffer.from(ivHex, 'hex');
        const decipher = crypto.createDecipheriv('aes-256-cbc', encryptionKey, iv);
        let decrypted = decipher.update(encrypted, 'hex', 'utf8');
        decrypted += decipher.final('utf8');
        return decrypted;
    },
    getEntropy: function (len = 30) {

        var uuid1 = uuidv4();
        var uuid2 = uuid1.slice(0, len) // return required number of characters
        .replace(/\+/g, '') // replace '+' with ''
        .replace(/\//g, '') // replace '/' with '';
        .replace(/\-/g, '') // replace '-' with '';
        return uuid2;
    },
   boolParse:  function(value) {
        if (typeof value === "boolean") {
            return value;
        } else if (typeof value === "string") {
            const lowered = value.toLowerCase();
            if (lowered === "true") return true;
            if (lowered === "false") return false;
        }
        return null;
     }, // Return null if parsing fails
    isNullOrEmpty:function(str) {
        var lng = str.trim().length;
        var resp ="";
        console.log("LENGTH PARAM: "+lng+ " STR2: "+ str.trim());
       // var resp=  (typeof str === 'undefined' || str.trim().length === 0 || str.trim() === "" || str.trim() === '');
        if ( parseInt(lng) > 2 ){
               resp = false;
        }else{
            resp = true;
        }
      // resp = (str.trim() === "") ?true:false;
        console.log('RESP3: '+resp);
        return resp;
    },
    isEmptyStr: function(str) {
        return (typeof str === 'undefined' || !str || str.length === 0 || str === ""  || str === ''|| !/[^\s]/.test(str) || /^\s*$/.test(str) || str.replace(/\s/g, "") === "" || str.replace(/\s/g, '') === '') ? true : false;
    },
    removeEmptyString: function(a) {
        return ((a.trim() === '"') || (a.trim() === '""')) ? null : a;
    },
    pad: function(n,s) {
        var a = n + "";
        while (a.length < s)
            a = "0" + a;
        return a;
    },
    convertNetDateTime: function(val){
        if (val === null || val === "")
        return val;
    var pattern = /Date\(([^)]+)\)/;
    var results = pattern.exec(val),
    dt = new Date(parseFloat(results[1]));
    return dt.getFullYear() + "-" + pad((dt.getMonth() + 1), 2) + "-" + pad(dt.getDate(), 2);
    },
    getPercentageValFixed: function(p,v,f){
        var _tmpVal =0;
        
    try{
    if(!isNaN(p) || !isNaN(v) || !isNaN(f)){
    _tmpVal = (p/100) * v;
    _tmpVal = _tmpVal.toFixed(f);
    }
    }catch(except){
    throw except;
    }
    return _tmpVal;
    },
    /*convertDateTime: function(val){
        if (val === null || val === "")
        return val;
        var ddate = new Date(val);
        var d = pad(ddate.getDate(), 2),
        m = pad((ddate.getMonth() + 1), 2),
        y = ddate.getFullYear();
        return y + "-" + m + "-" + d;

    },*/
    convertDateTime: function (val) {
        if (val === null || val === "")
            return val;
        var ddate = new Date(val);
        //var d = pad(ddate.getDate(), 2),
        // m = pad((ddate.getMonth() + 1), 2),
        var d = CommonJs.pad(ddate.getDate(), 2),
            m = CommonJs.pad((ddate.getMonth() + 1), 2),
            y = ddate.getFullYear();
        return y + "-" + m + "-" + d;

    },
    /**
     * stringToDate("17/9/2014","dd/MM/yyyy","/");
    stringToDate("9/17/2014","mm/dd/yyyy","/")
    stringToDate("9-17-2014","mm-dd-yyyy","-")
    * @param {*} _date 
    * @param {*} _format 
    * @param {*} _delimiter 
    */
    stringToDate(_date, _format, _delimiter)
    {
    var formatLowerCase = _format.toLowerCase();
    var formatItems = formatLowerCase.split(_delimiter);
    var dateItems = _date.split(_delimiter);
    var monthIndex = formatItems.indexOf("mm");
    var dayIndex = formatItems.indexOf("dd");
    var yearIndex = formatItems.indexOf("yyyy");
    var month = parseInt(dateItems[monthIndex]);
    month -= 1;
    var formatedDate = new Date(dateItems[yearIndex], month, dateItems[dayIndex]);
    return formatedDate;
    },
    formatCurrency: function(value){
        value = value.toString().replace(',', '');
        return !isNaN(value) ? '$' + parseFloat(value, 10).toFixed(2).replace(/(\d)(?=(\d{3})+\.)/g, "$1,").toString() : "";
    },
    reFormatCurrency: function(a){
        return a.toString().replace(",", "").replace("$", "").replace(".00", "");
    },
    formatPercentage: function(value){
        value = value.replace(',', '');
        return !isNaN(value) ? parseFloat(value, 2).toFixed(2).replace(/(\d)(?=(\d{3})+\.)/g, "%1,").toString() + '%' : "";
    },
    addWeek: function(val,tmpdate){
        const now = new Date(tmpdate);
        now.setDate(now.getDate() + val * 7);
        return CommonJs.convertDateTime(now);
    },
    addFortnightly: function(val,tmpdate){
        const now = new Date(tmpdate);
        now.setDate(now.getDate() + val * 14);
        return CommonJs.convertDateTime(now);
    },
    addMonth:function(val,tmpdate){
        const date = new Date(tmpdate);
        date.setMonth(date.getMonth() + val);
        return CommonJs.convertDateTime(date);
    }



}
module.exports = CommonJs;