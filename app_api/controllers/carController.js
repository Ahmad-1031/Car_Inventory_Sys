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

        
        const search = req.query.search;

        if(search !== undefined){
            if(typeof search !== 'string' || search.length > 100){
                return res.status(400).json({
                    message: 'Invalid search input'
                });
            }
        }

        const filter = {
            organisationId: organisationId
        };

        if(search && search.trim()){

            const searchTerms = search.trim().split(/\s+/);

            filter.$and = searchTerms.map(term =>{
                const escapedSearch = term.replace(
                 /[.*+?^${}()|[\]\\]/g, '\\$&'
                );

                const searchRegex = new RegExp(escapedSearch, 'i');

                const conditions = [

                {make: searchRegex},
                {model: searchRegex},
                {engine: searchRegex},
                {fuel: searchRegex},
                {transmission: searchRegex}
                ];

                if(/^\d{4}$/.test(term)){
                conditions.push({year: Number(term)});
                }

                return {
                    $or: conditions
                };
            });


        }



        //Retrieve cars 
        const cars = await Car.find(filter);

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

const editVehicle = async function(req,res){

    try{
        const vehicleId = req.params.vehicleId;
        const organisationId = req.user.organisationId;

        if(!organisationId){
            req.session.error = 'User does not belong to organisation';
            return res.redirect(303,'/inventory');
        }

        if(!mongoose.isObjectIdOrHexString(vehicleId)){
            req.session.error = 'Invalid vehicle ID';
            return res.redirect(303, '/inventory');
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
        };

        const car = await Car.findOneAndUpdate(
            {
                _id:vehicleId,
                organisationId: organisationId
            },
            {
                $set: vehicleData
            },
            {
                returnDocument: 'after',
                runValidators: true
            }
        );

        if(!car){
            req.session.error = 'Vehicle not found';
            return res.redirect(303, '/inventory');
        }

        req.session.success = 'Vehicle Updated Successfully';
        return res.redirect(303, '/inventory');

    }catch(err){
        console.error('Error updating vehicle',err);
        req.session.error = 'Unable to update vehicle';
        return res.redirect(303, '/inventory');

    }
};

const deleteVehicle = async function(req,res){
    try{
        const vehicleId = req.params.vehicleId;
        const organisationId = req.user.organisationId;

         if(!organisationId){
            req.session.error = 'User does not belong to organisation';
            return res.redirect(303,'/inventory');
        }

        if(!mongoose.isObjectIdOrHexString(vehicleId)){
            req.session.error = 'Invalid vehicle ID';
            return res.redirect(303, '/inventory');
        }

        const car = await Car.findOneAndDelete({
            _id: vehicleId,
            organisationId: organisationId
        });

        if(!car){
            req.session.error = 'Vehicle Not Found';
            return res.redirect(303,'/inventory');
        }

        req.session.success = 'Vehicle deleted successfully';
        return res.redirect(303, '/inventory');

    }catch(err){
        console.error('Error deleting vehicle',err);
        req.session.error = 'Unable to delete vehicle';
        return res.redirect(303, '/inventory');
    }
}


const contentReadOne = function (req, res) {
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
    editVehicle,
    deleteVehicle,
    contentReadOne,
    contentDeleteOne
};
