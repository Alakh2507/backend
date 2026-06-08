import mongoose from 'mongoose'

const UserSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true
    }
})

const userModel = mongoose.model('userdata', UserSchema)

export default userModel;