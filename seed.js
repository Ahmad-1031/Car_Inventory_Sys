
require('dotenv').config();

const mongoose = require('mongoose');

require('./app_api/models/cars');
require('./app_api/models/user');
require('./app_api/models/organisation');
require('./app_api/models/roles');

const Car = mongoose.model('Car');
const User = mongoose.model('User');
const Organisation = mongoose.model('Organisation');
const Role = mongoose.model('Role');

const seedDatabase = async function () {
    try {

        // Database safety checks

        if (process.env.NODE_ENV === 'production') {
            throw new Error('Seeding production is not allowed');
        }

        if (!process.env.MONGODB_URI) {
            throw new Error('MONGODB_URI is missing');
        }

        if (!process.env.SEED_USER_PASSWORD) {
            throw new Error('SEED_USER_PASSWORD is missing');
        }

        await mongoose.connect(process.env.MONGODB_URI, {
            autoIndex: false,
            autoCreate: false
        });

        if (mongoose.connection.name !== 'autovault_test') {
            throw new Error('Seeding is only allowed in autovault_test');
        }

        console.log('Connected to test database');

        // Seed roles

        const roleNames = ['admin', 'manager', 'staff'];

        const roles = {};

        for (const roleName of roleNames) {
            const role = await Role.findOneAndUpdate(
                { role: roleName },
                { $setOnInsert: { role: roleName } },
                {
                    upsert: true,
                    returnDocument: 'after',
                    runValidators: true
                }
            );

            roles[roleName] = role._id;

            console.log(`Role ready: ${roleName}`);
        }

        // Seed organisations

        const organisationData = [
            {
                key: 'tralee',
                name: 'AutoVault Tralee',
                address: 'Tralee, Kerry, Ireland',
                email: 'tralee@autovault.com'
            },
            {
                key: 'killarney',
                name: 'Killarney Auto Sales',
                address: 'Killarney, Kerry, Ireland',
                email: 'killarney@autovault.com'
            },
            {
                key: 'cork',
                name: 'AutoVault Cork',
                address: 'Cork, Ireland',
                email: 'cork@autovault.com'
            }
        ];

        const organisations = {};

        for (const data of organisationData) {
            const organisation = await Organisation.findOneAndUpdate(
                { name: data.name },
                {
                    $setOnInsert: {
                        name: data.name,
                        address: data.address,
                        email: data.email
                    }
                },
                {
                    upsert: true,
                    returnDocument: 'after',
                    runValidators: true
                }
            );

            organisations[data.key] = organisation._id;

            console.log(`Organisation ready: ${data.name}`);
        }

        // Seed users

        const userData = [
            {
                username: 'traleeadmin',
                email: 'traleeadmin@autovault.com',
                organisation: 'tralee',
                role: 'admin'
            },
            {
                username: 'traleemanager',
                email: 'traleemanager@autovault.com',
                organisation: 'tralee',
                role: 'manager'
            },
            {
                username: 'traleestaff',
                email: 'traleestaff@autovault.com',
                organisation: 'tralee',
                role: 'staff'
            },
            {
                username: 'autovaultuser',
                email: 'user@autovault.com',
                organisation: 'killarney',
                role: 'admin'
            },
            {
                username: 'killarneymanager',
                email: 'killarneymanager@autovault.com',
                organisation: 'killarney',
                role: 'manager'
            },
            {
                username: 'killarneystaff',
                email: 'killarneystaff@autovault.com',
                organisation: 'killarney',
                role: 'staff'
            },
            {
                username: 'corkadmin',
                email: 'corkadmin@autovault.com',
                organisation: 'cork',
                role: 'admin'
            },
            {
                username: 'corkmanager',
                email: 'corkmanager@autovault.com',
                organisation: 'cork',
                role: 'manager'
            },
            {
                username: 'corkstaff',
                email: 'corkstaff@autovault.com',
                organisation: 'cork',
                role: 'staff'
            }
        ];

        for (const data of userData) {

            const existingUser = await User.findOne({
                email: data.email
            });

            if (existingUser) {
                console.log(`User already exists: ${data.email}`);
                continue;
            }

            const user = new User({
                username: data.username,
                email: data.email,
                organisationId: organisations[data.organisation],
                roleId: roles[data.role]
            });

            await User.register(
                user,
                process.env.SEED_USER_PASSWORD
            );

            console.log(`User created: ${data.email}`);
        }

        // Seed vehicles

        const vehicleData = [
            {
                organisation: 'tralee',
                make: 'BMW',
                model: '320d',
                engine: '2.0L',
                power: 190,
                year: 2020,
                price: 28950,
                mileage: 85000,
                fuel: 'Diesel',
                transmission: 'Automatic',
                image: 'https://media.donedeal.ie/eyJidWNrZXQiOiJkb25lZGVhbC5pZS1waG90b3MiLCJlZGl0cyI6eyJvdmVybGF5V2l0aCI6eyJidWNrZXQiOiJkb25lZGVhbC5pZS1waG90b3MiLCJvcHRpb25zIjp7ImdyYXZpdHkiOiJzb3V0aHdlc3QifSwia2V5Ijoid2F0ZXJtYXJrL0REV2F0ZXJtYXJrLXYxLnN2ZyJ9LCJyZXNpemUiOnsiZml0IjoiaW5zaWRlIiwid2lkdGgiOjEyMDAsImhlaWdodCI6MTIwMH19LCJvdXRwdXRGb3JtYXQiOiJ3ZWJwIiwia2V5IjoicGhvdG9fMzg5OTA2MTg4In0=?signature=6511a69d9bbf5cba78a3674299b09ffc62b806f3ae133e5eb2e825cf1f3c8cb6'
            },
            {
                organisation: 'tralee',
                make: 'BMW',
                model: '330i',
                engine: '2.0L',
                power: 258,
                year: 2021,
                price: 34950,
                mileage: 52000,
                fuel: 'Petrol',
                transmission: 'Automatic',
                image: 'https://static.overfuel.com/photos/794/399990/736ea75489c3418182591fdecb7710b5.webp'
            },
            {
                organisation: 'tralee',
                make: 'Volkswagen',
                model: 'Golf',
                engine: '2.0L',
                power: 150,
                year: 2019,
                price: 18950,
                mileage: 92000,
                fuel: 'Diesel',
                transmission: 'Manual',
                image: 'https://f7432d8eadcf865aa9d9-9c672a3a4ecaaacdf2fee3b3e6fd2716.ssl.cf3.rackcdn.com/C3423/U172/IMG_12704-large.jpg'
            },
            {
                organisation: 'killarney',
                make: 'BMW',
                model: '520d',
                engine: '2.0L',
                power: 190,
                year: 2021,
                price: 36950,
                mileage: 68000,
                fuel: 'Diesel',
                transmission: 'Automatic',
                image: 'https://media.donedeal.ie/eyJidWNrZXQiOiJkb25lZGVhbC5pZS1waG90b3MiLCJlZGl0cyI6eyJvdmVybGF5V2l0aCI6eyJidWNrZXQiOiJkb25lZGVhbC5pZS1waG90b3MiLCJvcHRpb25zIjp7ImdyYXZpdHkiOiJzb3V0aHdlc3QifSwia2V5Ijoid2F0ZXJtYXJrL0REV2F0ZXJtYXJrLXYxLnN2ZyJ9LCJyZXNpemUiOnsiZml0IjoiaW5zaWRlIiwid2lkdGgiOjEyMDAsImhlaWdodCI6MTIwMH19LCJvdXRwdXRGb3JtYXQiOiJ3ZWJwIiwia2V5IjoicGhvdG9fMzcyMjY5MTY0In0=?signature=d015a27be1728e4526ecc006dc9f707b44d37c04d262f96563fda9d3235eeeb9'
            },
            {
                organisation: 'killarney',
                make: 'Audi',
                model: 'A4',
                engine: '2.0L',
                power: 150,
                year: 2020,
                price: 26950,
                mileage: 75000,
                fuel: 'Diesel',
                transmission: 'Automatic',
                image: 'https://media.cars.ie/eyJidWNrZXQiOiJkb25lZGVhbC5pZS1waG90b3MiLCJlZGl0cyI6eyJvdmVybGF5V2l0aCI6eyJidWNrZXQiOiJkb25lZGVhbC5pZS1waG90b3MiLCJvcHRpb25zIjp7ImdyYXZpdHkiOiJzb3V0aHdlc3QifSwia2V5Ijoid2F0ZXJtYXJrL0NhcnNpZVdhdGVybWFyay12My5zdmcifSwicmVzaXplIjp7ImZpdCI6Imluc2lkZSIsIndpZHRoIjoxMjAwLCJoZWlnaHQiOjEyMDB9fSwib3V0cHV0Rm9ybWF0Ijoid2VicCIsImtleSI6InBob3RvXzQwMTAwNjAyMiJ9?signature=a002a943a6d4736f955fc4bea12735313db329959cedb6d8ddb8aba127765290'
            },
            {
                organisation: 'killarney',
                make: 'Toyota',
                model: 'Corolla',
                engine: '1.8L',
                power: 122,
                year: 2022,
                price: 24950,
                mileage: 35000,
                fuel: 'Hybrid',
                transmission: 'Automatic',
                image: 'https://media.cars.ie/eyJidWNrZXQiOiJkb25lZGVhbC5pZS1waG90b3MiLCJlZGl0cyI6eyJvdmVybGF5V2l0aCI6eyJidWNrZXQiOiJkb25lZGVhbC5pZS1waG90b3MiLCJvcHRpb25zIjp7ImdyYXZpdHkiOiJzb3V0aHdlc3QifSwia2V5Ijoid2F0ZXJtYXJrL0NhcnNpZVdhdGVybWFyay12My5zdmcifSwicmVzaXplIjp7ImZpdCI6Imluc2lkZSIsIndpZHRoIjoxMjAwLCJoZWlnaHQiOjEyMDB9fSwib3V0cHV0Rm9ybWF0Ijoid2VicCIsImtleSI6InBob3RvXzM5ODQ3MDE5NCJ9?signature=0bfe084873a0f5a44550e78515d5da4608c6a582d116b530fd19f7b477418081'
            },
            {
                organisation: 'cork',
                make: 'BMW',
                model: 'X3',
                engine: '2.0L',
                power: 190,
                year: 2022,
                price: 42950,
                mileage: 45000,
                fuel: 'Diesel',
                transmission: 'Automatic',
                image: 'https://media.cars.ie/eyJidWNrZXQiOiJkb25lZGVhbC5pZS1waG90b3MiLCJlZGl0cyI6eyJvdmVybGF5V2l0aCI6eyJidWNrZXQiOiJkb25lZGVhbC5pZS1waG90b3MiLCJvcHRpb25zIjp7ImdyYXZpdHkiOiJzb3V0aGVhc3QifSwia2V5Ijoid2F0ZXJtYXJrL0NhcnNpZVdhdGVybWFyay12My5zdmcifSwicmVzaXplIjp7ImZpdCI6Imluc2lkZSIsIndpZHRoIjoxMjAwLCJoZWlnaHQiOjEyMDB9fSwib3V0cHV0Rm9ybWF0Ijoid2VicCIsImtleSI6InBob3RvXzQwMjgwODE4OSJ9?signature=0212aead22d50e67106e15b529546f8b24fb12c235ec88bedaa837f4e003b3dd'
            },
            {
                organisation: 'cork',
                make: 'Mercedes-Benz',
                model: 'C200',
                engine: '1.5L',
                power: 184,
                year: 2021,
                price: 32950,
                mileage: 60000,
                fuel: 'Petrol',
                transmission: 'Automatic',
                image: 'https://c0.carsie.ie/d43864c90df075c94489ddbe4ca5ffe9b93387fcb5b8df91359c5b7d76c86e30.jpg'
            },
            {
                organisation: 'cork',
                make: 'Tesla',
                model: 'Model 3',
                engine: 'Electric Motor',
                power: 283,
                year: 2023,
                price: 34950,
                mileage: 28000,
                fuel: 'Electric',
                transmission: 'Automatic',
                image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGhAwaHK-jHsoWyj041knMI6Fz4eH0YM69LHg2lSJciSb6OQEPKYWdvMs&s=10'
            }
        ];

        for (const data of vehicleData) {

            const { organisation, ...vehicleDetails } = data;

            const organisationId = organisations[organisation];

            const existingVehicle = await Car.findOne({
                organisationId: organisationId,
                make: data.make,
                model: data.model,
                year: data.year
            });

            if (existingVehicle) {
                existingVehicle.image = data.image;
                await existingVehicle.save();

                console.log(
                `Vehicle image updated: ${data.make} ${data.model}`
            );
            continue;
            }

            await Car.create({
                ...vehicleDetails,
                organisationId: organisationId
            });

            console.log(
                `Vehicle created: ${data.make} ${data.model}`
            );
        }

        console.log('Database seeding completed successfully');

        console.log('Roles:', await Role.countDocuments());
        console.log('Organisations:', await Organisation.countDocuments());
        console.log('Users:', await User.countDocuments());
        console.log('Vehicles:', await Car.countDocuments());

    } catch (err) {
        console.error('Seeding failed:', err.message);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
        console.log('Database connection closed');
    }
};

seedDatabase();
