const express = require('express');
const characterController = require('../controllers/characterController');

const router = express.Router();

// Rotas CRUD completas
router.post('/characters', characterController.create.bind(characterController));
router.get('/characters', characterController.findAll.bind(characterController));
router.get('/characters/:id', characterController.findById.bind(characterController));
router.put('/characters/:id', characterController.update.bind(characterController));
router.delete('/characters/:id', characterController.delete.bind(characterController));

module.exports = router;