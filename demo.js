const mongoose = require('mongoose');
require('dotenv').config();
mongoose.connect(process.env.MONGO_URI).then(() => console.log("Connected")).catch(err=>console.log(error));
const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,

});
const user = mongoose.model('User',userSchema);
async function runDemo(){
    const user= await User.create({
        name:"Anshi",
        email: "dem0@gmail.com",
        password: "1357"
    })
    console.log("Created", user);
    const found= await User.findOne({
        email:"demo@gmail.com"
    })
    console.log("Found",found);

  


}
runDemo();

