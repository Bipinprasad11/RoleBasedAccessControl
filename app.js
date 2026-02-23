require("dotenv").config();
const express = require("express");
const sequelize = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const usersRoutes = require("./routes/usersRoutes");
const roleRoutes = require("./routes/roleRoutes/AllRoleRoutes");
const abc =  require("./routes/findId");
// const assignPermissionsToRoles = require("./models/seeders/assignPermission");
require("./models/index");
// const seedPermissions = require("./models/seeders/permission.seed");
// const seedRoles = require("./models/seeders/roles.seed");
// const seedAdmin = require("./models/seeders/admin.seed");
const app=express();

const port= process.env.PORT || 3000;

app.use(express.json());

app.get("/",(req, res)=>{
    res.json("Root is working");
})

app.use("/api/", authRoutes);
app.use("/api/", usersRoutes);
app.use("/api", roleRoutes);
app.use("/api", abc);
(async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected successfully.");

    await sequelize.sync();

    // await seedRoles();
    // await seedAdmin();
    // await seedPermissions();
    // await assignPermissionsToRoles();

    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });

  } catch (error) {
    console.error("Unable to connect to DB:", error.message);
  }
})();

