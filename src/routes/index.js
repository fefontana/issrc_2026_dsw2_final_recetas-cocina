import { Router } from 'express';
import recetaRoutes from './recetaRoutes.js';

const router = Router();

// Rutas de la API
router.use('/recetas', recetaRoutes);

export default router;
