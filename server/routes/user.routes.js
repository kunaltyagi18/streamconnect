const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const userModel = require('../models/user')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')


router.get('/register', (req, res) => {
    res.send("This is the user registration route");
})

router.post('/register', 
    body('email').trim().isEmail(),
    body('password').trim().isLength({ min: 5}),
    body('username').trim().isLength({ min: 3 }),
    (req, res) => {

      const errors = validationResult(req);
      if(!errors.isEmpty()) {
        return res.status(400).json({ 
            errors: errors.array(),
            message: 'Invalid input data' })

      }
     const { email, username, password } = req.body;

     const hashPassword = await bcrypt.hash(password, 100)
     const newUser = new userModel.create({
        email,
        username,
        password: hashPassword
     })
     newUser.save()
     .then(user => {
        res.status(201).json({ message: 'User registered successfully', user });
     })
     .catch(err => {
        res.status(500).json({ message: 'Error registering user', error: err });
     });

     res.json(newUser);
})

router.get('/login', (req, res) => {
    res.send('This is a login route for users');
})

router.post('/login', 
    body('email').trim().isEmail().isLength({ min: 13 }),
    body('password').trim().isLength({ min: 5}),
    async (req, res) => {


    s
         const errors = validationResult(req);

          if(!error.isEmpty()) {
            return res.status(400).json({
                error: erroes.array(),
                message: 'Invalid input data'
            })
          }

          const { username, password } = req.body;

          const user = await userModel.findOne({

          })

          if(!user) {
              return res.status(404).json({
                message: 'User not found'
              })          
            }

            const isMatch = await bcrypt.compare(password, usr.password)

            if(!isMatch) {
                return res.status(401).json({
                    message: 'Invalid credentials'
                })
            }
            
            /* JWT */
            
            const token = jwt.sign({ 
                userId : user._id,
                email: user.email,
                username: user.username
      }, 
      process.env.JWT_SECRET, { expiresIn: '1h' })
      
       res.cookie('token', token)
       
       res.send('Logged In')
       

      
});

module.exports = router;