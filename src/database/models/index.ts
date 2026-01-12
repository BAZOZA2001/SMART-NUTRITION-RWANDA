import sequelize from "../../config/database";


import { User } from "./User";
import { Role } from "./Role";
import Province from "./Province";
import District from "./District";
import Sector from "./Sector";
import Cell from "./Cell";
import Village from "./Village";
import Child from "./Child";
import Assessment from "./Assessment";

export const initModels = () => {
  
  Role.initModel(sequelize);
  User.initModel(sequelize);

  
  Role.hasMany(User, { foreignKey: "roleId", as: "users" });
  User.belongsTo(Role, { foreignKey: "roleId", as: "role" });

  Province.hasMany(District, { foreignKey: "provinceId" });
  District.belongsTo(Province, { foreignKey: "provinceId" });

  District.hasMany(Sector, { foreignKey: "districtId" });
  Sector.belongsTo(District, { foreignKey: "districtId" });

  Sector.hasMany(Cell, { foreignKey: "sectorId" });
  Cell.belongsTo(Sector, { foreignKey: "sectorId" });

  Cell.hasMany(Village, { foreignKey: "cellId" });
  Village.belongsTo(Cell, { foreignKey: "cellId" });

  Village.hasMany(Child, { foreignKey: "villageId" });
  Child.belongsTo(Village, { foreignKey: "villageId" });

  Child.hasMany(Assessment, { foreignKey: "childId" });
  Assessment.belongsTo(Child, { foreignKey: "childId" });
};

export {
  sequelize,
  User,
  Role,
  Province,
  District,
  Sector,
  Cell,
  Village,
  Child,
  Assessment,
};
