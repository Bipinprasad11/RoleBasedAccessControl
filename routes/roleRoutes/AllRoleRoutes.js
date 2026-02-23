const express=require("express");
const { createRole } = require("../../controllers/roleController.js/createRoleController");
const { allRoles } = require("../../controllers/roleController.js/listAllRoleControllers");
const { updateRole } = require("../../controllers/roleController.js/updateRoleController");
const { deleteRole } = require("../../controllers/roleController.js/deleteRoleController");
const router=express();

router.post("/createRole",createRole);
router.get("/allRoles", allRoles);
router.put("/updateRole/:id", updateRole);
router.delete("/deleteRole/:id", deleteRole);

module.exports=router;