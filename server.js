const express= require('express');
const app = express();
const path = require('path');
const mongoose = require('mongoose');
const seedDB = require('./seed');
const ejsMate = require('ejs-mate');
const methodOverride = require('method-override');
const flash = require('connect-flash');
const session = require('express-session');
const passport = require('passport');
const localStrategy = require('passport-local');

const productRoutes=require('./routes/product');
const reviewRoutes= require('./routes/review');
const authRoutes = require('./routes/auth');
const User = require('./models/User');

mongoose.connect('mongodb://127.0.0.1:27017/shopping-app')
.then(()=>{
    console.log("DB is connected");
})
.catch((err)=>{
    console.log("db error");
    console.log(err);
})

let configSession ={
    secret: 'keyboard cat',
    resave: false,
    saveUninitialized: true,
    cookie:{ 
        httponly:true,
        expires:Date.now() + 25*7*60*60*1000,
        maxAge : 24*7*60*60*1000
    }

}
app.engine('ejs', ejsMate);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname,'public')));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride('_method'));
app.use(session(configSession));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req,res,next)=>{
    res.locals.currentUser = req.user;
    res.locals.success = req.flash('success');
    res.locals.error = req.flash('error');
    next();
})

//PASSPORT
passport.use(new localStrategy(User.authenticate()));


//seeding database
// seedDB()


app.use(productRoutes);
app.use(reviewRoutes);
app.use(authRoutes);


app.listen(8080, ()=>{
    console.log("server is connected at prot 8080");
    
})

