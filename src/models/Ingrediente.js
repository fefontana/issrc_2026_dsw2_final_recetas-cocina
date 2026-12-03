import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Ingrediente = sequelize.define('Ingrediente', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING, allowNull: false, unique: true }
});

export default Ingrediente;
