import { Student } from "../models/student.model.js";

export const studentById = (id) => Student.findById(id).lean();
export const studentLogin = (email) =>
  Student.findOne({ email }).select("+password").lean();
export const createStudent = (record, session) =>
  Student.create([record], { session });
export const countStudents = () => Student.countDocuments();
