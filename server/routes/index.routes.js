const express = require('express')

const router = express.Router()


router.get('/home', (req, res) => {
       res.send('This is the home route for users');

       
})

module.exports = router; 