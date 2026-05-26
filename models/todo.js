//nạp thư viện mongoDB
const mongoose = require("mongoose");
//bản thiết kế dữ liệu
const TodoSchema = new mongoose.Schema({
  name: {
    type: String,
    require: true,
  },
  done: {
    type: Boolean,
    default: false,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
});
const Todo = mongoose.model("Todo", TodoSchema);
module.exports = Todo;
