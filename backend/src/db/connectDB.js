import mongoose from "mongoose";
import logger from "../utils/logger.js";

const connetDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    logger.info("Mongodb connected");
  } catch (error) {
    logger.error(error.message);
    process.exit(1);
  }
};

export default connetDB;
