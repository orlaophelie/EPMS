const mongoose = require('mongoose');
const departmentSchema = new mongoose.Schema ({
    name: String,
    Salary: String
})
module.exports = mongoose.model("Department", departmentSchema)
