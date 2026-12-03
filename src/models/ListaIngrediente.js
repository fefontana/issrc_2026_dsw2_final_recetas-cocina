import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const ListaIngrediente = sequelize.define('ListaIngrediente', {
  cantidad: { type: DataTypes.FLOAT, allowNull: false },
  unidad: { type: DataTypes.STRING, allowNull: false }
});

export default ListaIngrediente;
