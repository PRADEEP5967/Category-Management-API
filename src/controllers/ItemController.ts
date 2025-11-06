import { Request, Response } from 'express';
import { ItemModel } from '../models/Item';
import { CategoryModel } from '../models/Category';
import { SubCategoryModel } from '../models/SubCategory';
import { Item } from '../models/types';

export class ItemController {
  // Create a new item
  static async create(req: Request, res: Response): Promise<void> {
    try {
      const {
        category_id,
        sub_category_id,
        name,
        image,
        description,
        tax_applicability,
        tax,
        base_amount,
        discount
      } = req.body;

      // Validate required fields
      if (!name) {
        res.status(400).json({ error: 'Name is required' });
        return;
      }

      if (!category_id && !sub_category_id) {
        res.status(400).json({ error: 'Either category_id or sub_category_id is required' });
        return;
      }

      if (base_amount === undefined || base_amount === null) {
        res.status(400).json({ error: 'Base amount is required' });
        return;
      }

      // Verify category or sub-category exists
      if (sub_category_id) {
        const subCategory = await SubCategoryModel.findById(sub_category_id);
        if (!subCategory) {
          res.status(404).json({ error: 'Sub-category not found' });
          return;
        }
      } else if (category_id) {
        const category = await CategoryModel.findById(category_id);
        if (!category) {
          res.status(404).json({ error: 'Category not found' });
          return;
        }
      }

      // Calculate total amount
      const discountAmount = discount || 0;
      const total_amount = base_amount - discountAmount;

      const itemData: Item = {
        category_id: category_id || null,
        sub_category_id: sub_category_id || null,
        name,
        image,
        description,
        tax_applicability: tax_applicability || false,
        tax: tax || 0,
        base_amount,
        discount: discountAmount,
        total_amount
      };

      const item = await ItemModel.create(itemData);
      res.status(201).json({
        message: 'Item created successfully',
        data: item
      });
    } catch (error) {
      console.error('Error creating item:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // Get all items
  static async getAll(req: Request, res: Response): Promise<void> {
    try {
      const items = await ItemModel.findAll();
      res.status(200).json({
        message: 'Items retrieved successfully',
        data: items,
        count: items.length,
        howToCreate: {
          method: 'POST',
          endpoint: '/api/items',
          body: {
            category_id: 'number (optional)',
            sub_category_id: 'number (optional)',
            name: 'string (required)',
            image: 'string (optional)',
            description: 'string (optional)',
            tax_applicability: 'boolean (optional, default: false)',
            tax: 'number (optional, default: 0)',
            base_amount: 'number (required)',
            discount: 'number (optional, default: 0)'
          },
          note: 'total_amount is auto-calculated as base_amount - discount. Either category_id or sub_category_id is required.',
          example: {
            sub_category_id: 1,
            name: 'iPhone 15 Pro',
            base_amount: 1000,
            discount: 100,
            tax_applicability: true,
            tax: 18
          }
        }
      });
    } catch (error) {
      console.error('Error fetching items:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // Get all items under a category
  static async getByCategory(req: Request, res: Response): Promise<void> {
    try {
      const { categoryId } = req.params;

      const items = await ItemModel.findByCategory(Number(categoryId));
      res.status(200).json({
        message: 'Items retrieved successfully',
        data: items,
        count: items.length
      });
    } catch (error) {
      console.error('Error fetching items:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // Get all items under a sub-category
  static async getBySubCategory(req: Request, res: Response): Promise<void> {
    try {
      const { subCategoryId } = req.params;

      const items = await ItemModel.findBySubCategory(Number(subCategoryId));
      res.status(200).json({
        message: 'Items retrieved successfully',
        data: items,
        count: items.length
      });
    } catch (error) {
      console.error('Error fetching items:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // Get item by ID or name
  static async getByIdOrName(req: Request, res: Response): Promise<void> {
    try {
      const { identifier } = req.params;

      let item;
      
      // Check if identifier is a number (ID)
      if (!isNaN(Number(identifier))) {
        item = await ItemModel.findById(Number(identifier));
      } else {
        // Otherwise, treat it as a name
        item = await ItemModel.findByName(identifier);
      }

      if (!item) {
        res.status(404).json({ error: 'Item not found' });
        return;
      }

      res.status(200).json({
        message: 'Item retrieved successfully',
        data: item
      });
    } catch (error) {
      console.error('Error fetching item:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // Search items by name
  static async search(req: Request, res: Response): Promise<void> {
    try {
      const { name } = req.query;

      if (!name) {
        res.status(400).json({ error: 'Search name parameter is required' });
        return;
      }

      const items = await ItemModel.search(name as string);
      res.status(200).json({
        message: 'Search completed successfully',
        data: items,
        count: items.length
      });
    } catch (error) {
      console.error('Error searching items:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // Update item
  static async update(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const updateData = req.body;

      // Recalculate total_amount if base_amount or discount is updated
      if (updateData.base_amount !== undefined || updateData.discount !== undefined) {
        const currentItem = await ItemModel.findById(Number(id));
        if (currentItem) {
          const base = updateData.base_amount !== undefined ? updateData.base_amount : currentItem.base_amount;
          const discount = updateData.discount !== undefined ? updateData.discount : currentItem.discount;
          updateData.total_amount = base - discount;
        }
      }

      const item = await ItemModel.update(Number(id), updateData);

      if (!item) {
        res.status(404).json({ error: 'Item not found' });
        return;
      }

      res.status(200).json({
        message: 'Item updated successfully',
        data: item
      });
    } catch (error) {
      console.error('Error updating item:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}
