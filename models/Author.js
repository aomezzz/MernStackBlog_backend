const mongoose = require('mongoose');
const { Schema, model } = mongoose;

const AuthorSchema = new Schema({
    name: { type: String, required: true, max:50 },
    อะไรสักอย่าง
});

const AuthorModel= model(AuthorSchema);
module.exports = AuthorModel;