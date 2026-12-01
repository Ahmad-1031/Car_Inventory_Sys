const inventory = (req,res) =>{
    res.render('inventory', {
        title: 'Inventory'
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