require('dotenv').config();
const mongoose = require('mongoose');

require('./app_api/models/user');
require('./app_api/models/roles');

const User = mongoose.model('User');
const Role = mongoose.model('Role');

const createTestManagers = async function() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        const managerRole = await Role.findOne({ role: 'manager' });

        if (!managerRole) {
            throw new Error('Manager role not found');
        }

        // AutoVault Tralee manager account
        const traleeManager = new User({
            organisationId: new mongoose.Types.ObjectId(
                '6af614e3c87054f28a51c47e'
            ),
            roleId: managerRole._id,
            username: 'traleemanager',
            email: 'traleemanager@autovault.com'
        });

        await User.register(
            traleeManager,
            process.env.TEST_USER_PASSWORD
        );

        console.log('Tralee manager account created successfully');

        // Killarney Auto Sales manager account
        const killarneyManager = new User({
            organisationId: new mongoose.Types.ObjectId(
                '6b0568291664ad0172fe3d32'
            ),
            roleId: managerRole._id,
            username: 'killarneymanager',
            email: 'killarneymanager@autovault.com'
        });

        await User.register(
            killarneyManager,
            process.env.TEST_USER_PASSWORD
        );

        console.log('Killarney manager account created successfully');

    } catch (err) {
        console.error(err.message);
    } finally {
        await mongoose.disconnect();
    }
};

createTestManagers();