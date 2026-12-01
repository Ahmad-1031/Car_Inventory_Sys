const mongoose = require('mongoose');
const Car = mongoose.model('Car');

const inventory = (req,res) =>{

    const success = req.session.success;
    const error = req.session.error;

    delete req.session.success;
    delete req.session.error;

    res.render('inventory', {
        title: 'Inventory',
        success: success,
        error: error
    });
};


//Add Vehicle
const addVehicle = function(req, res) {
    res.render('addVehicle', {
        title: 'Add Vehicle'
    });
};

//Edit Vehicle

const editVehicle = async function(req,res){

    try{
        const vehicleId = req.params.id;
        const organisationId = req.user.organisationId;

        if(!organisationId){
            return res.status(403).send('User does not belong to organisation');
        }

        if(!mongoose.isObjectIdOrHexString(vehicleId)){
            return res.status(400).send('Invalid vehicle ID');
        }

        //Find the vehicle in Db
        const car = await Car.findOne({
            _id: vehicleId,
            organisationId: organisationId
        });

        if(!car){
            req.session.error = 'Vehicle not found';
            return res.redirect('/inventory');
        }

        return res.render('editVehicle',{
            title: 'Edit Vehicle',
            car: car
        });
    } catch(err){

        console.error('Error retrieving vehicle',err);
        req.session.error = 'Unable to retrieve vehicle';
        return res.redirect('/inventory');
    }
};

module.exports = {
    inventory,
    addVehicle,
    editVehicle
};