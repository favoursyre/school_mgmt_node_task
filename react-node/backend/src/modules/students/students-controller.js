const asyncHandler = require("express-async-handler");
const { getAllStudents, addNewStudent, getStudentDetail, setStudentStatus, updateStudent, deleteStudent } = require("./students-service");

/**
 * @desc    Get all students
 * @route   GET /api/v1/students
 * @access  Private (Admin)
 */
const handleGetAllStudents = asyncHandler(async (req, res) => {
    console.log("get all students:", req);
    //const { name, className, section, roll } = req.query;
    const students = await getAllStudents(req.query);

    res.status(200).json({
        success: true,
        data: students,
    });
});

/**
 * @desc    Add new student
 * @route   POST /api/v1/students
 * @access  Private (Admin)
 */
const handleAddStudent = asyncHandler(async (req, res) => {
    const studentData = req.body;

    const newStudent = await addNewStudent(studentData);

    res.status(201).json({
        success: true,
        message: "Student created successfully",
        data: newStudent,
    });
});

/**
 * @desc    Update student details
 * @route   PUT /api/v1/students/:id
 * @access  Private (Admin)
 */
const handleUpdateStudent = asyncHandler(async (req, res) => {
    const { id } = req.params;
    console.log("Updating student with ID:", id);
    const updateData = req.body;
    const userId = id;
    console.log("Update data:", updateData);

    //This gets previous data and merges with new data
    const studentOldData = await getStudentDetail(id);
    const mergedData = { ...studentOldData, ...updateData };
    console.log("Merged student data:", mergedData);

    const updatedStudent = await updateStudent({ userId, ...mergedData });

    res.status(200).json({
        success: true,
        message: "Student updated successfully",
        data: updatedStudent,
    });
});

/**
 * @desc    Get student detail by ID
 * @route   GET /api/v1/students/:id
 * @access  Private
 */
const handleGetStudentDetail = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const student = await getStudentDetail(id);

    res.status(200).json({
        success: true,
        data: student,
    });
});

/**
 * @desc    Enable / Disable student (soft delete or status change)
 * @route   POST /api/v1/students/:id/status
 * @access  Private (Admin)
 */
const handleStudentStatus = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { status } = req.body; // e.g. "true" | "false"
    const userId = id
    console.log("Student Status: ", userId, status)

    const updatedStatus = await setStudentStatus({ userId, status });

    res.status(200).json({
        success: true,
        message: "Student status updated successfully",
        data: updatedStatus,
    });
});

/**
 * @desc    Enable / Delete student
 * @route   DELETE /api/v1/students/:id
 * @access  Private (Admin)
 */
const handleDeleteStudent = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const userId = id
    console.log("Student Id: ", userId)

    const data = await deleteStudent(id);

    res.status(200).json({
        success: true,
        message: "Student deleted successfully",
        data: data,
    });
});

module.exports = {
    handleGetAllStudents,
    handleGetStudentDetail,
    handleAddStudent,
    handleStudentStatus,
    handleUpdateStudent,
    handleDeleteStudent
};
