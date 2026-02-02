const express = require('express');
const router = express.Router();
const { Hospital } = require('../../../database/modules/hospital');




router.get('/index', async (req, res) => {
    await Hospital.findAll().then(docs => {
        res.send(docs);
    })
})





module.exports = router;
