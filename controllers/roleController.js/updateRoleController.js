const Role=require("../../models/roles");

exports.updateRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Role name is required" });
    }

    const role = await Role.findByPk(id);

    if (!role) {
      return res.status(404).json({ message: "Role not found" });
    }

    const existingRole = await Role.findOne({
      where: { name }
    });

    if (existingRole && existingRole.id != id) {
      return res.status(400).json({ message: "Role name already exists" });
    }

    await role.update({ name });

    res.status(200).json({ message: "Role updated successfully", role });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};
