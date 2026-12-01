const mongoose = require('mongoose');
const Car = mongoose.model('Car');


const contentList = async function (req, res) {


    try {
        if(!req.isAuthenticated()) {
            return res.status(401).json({
                message: 'User is not authenticated'
            });
        }


        const organisationId = req.user.organisationId;

        if(!organisationId){
            return res.status(403).json({
                message: 'User does not belong to an organisation'
            });
        }

        

        //Retrieve cars 
        const cars = await Car.find({organisationId});

        return res.status(200).json(cars);


    }catch (err){
        console.error('Error retrieving cars:',err);

        return res.status(500).json({
            message: 'Error retrieving cars'
        });
    }

 };


const addVehicle = async function (req, res){

    try {
        const organisationId = req.user.organisationId;
        if(!organisationId){
            return res.status(403).json({
                message: 'User does not belong to an organisation'
            });
        }

        const vehicleData = {
            make: req.body.make,
            model: req.body.model,
            engine: req.body.engine,
            power: req.body.power,
            year: req.body.year,
            price: req.body.price,
            mileage: req.body.mileage,
            fuel: req.body.fuel,
            transmission: req.body.transmission,
            image: req.body.image
        }

        const car = await Car.create({
            ...vehicleData,
            organisationId: organisationId
        });

        req.session.success = 'Vehicle added';

        return res.redirect(303, '/inventory');
    }catch (err){
        console.error('Error adding vehicle',err);

        return res.status(500).json({
            message: 'Error adding Vehicle'
        });
    }
};


const contentReadOne = function (req, res) {
    res
    .status(200)
    .json({"status" : "success"});
 };
const contentUpdateOne = function (req, res) { 
    res
    .status(200)
    .json({"status" : "success"});
};
const contentDeleteOne = function (req, res) {
    res
    .status(200)
    .json({"status" : "success"});
 };

module.exports = {
    contentList,
    addVehicle,
    contentReadOne,
    contentUpdateOne,
    contentDeleteOne
};
