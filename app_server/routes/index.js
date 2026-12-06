const express = require('express');
const router = express.Router();


const ctrlPages = require('../controllers/pages');
const ctrlInventory = require('../controllers/inventory');
const ctrlUsers = require('../controllers/user');


const ctrlAuth = require('../controllers/auth');
const authMiddleware = require('../../middleware/auth');
const csrfMiddleware = require('../../middleware/csrf');
const roleMiddleware = require('../../middleware/roles');

router.use(roleMiddleware.loadUserRoles);

//Page Routes Guests
router.get('/',ctrlPages.index)
router.get('/login',ctrlPages.login)
router.get('/register',ctrlPages.register)


//Login & logout
router.post('/login',csrfMiddleware.validateCsrfToken ,ctrlAuth.login);
router.post('/logout',csrfMiddleware.validateCsrfToken ,ctrlAuth.logout);


//Inventory Pages
router.get('/inventory',authMiddleware.requiredAuth, ctrlInventory.inventory);
router.get('/inventory/add', authMiddleware.requiredAuth, ctrlInventory.addVehicle);
router.get('/inventory/edit/:vehicleId',authMiddleware.requiredAuth, ctrlInventory.editVehicle);
router.get('/inventory/delete/:vehicleId',authMiddleware.requiredAuth, roleMiddleware.requiredRole('admin','manager') , ctrlInventory.deleteVehicle);

//User Management Routes
router.get('/users',
    authMiddleware.requiredAuth,
    roleMiddleware.requiredRole('admin'),
    ctrlUsers.manageUsers
);


module.exports = router;

