const express = require('express');
const router = express.Router();

const{createUser,getAllUsers,deleteUser, updateUser} = require('../controller/user');
router.post('/createuser',createUser);
router.get('/getalluser',getAllUsers);
router.delete('/:id',deleteUser);
router.put('/:id',updateUser)
module.exports = router;