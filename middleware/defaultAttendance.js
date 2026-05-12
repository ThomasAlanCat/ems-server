import Attendance from "../models/Attendance.js";
import Employee from "../models/Employee.js";

const defaultAttendance = async (req, res, next) => {
  try {
    const date = new Date().toISOString().split("T")[0]; // Get current date in "yyyy-mm-dd" format
    const existingAttendance = await Attendance.findOne({ date });

    if (!existingAttendance) {
      const employees = await Employee.find({});
      const attendanceRecords = employees.map((employee) => ({
        date,
        employeeId: employee._id,
        status: null, // Default status
      }));
      if (attendanceRecords.length > 0) {
        await Attendance.insertMany(attendanceRecords);
      }
    }
    next();
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export default defaultAttendance;
