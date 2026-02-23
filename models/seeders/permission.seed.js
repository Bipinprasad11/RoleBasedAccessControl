const Permission = require("../permission");

const seedPermissions = async () => {
  try {
    await Permission.bulkCreate(
      [
        { name: "Change_Role" },
        { name: "Create_User" },
        { name: "View_User" },
        { name: "Delete_User" },
        { name: "Update_user" },
      ],

      {
        ignoreDuplicate: true,
      },
    );
    console.log("Permissions Seeded Successfully!");
  } catch (error) {
    console.error("Error Seeding permission",error);
  }
};

module.exports=seedPermissions;