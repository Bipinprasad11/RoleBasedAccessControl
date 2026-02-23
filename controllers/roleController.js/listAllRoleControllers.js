const { Role } = require("../../models");

exports.allRoles = async (req, res) => {
  try {
    const allRoles = await Role.findAll({
      attributes: ["id", "name", "createdAt", "updatedAt"],
      order: [["createdAt", "DESC"]],
    });

    res.status(200).json(allRoles)
  } catch (error) {
    console.error(error);
    res.status(500).json({message: "Internal Server Error!"})
  }
};
