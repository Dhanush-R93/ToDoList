const mongoose = require("mongoose");

mongoose.connect(process.env.CONNECTION_STRING)
.then(() => console.log("MongoDB connected"))
.catch(err => console.log("DB Error:", err));

const schema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    list: {
        type: [String],
        default: []
    }
});

const userModel = mongoose.model("User", schema);

module.exports = userModel;