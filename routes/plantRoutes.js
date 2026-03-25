import express from 'express';

import { getPlants, addPlant, updatePlant, deletePlant } from '../controllers/plantController.js';

const router = express.Router();

router.get('/plants', getPlants);
router.post('/plants', addPlant);
router.put('/plants/:id', updatePlant);
router.delete('/plants/:id', deletePlant);

export default router;