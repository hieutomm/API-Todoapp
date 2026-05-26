const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    console.log("Đã kết nối DB");
  } catch (err) {
    console.log(err);
  }
};

module.exports = connectDB;
