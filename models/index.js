const User=require("../models/user");
const Role=require("../models/roles");
const Permission=require("../models/permission");

Role.hasMany(User, { foreignKey: "roleId" });
User.belongsTo(Role, { foreignKey: "roleId" });

Role.belongsToMany(Permission,{
    through: "RolePermissions",
    foreignKey: "roleId",
    otherKey: "permissionId",
});

Permission.belongsToMany(Role, {
    through: "RolePermissions",
    foreignKey: "permissionId",
    otherKey: "roleId",
});

module.exports={User,Role,Permission};
