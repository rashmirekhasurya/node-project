const express = require("express");
const router = express.Router();

const {
    createDepartment,
    getDepartments,
} = require("../controllers/departmentController");

// GET all departments
router.get("/", getDepartments);

// POST create department
router.post("/", createDepartment);

module.exports = router;