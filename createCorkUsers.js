require('dotenv').config();

const mongoose = require('mongoose');

require('./app_api/models/user');
require('./app_api/models/roles');

const User = mongoose.model('User');
const Role = mongoose.model('Role');

const createCorkUsers = async function(){

    try{
        await mongoose.connect(process.env.MONGODB_URI);

        const organisationId = '6b156bd76b6ae630fcbf3233';

        const accounts = [
            {
                username: 'corkadmin',
                email: 'corkadmin@autovault.com',
                role: 'admin'
            },
            {
                username: 'corkmanager',
                email: 'corkmanager@autovault.com',
                role: 'manager'
            },
            {
                username: 'corkstaff',
                email: 'corkstaff@autovault.com',
                role: 'staff'
            }
        ];

        if(!process.env.TEST_USER_PASSWORD){
            throw new Error('Test user password is missing');
        }

        for(const account of accounts){

            const role = await Role.findOne({
                role: account.role
            });

            if(!role){
                throw new Error(`Role not found: ${account.role}`);
            }

            const existingUser = await User.findOne({
                email: account.email
            });

            if(existingUser){
                console.log(`User already exists: ${account.email}`);
                continue;
            }

            const user = new User({
                username: account.username,
                email: account.email,
                organisationId: organisationId,
                roleId: role._id
            });

            await User.register(
                user,
                process.env.TEST_USER_PASSWORD
            );

            console.log(`${account.role} account created successfully`);
        }

    }catch(err){
        console.error('Error creating Cork users:', err);
    }finally{
        await mongoose.disconnect();
    }
};

createCorkUsers();