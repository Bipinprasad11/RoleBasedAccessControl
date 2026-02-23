const {Role , Permission}=require("../index");

const assignPermissionsToRoles = async () => {
  try {
    const adminRole = await Role.findOne({
      where: {
        name: "Admin",
      },
    });
    
    if (!adminRole) {
      console.log("Admin role not found!");
      return;
    }

    const permissions = await Permission.findAll();

    await adminRole.addPermissions(permissions);

    console.log("Permissions assigned to Admin successfully!");

  } catch (error) {
    console.error("Error Assigning Permission : ", error);
  }
};

module.exports=assignPermissionsToRoles;