const express = require ('express');
const { requireAuth } = require('../middlewares/authMiddleware');

const router = express.Router();

const details = require('../data/dogList');


//register route 
router.route('/register')
.get(requireAuth, (req, res) => {
    res.render('register', {title: 'Register' });
})
.post((req, res) => {
    const { name, description } = req.body;

    const newDog = { 
        name, 
        id: Math.floor(1000 + Math.random() * 9000), 
        description
    }; 

    details.push(newDog);

    console.log("New dog list: ", details);

    res.render('success', { title: 'Success' });
}); 


//adopt route 
router.route('/adopt')
.get(requireAuth, (req, res) => {
    res.render('adopt', {title: 'Adopt' });
})
.post ((req, res) => {
    const { dogId, thanksLetter } = req.body;

    const id = parseInt(dogId);

    console.log("Adoption request received for dog ID: ", dogId);

    const index = details.findIndex(dog => dog.id === id);

    if (index !== -1) {
        details.splice(index, 1);   
        console.log("Dog removed successfully");

        return res.render('success2', {
            title: 'Success',
            deleted: true
        });

    } else { 
        return res.status(404).render('404', {
            title: 'Error'
        });
    }; 
}); 

module.exports = router;