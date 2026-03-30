const express = require('express');

const router = express.Router();

// Guardar página de login en router
router.get('/', (req, res) => {
    res.render('loginpage');
});

// Guardar pagina principal
router.get('/homepage', (req, res) => {
    if(!req.session){
        res.redirect('/');
    }else{
       res.render('homepage');
       console.log(req.session);
    }
    
});

// Exportamos el enrutador con toda la info
module.exports = router;