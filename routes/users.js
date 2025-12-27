const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
router.get('/', (req, res) => {
    res.json({
        message:"the server testing is working...."
    })
})
router.post('/create', userController.createUser);
router.get('/:id', userController.getUser);

module.exports = router;