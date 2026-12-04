const mongoose = require('mongoose');
const User = mongoose.model('User');

const manageUsers = async function(req,res){
    try{
        const organisationId = req.user.organisationId;

        if(!organisationId){
            return res.status(403).send('User does not belong to an organisation');
        }

        const users = await User.find({
            organisationId: organisationId
        })
        .select('username email roleId -_id')
        .populate('roleId', 'role -_id')
        .sort({username: 1});

        return res.render('manageUsers', {
            title:'Manage Users',
            users: users
        });
    }catch(err){
        console.error('Error retrieving users:',err);
        return res.status(500).send('Unable to retrieve users');
    }
};

module.exports = {
    manageUsers
}