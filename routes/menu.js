

const express = require('express');
const router = express.Router();
const { index, show } = require('../controllers/controllers');



 //rotta per ottenere tutte le pizze
 router.get('/pizze', index);

 //rotta per una pizza da id
 router.get ('/pizze/:id', show)

 module.exports = router;

/*Rotta di test per vedere tutte le pizze
router.get('/pizze', (req, res) => {
    const menu = [
        { id: 1, name: "Margherita", img: "margherita.jpg", ingredients: ["pomodoro", "mozzarella", "basilico"] },
        { id: 2, name: "Diavola", img: "diavola.jpg", ingredients: ["pomodoro", "mozzarella", "salame piccante"] },
        { id: 3, name: "Quattro Stagioni", img: "quattro_stagioni.jpg", ingredients: ["pomodoro", "mozzarella", "funghi", "carciofi", "prosciutto", "olive"] }
    ];
    res.json(menu);
});

module.exports = router; */















/*  controller
const { index, show } = require('../controllers/menuController');

// creo le rotte
// Rotta per ottenere tutte le pizze
// GET /api/pizze
router.get('/pizze', index);

// Rotta per ottenere una pizza per id
// GET /api/pizze/:id
router.get('/pizze/:id', show);

module.export = router;

const menuRouter = require('./routes/menu');

// tutte le rotte del menu partono da /api
app.use('/api', menuRouter);


//a le rotte saranno:
//GET http://localhost:3000/api/pizze → tutte le pizze
//GET http://localhost:3000/api/pizze/2 → pizza con id 2 o altri numer */
