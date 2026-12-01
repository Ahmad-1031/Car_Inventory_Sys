const express = require('express');
const router = express.Router();

const ctrlUser = require('../controllers/auth');
const ctrlContent = require('../controllers/carController');

const authMiddleware = require('../../middleware/auth');
const csrfMiddleware = require('../../middleware/csrf')


//Users
router
    .route('/users')
    .post(ctrlUser.userCreateOne)

router
    .route('/users/:userid')
    .get(ctrlUser.userReadOne)
    .put(ctrlUser.userUpdateOne)
    .delete(ctrlUser.userDeleteOne);


// inventory
router
    .route('/content')
    .get(authMiddleware.requiredApiAuth,ctrlContent.contentList)
    .post(
        authMiddleware.requiredApiAuth,
        csrfMiddleware.validateCsrfToken,
        ctrlContent.addVehicle
    );

router
    .route('/content/:contentId')
    .get(ctrlContent.contentReadOne)
    .post(
        authMiddleware.requiredApiAuth,
        csrfMiddleware.validateCsrfToken,
        ctrlContent.editVehicle
    )
    .delete(ctrlContent.contentDeleteOne);

module.exports = router;


