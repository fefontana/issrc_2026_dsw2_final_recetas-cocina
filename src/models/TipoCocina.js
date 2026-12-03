import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const TipoCocina = sequelize.define('TipoCocina', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING, allowNull: false, unique: true }
});

export default TipoCocina;
