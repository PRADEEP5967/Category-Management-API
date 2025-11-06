import { Request, Response } from 'express';
import { SubCategoryModel } from '../models/SubCategory';
import { CategoryModel } from '../models/Category';
import { SubCategory } from '../models/types';

export class SubCategoryController {
  // Create a new sub-category
  static async create(req: Request, res: Response): Promise<void> {
    try {
      const { category_id, name, image, description, tax_applicability, tax } = req.body;

      if (!category_id) {
        res.status(400).json({ error: 'Category ID is required' });
        return;
      }

      if (!name) {
        res.status(400).json({ error: 'Name is required' });
        return;
      }

      // Check if category exists
      const category = await CategoryModel.findById(category_id);
      if (!category) {
        res.status(404).json({ error: 'Category not found' });
        return;
      }

      // Use category's tax applicability and tax as defaults if not provided
      const subCategoryData: SubCategory = {
        category_id,
        name,
        image,
        description,
        tax_applicability: tax_applicability !== undefined ? tax_applicability : category.tax_applicability,
        tax: tax !== undefined ? tax : category.tax
      };

      const subCategory = await SubCategoryModel.create(subCategoryData);
      res.status(201).json({
        message: 'Sub-category created successfully',
        data: subCategory
      });
    } catch (error: any) {
      if (error.code === '23505') {
        res.status(409).json({ error: 'Sub-category with this name already exists in this category' });
      } else {
        console.error('Error creating sub-category:', error);
        res.status(500).json({ error: 'Internal server error' });
      }
    }
  }

  // Get all sub-categories
  static async getAll(req: Request, res: Response): Promise<void> {
    try {
      const subCategories = await SubCategoryModel.findAll();
      res.status(200).json({
        message: 'Sub-categories retrieved successfully',
        data: subCategories,
        count: subCategories.length,
        howToCreate: {
          method: 'POST',
          endpoint: '/api/subcategories',
          body: {
            category_id: 'number (required)',
            name: 'string (required)',
            image: 'string (optional)',
            description: 'string (optional)',
            tax_applicability: 'boolean (optional, inherits from category)',
            tax: 'number (optional, inherits from category)'
          },
          example: {
            category_id: 1,
            name: 'Mobile Phones',
            description: 'Smartphones and accessories'
          }
        }
      });
    } catch (error) {
      console.error('Error fetching sub-categories:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // Get all sub-categories under a category
  static async getByCategory(req: Request, res: Response): Promise<void> {
    try {
      const { categoryId } = req.params;

      const subCategories = await SubCategoryModel.findByCategory(Number(categoryId));
      res.status(200).json({
        message: 'Sub-categories retrieved successfully',
        data: subCategories,
        count: subCategories.length
      });
    } catch (error) {
      console.error('Error fetching sub-categories:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // Get sub-category by ID or name
  static async getByIdOrName(req: Request, res: Response): Promise<void> {
    try {
      const { identifier } = req.params;

      let subCategory;
      
      // Check if identifier is a number (ID)
      if (!isNaN(Number(identifier))) {
        subCategory = await SubCategoryModel.findById(Number(identifier));
      } else {
        // Otherwise, treat it as a name
        subCategory = await SubCategoryModel.findByName(identifier);
      }

      if (!subCategory) {
        res.status(404).json({ error: 'Sub-category not found' });
        return;
      }

      res.status(200).json({
        message: 'Sub-category retrieved successfully',
        data: subCategory
      });
    } catch (error) {
      console.error('Error fetching sub-category:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // Update sub-category
  static async update(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const subCategory = await SubCategoryModel.update(Number(id), updateData);

      if (!subCategory) {
        res.status(404).json({ error: 'Sub-category not found' });
        return;
      }

      res.status(200).json({
        message: 'Sub-category updated successfully',
        data: subCategory
      });
    } catch (error: any) {
      if (error.code === '23505') {
        res.status(409).json({ error: 'Sub-category with this name already exists in this category' });
      } else {
        console.error('Error updating sub-category:', error);
        res.status(500).json({ error: 'Internal server error' });
      }
    }
  }
}
