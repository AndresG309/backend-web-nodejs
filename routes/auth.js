const express = require('express');

const AuthController = require('../controllers/auth')

const router = express.Router();

// Solo se puede acceder a este router mediante POST
router.post('/login', AuthController.login);
    // Aquí no renderiza nada
    // Se llama un controller que trata la info y datos del form

router.post('/register', AuthController.register);

router.post('/logout', AuthController.logout);

// Exportar enrutador
module.exports = router;