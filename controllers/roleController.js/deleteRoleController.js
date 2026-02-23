const Role = require("../../models/roles");

exports.deleteRole = async (req, res) => {
  try {
    const { id } = req.params;

    const role = await Role.findByPk(id);

    if (!role) {
      return res.status(404).json({ message: "Role not found" });
    }

    if (role.name.toLowerCase() === "admin") {
      return res.status(403).json({ message: "Admin role cannot be deleted" });
    }

    await role.destroy();

    res.status(200).json({ message: "Role deleted successfully" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};
