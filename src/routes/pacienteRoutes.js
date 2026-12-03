// src/routes/pacienteRoutes.js

import { Router } from 'express';
import Paciente from '../models/paciente.js';

const router = Router();


// ==========================================
// GET /api/pacientes
// Obtener todos los pacientes
// ==========================================
router.get('/', async (req, res) => {

    try {

        /*
        Paciente.findAll()
        Obtiene todos los registros de la tabla Pacientes
        */
        const pacientes = await Paciente.findAll();

        res.status(200).json(pacientes);

    } catch (error) {

        res.status(500).json({
            message: 'Error al obtener pacientes',
            error: error.message
        });

    }

});


// ==========================================
// GET /api/pacientes/:id
// Obtener paciente por ID
// ==========================================
router.get('/:id', async (req, res) => {

    try {

        const { id } = req.params;

        /*
        Paciente.findByPk(id)
        Busca un registro por su Primary Key
        */
        const paciente = await Paciente.findByPk(id);

        if (paciente) {

            res.status(200).json(paciente);

        } else {

            res.status(404).json({
                message: 'Paciente no encontrado'
            });

        }

    } catch (error) {

        res.status(500).json({
            message: 'Error al obtener paciente',
            error: error.message
        });

    }

});


// ==========================================
// POST /api/pacientes
// Crear nuevo paciente
// ==========================================
router.post('/', async (req, res) => {

    try {

        /*
        Paciente.create(req.body)
        Crea un nuevo registro
        */
        const nuevoPaciente = await Paciente.create(req.body);

        res.status(201).json(nuevoPaciente);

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
            message: 'Error al crear paciente',
            error: error.message
        });

    }

});


// ==========================================
// PUT /api/pacientes/:id
// Actualizar paciente
// ==========================================
router.put('/:id', async (req, res) => {

    try {

        const { id } = req.params;

        const paciente = await Paciente.findByPk(id);

        if (paciente) {

            /*
            paciente.update(req.body)
            Actualiza el registro
            */
            const pacienteActualizado = await paciente.update(req.body);

            res.status(200).json(pacienteActualizado);

        } else {

            res.status(404).json({
                message: 'Paciente no encontrado para actualizar'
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
            message: 'Error al actualizar paciente',
            error: error.message
        });

    }

});


// ==========================================
// DELETE /api/pacientes/:id
// Eliminar paciente
// ==========================================
router.delete('/:id', async (req, res) => {

    try {

        const { id } = req.params;

        /*
        Paciente.destroy()
        Elimina registros según condición
        */
        const resultado = await Paciente.destroy({
            where: { id: id }
        });

        if (resultado > 0) {

            res.status(200).json({
                message: 'Paciente eliminado exitosamente'
            });

        } else {

            res.status(404).json({
                message: 'Paciente no encontrado para eliminar'
            });

        }

    } catch (error) {

        res.status(500).json({
            message: 'Error al eliminar paciente',
            error: error.message
        });

    }

});

export default router;