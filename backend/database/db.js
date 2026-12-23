import mongoose from "mongoose";
import dotenv from 'dotenv';

dotenv.config();

const username = process.env.db_username;
const password = process.env.db_password;


const connection = async () => {
    const URL = `mongodb+srv://${username}:${password}@quillpad.zj5tnfy.mongodb.net/?appName=QuillPad&compressors=zlib`;
    try{
        await mongoose.connect(URL);
        console.log('Database connected Successfully');

    } catch(error){
        console.log('Error while connecting the database ',error);
    }

}

export default connection;