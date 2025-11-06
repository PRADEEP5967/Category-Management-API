import { Router } from 'express';
import { SubCategoryController } from '../controllers/SubCategoryController';

const router = Router();

// Create sub-category
router.post('/', SubCategoryController.create);

// Get all sub-categories
router.get('/', SubCategoryController.getAll);

// Get all sub-categories under a category
router.get('/category/:categoryId', SubCategoryController.getByCategory);

// Get sub-category by ID or name
router.get('/:identifier', SubCategoryController.getByIdOrName);

// Update sub-category
router.put('/:id', SubCategoryController.update);

export default router;
