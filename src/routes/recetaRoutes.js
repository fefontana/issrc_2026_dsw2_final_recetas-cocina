
import { Router } from 'express';
import {
    Receta,
    Usuario,
    Categoria,
    TipoCocina,
    Ingrediente,
    PasoPreparacion
} from '../models/index.js';

const router = Router();


router.get('/', async (req, res) => {

    try {

        /*
        Receta.findAll()
        Obtiene todos los registros de la tabla Recetas e incluye sus relaciones básicas
        */
        const recetas = await Receta.findAll({
            include: [
                { model: Usuario, attributes: ['id', 'username'] },
                { model: TipoCocina, attributes: ['id', 'nombre'] },
                { model: Categoria, through: { attributes: [] } }
            ]
        });

        res.status(200).json(recetas);

    } catch (error) {

        res.status(500).json({
            message: 'Error al obtener recetas',
            error: error.message
        });

    }

});


router.get('/:id', async (req, res) => {

    try {

        const { id } = req.params;

        /*
        Receta.findByPk(id)
        Busca una receta por su Primary Key con ingredientes y pasos
        */
        const receta = await Receta.findByPk(id, {
            include: [
                { model: Usuario, attributes: ['id', 'username'] },
                { model: TipoCocina },
                { model: Categoria, through: { attributes: [] } },
                { model: Ingrediente, through: { attributes: ['cantidad', 'unidad'] } },
                { model: PasoPreparacion }
            ]
        });

        if (receta) {

            res.status(200).json(receta);

        } else {

            res.status(404).json({
                message: 'Receta no encontrada'
            });

        }

    } catch (error) {

        res.status(500).json({
            message: 'Error al obtener receta',
            error: error.message
        });

    }

});


router.post('/', async (req, res) => {

    try {

        const { categoriasIds, ...datosReceta } = req.body;

        /*
        Receta.create(datosReceta)
        Crea un nuevo registro en la tabla Recetas
        */
        const nuevaReceta = await Receta.create(datosReceta);

        // Si se enviaron categorías, asocia la relación N:M
        if (categoriasIds && categoriasIds.length > 0) {
            await nuevaReceta.setCategorias(categoriasIds);
        }

        res.status(201).json(nuevaReceta);

    } catch (error) {

        // Validaciones Sequelize
        if (
            error.name === 'SequelizeValidationError' ||
            error.name === 'SequelizeUniqueConstraintError'
        ) {

            return res.status(400).json({
                message: 'Error de validación',
                errors: error.errors
                    ? error.errors.map(e => e.message)
                    : error.message
            });

        }

        res.status(500).json({
            message: 'Error al crear receta',
            error: error.message
        });

    }

});


router.put('/:id', async (req, res) => {

    try {

        const { id } = req.params;
        const { categoriasIds, ...datosActualizar } = req.body;

        const receta = await Receta.findByPk(id);

        if (receta) {


            const recetaActualizada = await receta.update(datosActualizar);

            if (categoriasIds) {
                await recetaActualizada.setCategorias(categoriasIds);
            }

            res.status(200).json(recetaActualizada);

        } else {

            res.status(404).json({
                message: 'Receta no encontrada para actualizar'
            });

        }

    } catch (error) {

        if (error.name === 'SequelizeValidationError') {

            return res.status(400).json({
                message: 'Error de validación',
                error: error.message
            });

        }

        res.status(500).json({
            message: 'Error al actualizar receta',
            error: error.message
        });

    }

});


router.delete('/:id', async (req, res) => {

    try {

        const { id } = req.params;

        /*
        Receta.destroy()
        Elimina registros según condición
        */
        const resultado = await Receta.destroy({
            where: { id: id }
        });

        if (resultado > 0) {

            res.status(200).json({
                message: 'Receta eliminada exitosamente'
            });

        } else {

            res.status(404).json({
                message: 'Receta no encontrada para eliminar'
            });

        }

    } catch (error) {

        res.status(500).json({
            message: 'Error al eliminar receta',
            error: error.message
        });

    }

});

export default router;
