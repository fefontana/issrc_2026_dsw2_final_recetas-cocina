import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const RecetaIngrediente = sequelize.define('RecetaIngrediente', {
  cantidad: { type: DataTypes.FLOAT, allowNull: false },
  unidad: { type: DataTypes.STRING, allowNull: false }
});

export default RecetaIngrediente;
