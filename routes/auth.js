const express = require('express');
const User = require('../models/User')
const router = express.Router() // mini instance
const passport = require('passport');

router.get('/register' ,(req,res)=>{
    res.render('auth/signup');
})


//actually want tp register a user in my db

router.post('/register', async(req,res)=>{
    try{
        
        let {email,username,password} = req.body;
        const user =  new User({email,username}); 
        const newUser = await User.register(user,password);
        // res.redirect('/login')
        req.login( newUser, function(){
            if(err){
                return next(err);}
                req.flash('success' , 'welcome,you are resgistered successfully');
                return res.redirect('/products')
            } )
        }catch(e){
            req.flash('error' ,e.message);
            return res.redirect('/signup');
        }
})


//to get login form
router.get('/login' ,(req,res)=>{
    res.render('auth/login');
})



//t0 actually login via the db
router.post('/login' ,
    passport.authenticate('local', 
        { 
            failureRedirect: '/login', 
            failureMessage: true
        }),
    (req,res)=>{
        req.flash('success' , 'welcome back');
        res.redirect('products');
})

//logout
router.get('/logout' , (req,res)=>{
    ()=>{
        req.logout();
    }
    req.flash('success', 'Goodbye Friends see you again ');
    res.redirect('/login');
})



module.exports = router;