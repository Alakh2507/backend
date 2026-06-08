import mongoose from 'mongoose'

const dbconnetion = async () => {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/testing1')
        console.log('MongoDB Connected Successfully');
    } catch (err) {
        console.log(err)
    }

}

export default dbconnetion