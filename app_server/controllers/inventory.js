const inventory = (req,res) =>{

    const success = req.session.success;

    delete req.session.success;

    res.render('inventory', {
        title: 'Inventory',
        success: success
    });
};


//Add Vehicle
const addVehicle = function(req, res) {
    res.render('addVehicle', {
        title: 'Add Vehicle'
    });
};

module.exports = {
    inventory,
    addVehicle
};