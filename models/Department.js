import mongoose from "mongoose";
import Employee from "./Employee.js";
import User from "./User.js";
import Leave from "./Leave.js";
import Salary from "./Salary.js";

const departmentSchema = new mongoose.Schema({
  dep_name: { type: String, required: true },
  description: { type: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

departmentSchema.pre(
  "deleteOne",
  { document: true, query: false },
  async function () {
    try {
      const employees = await Employee.find({ department: this._id });
      const employeeIds = employees.map((emp) => emp._id);
      const userIds = employees.map((emp) => emp.userId);

      await User.deleteMany({ _id: { $in: userIds } });
      await Leave.deleteMany({ employeeId: { $in: employeeIds } });
      await Salary.deleteMany({ employeeId: { $in: employeeIds } });
      await Employee.deleteMany({ department: this._id });
    } catch (error) {
      console.error("DETAILED MIDDLEWARE ERROR:", error);
      throw error;
    }
  },
);

const Department = mongoose.model("Department", departmentSchema);

export default Department;

/**
 *
 */

// import mongoose from "mongoose";

// const departmentSchema = new mongoose.Schema({
//   dep_name: { type: String, required: true },
//   description: { type: String },
//   createdAt: { type: Date, default: Date.now },
//   updatedAt: { type: Date, default: Date.now },
// });

// departmentSchema.pre(
//   "deleteOne",
//   { document: true, query: false },
//   async function (next) {
//     try {
//       // ΚΑΛΟΥΜΕ ΤΑ ΜΟΝΤΕΛΑ ΕΔΩ ΜΕΣΑ - ΟΧΙ ΜΕ IMPORT ΣΤΗΝ ΚΟΡΥΦΗ
//       const Employee = mongoose.model("Employee");
//       const User = mongoose.model("User");
//       const Leave = mongoose.model("Leave");
//       const Salary = mongoose.model("Salary");

//       console.log("Starting cascade delete for department:", this._id);

//       // 1. Βρες τους υπαλλήλους
//       const employees = await Employee.find({ department: this._id });

//       if (employees.length > 0) {
//         const employeeIds = employees.map((emp) => emp._id);
//         const userIds = employees.map((emp) => emp.userId).filter((id) => id);

//         // 2. Διαγραφή όλων των σχετικών δεδομένων
//         await Promise.all([
//           User.deleteMany({ _id: { $in: userIds } }),
//           Leave.deleteMany({ employeeId: { $in: employeeIds } }),
//           Salary.deleteMany({ employeeId: { $in: employeeIds } }),
//           Employee.deleteMany({ department: this._id }),
//         ]);

//         console.log(`Deleted ${employees.length} employees and their records.`);
//       }

//     } catch (error) {
//       console.error("DETAILED MIDDLEWARE ERROR:", error); // Αυτό θα σου πει την αλήθεια στο τερματικό
//       throw error;
//     }
//   },
// );

// const Department = mongoose.model("Department", departmentSchema);
// export default Department;
