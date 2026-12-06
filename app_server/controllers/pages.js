/* GET index page */
const index = function(req, res){
  res.render('index',{
    title: 'AutoVault'
  
  });
};


/* Get Login Page */
const login = function(req,res){
    res.render('login',{ title: 'Login'});
}

/* Get Register Page */
const register = function(req,res){
  res.render('register',{title:'Register'});
}


module.exports = {
  login,
  register,
  index
};