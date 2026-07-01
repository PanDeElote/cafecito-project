import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config({ path: './.env' });

const dbConnection = async () => {
  try {
    const dbURI = process.env.MONGODB_URI;
    const dbName = process.env.MONGODB_DB;

    await mongoose.connect(`${dbURI}/${dbName}`, {
      // If you use MongoDB < 8 you have to use this:
      //useNewUrlParser:true,
      //useUnifiedTopology:true
    });

    console.log(`MongoDB is connected`);
    console.log("🔍 DB_URI:", process.env.MONGODB_URI);
    console.log("🔍 DB_NAME:", process.env.MONGODB_DB);
    console.log("🔍 Final connection string:", `${process.env.MONGODB_URI}/${process.env.MONGODB_DB}`);
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

export default dbConnection;