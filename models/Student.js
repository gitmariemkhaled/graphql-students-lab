const mongoose = require("mongoose");
const { Schema, model, Types } = mongoose;

const studentSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  age: { type: Number, min: 0 },
  major: { type: String },
  courses: [{ type: Types.ObjectId, ref: "Course" }]
});

const Student = model("Student", studentSchema);

module.exports = Student;
