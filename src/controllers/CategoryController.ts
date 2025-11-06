import { Request, Response } from 'express';
import { CategoryModel } from '../models/Category';
import { Category } from '../models/types';

export class CategoryController {
  // Create a new category
  static async create(req: Request, res: Response): Promise<void> {
    try {
      const { name, image, description, tax_applicability, tax, tax_type } = req.body;

      if (!name) {
        res.status(400).json({ error: 'Name is required' });
        return;
      }

      if (tax_applicability === undefined || tax_applicability === null) {
        res.status(400).json({ error: 'Tax applicability is required' });
        return;
      }

      const categoryData: Category = {
        name,
        image,
        description,
        tax_applicability,
        tax: tax_applicability ? tax : 0,
        tax_type: tax_applicability ? tax_type : null
      };

      const category = await CategoryModel.create(categoryData);
      res.status(201).json({
        message: 'Category created successfully',
        data: category
      });
    } catch (error: any) {
      if (error.code === '23505') {
        res.status(409).json({ error: 'Category with this name already exists' });
      } else {
        console.error('Error creating category:', error);
        res.status(500).json({ error: 'Internal server error' });
      }
    }
  }

  // Get all categories
  static async getAll(req: Request, res: Response): Promise<void> {
    try {
      const categories = await CategoryModel.findAll();
      res.status(200).json({
        message: 'Categories retrieved successfully',
        data: categories,
        count: categories.length,
        howToCreate: {
          method: 'POST',
          endpoint: '/api/categories',
          body: {
            name: 'string (required)',
            image: 'string (optional)',
            description: 'string (optional)',
            tax_applicability: 'boolean (required)',
            tax: 'number (required if tax_applicability is true)',
            tax_type: 'string (optional)'
          },
          example: {
            name: 'Electronics',
            tax_applicability: true,
            tax: 18,
            tax_type: 'GST'
          }
        }
      });
    } catch (error) {
      console.error('Error fetching categories:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // Get category by ID or name
  static async getByIdOrName(req: Request, res: Response): Promise<void> {
    try {
      const { identifier } = req.params;

      let category;
      
      // Check if identifier is a number (ID)
      if (!isNaN(Number(identifier))) {
        category = await CategoryModel.findById(Number(identifier));
      } else {
        // Otherwise, treat it as a name
        category = await CategoryModel.findByName(identifier);
      }

      if (!category) {
        res.status(404).json({ error: 'Category not found' });
        return;
      }

      res.status(200).json({
        message: 'Category retrieved successfully',
        data: category
      });
    } catch (error) {
      console.error('Error fetching category:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // Update category
  static async update(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const category = await CategoryModel.update(Number(id), updateData);

      if (!category) {
        res.status(404).json({ error: 'Category not found' });
        return;
      }

      res.status(200).json({
        message: 'Category updated successfully',
        data: category
      });
    } catch (error: any) {
      if (error.code === '23505') {
        res.status(409).json({ error: 'Category with this name already exists' });
      } else {
        console.error('Error updating category:', error);
        res.status(500).json({ error: 'Internal server error' });
      }
    }
  }
}
