import mongoose from "mongoose";

const connectDB = async (params) => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log(`MongoDB Connected`);
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
};

export default connectDB;
