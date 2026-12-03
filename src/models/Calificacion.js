import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Calificacion = sequelize.define('Calificacion', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  puntaje: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1, max: 5 } },
  fecha: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
});

export default Calificacion;
