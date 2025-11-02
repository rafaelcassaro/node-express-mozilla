var express = require('express');
var router = express.Router();

router.get('/', function (req, res) {
    res.send('deu certo');
});

module.exports = router;
