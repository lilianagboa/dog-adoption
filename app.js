//express app 
const express = require('express');
const app = express();
const morgan = require('morgan');
const mongoose = require('mongoose');
const authRoutes = require('./routes/authRoutes');
const cookieParser = require('cookie-parser');

const { requireAuth, checkUser } = require('./middlewares/authMiddleware');


//middleware 
app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(checkUser);


// List of dogs 
const details = require('./data/dogList');


//register view engine 
app.set('view engine', 'ejs');

const routes = require('./routes/expressRoutes');

app.use('/', routes);



//database connection
const dbURI = 'mongodb+srv://liliana:Liliana123@cluster0.sspuf0x.mongodb.net/node-auth';
mongoose.connect(dbURI)
    .then(() => {
        console.log("Connected to MongoDB");

        app.listen(3000, () => {
        console.log("Server running on port 3000");
        });
    })
    .catch((err) => console.log(err));

app.use(morgan('dev'));


//routes  
app.get('/', (req, res) => {
    res.render('index' , {title: 'Home', details });    
}); 
app.get('/adopt', requireAuth, (req, res) => {
   res.render('adopt', {title: 'Adopt' });
}); 

app.use('/auth', authRoutes);
app.get('/login', (req, res) => {
    res.render('login' , {title: 'Login'});    
}); 
app.get('/signup', (req, res) => {
    res.render('signup' , {title: 'Signup'});    
}); 



//404 page
app.use((req, res) => {
    res.status(404).render('404', {title: 'Error' });
});     


