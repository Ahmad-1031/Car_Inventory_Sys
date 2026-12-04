const mongoose = require('mongoose');
const Role = mongoose.model('Role');

const requiredRole = function(...allowedRoles){
    return async function(req,res, next){
        try{
            if(!req.isAuthenticated()){
                return res.status(401).send('User is not authenticated');
            
            }

            const roleId = req.user.roleId;

            if(!roleId){
                
                return res.status(403).send('Access denied');
            }
            
            const role = await Role.findById(roleId);

            if(!role || !allowedRoles.includes(role.role)){

                if (req.baseUrl === '/api'){
                    return res.status(403).json({
                        message: 'Access denied'
                    });
                }

                req.session.error = 'You do not have permission to perform this action';
                return res.redirect('/inventory');

            }

            return next();
        }catch (err){
            console.error('Error checking user role: ',err);
            return res.status(500).send('Unable to verify user role');

        }
    };
};

const loadUserRoles = async function(req,res,next){
    res.locals.currentUser = null;
    res.locals.userRole = null;

    try{
        if(req.isAuthenticated()){

            res.locals.currentUser = {
                username: req.user.username
            };

            if(req.user.roleId){

                const role = await Role.findById(req.user.roleId);

                if(role){
                    res.locals.userRole = role.role;
                }
            }
        }

        return next();
    }catch(err){
        console.error('Error loading user roles',err);
        return next(err);
    }
};

module.exports = {
    requiredRole,
    loadUserRoles
};