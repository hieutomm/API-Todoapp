const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  user_name: {
    //kiểu dữ liệu
    type: String,
    //không được thiếu
    require: true,
    //không được trùng
    unique: true,
  },
  password: {
    type: String,
    require: true,
  },
  refreshToken: {
    type: String,
    default: null,
  },
});

const User = mongoose.model("User", UserSchema);
module.exports = User;
