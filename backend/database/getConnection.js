import mongoose from 'mongoose';
export default async function getConnect(dbUrl) {
    await mongoose.connect(dbUrl)
    .then(() => console.log('Connected To DB'))
    .catch((err) => console.log('Error in DB'));
}
