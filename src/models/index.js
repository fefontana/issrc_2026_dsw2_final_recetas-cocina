import Usuario from './Usuario.js';
import Receta from './Receta.js';
import Categoria from './Categoria.js';
import TipoCocina from './TipoCocina.js';
import Ingrediente from './Ingrediente.js';
import RecetaIngrediente from './RecetaIngrediente.js';
import PasoPreparacion from './PasoPreparacion.js';
import Calificacion from './Calificacion.js';
import Comentario from './Comentario.js';
import ListaCompras from './ListaCompras.js';
import ListaIngrediente from './ListaIngrediente.js';

// Usuario - Receta (1:N)
Usuario.hasMany(Receta, { foreignKey: 'usuarioId' });
Receta.belongsTo(Usuario, { foreignKey: 'usuarioId' });

// TipoCocina - Receta (1:N)
TipoCocina.hasMany(Receta, { foreignKey: 'tipoCocinaId' });
Receta.belongsTo(TipoCocina, { foreignKey: 'tipoCocinaId' });

// Receta - Categoria (N:M)
Receta.belongsToMany(Categoria, { through: 'RecetaCategoria' });
Categoria.belongsToMany(Receta, { through: 'RecetaCategoria' });

// Receta - Ingrediente (N:M con atributos)
Receta.belongsToMany(Ingrediente, { through: RecetaIngrediente });
Ingrediente.belongsToMany(Receta, { through: RecetaIngrediente });

// Receta - PasoPreparacion (1:N)
Receta.hasMany(PasoPreparacion, { foreignKey: 'recetaId', onDelete: 'CASCADE' });
PasoPreparacion.belongsTo(Receta, { foreignKey: 'recetaId' });

// Calificaciones y Comentarios
Usuario.hasMany(Calificacion, { foreignKey: 'usuarioId' });
Receta.hasMany(Calificacion, { foreignKey: 'recetaId' });
Calificacion.belongsTo(Usuario, { foreignKey: 'usuarioId' });
Calificacion.belongsTo(Receta, { foreignKey: 'recetaId' });

Usuario.hasMany(Comentario, { foreignKey: 'usuarioId' });
Receta.hasMany(Comentario, { foreignKey: 'recetaId' });
Comentario.belongsTo(Usuario, { foreignKey: 'usuarioId' });
Comentario.belongsTo(Receta, { foreignKey: 'recetaId' });

// Usuario - ListaCompras (1:N) y ListaCompras - Ingrediente (N:M)
Usuario.hasMany(ListaCompras, { foreignKey: 'usuarioId' });
ListaCompras.belongsTo(Usuario, { foreignKey: 'usuarioId' });

ListaCompras.belongsToMany(Ingrediente, { through: ListaIngrediente });
Ingrediente.belongsToMany(ListaCompras, { through: ListaIngrediente });

export {
  Usuario, Receta, Categoria, TipoCocina, Ingrediente,
  RecetaIngrediente, PasoPreparacion, Calificacion, Comentario,
  ListaCompras, ListaIngrediente
};
