import express from 'express';
import { MongoClient } from 'mongodb';
const app = express();
const PORT = 3000;
const url = "mongodb+srv://aakashkumarsoni0786_db_user:akashsoni@cluster0.kq0k0zx.mongodb.net/?appName=Cluster0";
const dbName = "mydatabase";
app.use(express.json());
const connectToMongoDB = async () => {
    try{
        const client = new MongoClient(url);
        console.log("Connected to MongoDB Atlas");
        return client;
    } catch(error){
        console.error("Error connecting to MongoDB:", error);
    }
}
const run = async () => {
    const client = await connectToMongoDB();
    const db = client.db(dbName);
    const collection = db.collection('users');
    const userdata = await collection.find({}).toArray();
    console.log("User Data:", userdata);
}

run();

// app.listen(PORT, () => {
//     console.log(`Server is running on port ${PORT}`);
// });