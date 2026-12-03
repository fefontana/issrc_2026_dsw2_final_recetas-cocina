import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const PasoPreparacion = sequelize.define('PasoPreparacion', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  numero_paso: { type: DataTypes.INTEGER, allowNull: false },
  instruccion: { type: DataTypes.TEXT, allowNull: false }
});

export default PasoPreparacion;
