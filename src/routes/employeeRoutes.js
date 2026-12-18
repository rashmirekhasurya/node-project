const express = require("express");
const router = express.Router();

const {
    createEmployee,
    getEmployees,
    getEmployeeById,
    updateEmployee,
    deleteEmployee
} = require("../controllers/employeeController");
// GET: Get all employees
router.get("/", getEmployees);
// POST: Create employee
router.post("/", createEmployee);
// GET: Get employees By id (View)
router.get("/:id", getEmployeeById);
// PUT: Update employee
router.put("/:id", updateEmployee);
// DELETE: Delete employee by ID
router.delete("/:id", deleteEmployee);
module.exports = router;