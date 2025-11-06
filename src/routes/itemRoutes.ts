import { Router } from 'express';
import { ItemController } from '../controllers/ItemController';

const router = Router();

// Create item
router.post('/', ItemController.create);

// Search items by name (must be before /:identifier)
router.get('/search', ItemController.search);

// Get all items under a category
router.get('/category/:categoryId', ItemController.getByCategory);

// Get all items under a sub-category
router.get('/subcategory/:subCategoryId', ItemController.getBySubCategory);

// Get all items
router.get('/', ItemController.getAll);

// Get item by ID or name
router.get('/:identifier', ItemController.getByIdOrName);

// Update item
router.put('/:id', ItemController.update);

export default router;
