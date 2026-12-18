const Department = require("../models/Department");

const getDepartments = async (req, res) => {
  try {
    const departments = await Department.find();

    const formattedDepartments = departments.map((department) => {
      const data = department.toObject();

      data.createdAt = data.createdAt
        ? new Date(data.createdAt).toLocaleString("en-IN", {
            timeZone: "Asia/Kolkata",
          })
        : null;

      data.updatedAt = data.updatedAt
        ? new Date(data.updatedAt).toLocaleString("en-IN", {
            timeZone: "Asia/Kolkata",
          })
        : null;

      return data;
    });

    res.status(200).json({
      success: true,
      message: "Department Fetched Successfully",
      data: formattedDepartments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const createDepartment = async (req, res) => {
  try {
    const { name, description } = req.body;

    const department = await Department.create({
      name,
      description,
    });

    res.status(201).json({
      success: true,
      message: "Department Created Successfully",
      data: department,
    });
  } catch (error) {
    console.error("Create departments error:", error.message);

    res.status(500).json({
      success: false,
      message:
        error.code === 11000 ? "Department already exists" : error.message,
    });
  }
};


const getDepartmentId =async(req,res)=>{

  try{
    const department =await Department.findById(req.params.id).populate(
      "department","name",
    );


    if(!department){
      return res.status(404).json({
        success:false,
        message: "Department Not Found"
      });
    }
  }catch{
    
  }
};


module.exports = {
  getDepartments,
  createDepartment,
};
