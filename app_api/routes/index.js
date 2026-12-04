const express = require('express');
const router = express.Router();

const ctrlUser = require('../controllers/auth');
const ctrlContent = require('../controllers/carController');

const authMiddleware = require('../../middleware/auth');
const csrfMiddleware = require('../../middleware/csrf');
const roleMiddleware = require('../../middleware/roles');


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


//Edit Vehicle
router
    .route('/content/:vehicleId')
    .get(ctrlContent.contentReadOne)
    .post(
        authMiddleware.requiredApiAuth,
        csrfMiddleware.validateCsrfToken,
        ctrlContent.editVehicle
    );


//Delete Vehicle
router
    .route('/content/:vehicleId/delete')
    .post(
        authMiddleware.requiredApiAuth,
        csrfMiddleware.validateCsrfToken,
        roleMiddleware.requiredRole('admin'),
        ctrlContent.deleteVehicle
    );

module.exports = router;


