const mongoose = require("mongoose")
const employeeSchema = new mongoose.Schema ({
    name: String,
    phone : Number,
    age : Number,
    address : String,
    department : {type: mongoose.Schema.Types.ObjectId, ref:"Department"}
})
module.exports = mongoose.model("Employee", employeeSchema)