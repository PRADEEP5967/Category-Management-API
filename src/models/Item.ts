import pool from '../config/database';
import { Item } from './types';

export class ItemModel {
  static async create(item: Item): Promise<Item> {
    const query = `
      INSERT INTO items (
        category_id, sub_category_id, name, image, description,
        tax_applicability, tax, base_amount, discount, total_amount
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
      RETURNING *
    `;
    
    const values = [
      item.category_id || null,
      item.sub_category_id || null,
      item.name,
      item.image || null,
      item.description || null,
      item.tax_applicability,
      item.tax || 0,
      item.base_amount,
      item.discount,
      item.total_amount
    ];
    
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async findAll(): Promise<Item[]> {
    const query = 'SELECT * FROM items ORDER BY created_at DESC';
    const result = await pool.query(query);
    return result.rows;
  }

  static async findByCategory(categoryId: number): Promise<Item[]> {
    const query = 'SELECT * FROM items WHERE category_id = $1 ORDER BY created_at DESC';
    const result = await pool.query(query, [categoryId]);
    return result.rows;
  }

  static async findBySubCategory(subCategoryId: number): Promise<Item[]> {
    const query = 'SELECT * FROM items WHERE sub_category_id = $1 ORDER BY created_at DESC';
    const result = await pool.query(query, [subCategoryId]);
    return result.rows;
  }

  static async findById(id: number): Promise<Item | null> {
    const query = 'SELECT * FROM items WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  }

  static async findByName(name: string): Promise<Item | null> {
    const query = 'SELECT * FROM items WHERE name = $1';
    const result = await pool.query(query, [name]);
    return result.rows[0] || null;
  }

  static async search(searchTerm: string): Promise<Item[]> {
    const query = 'SELECT * FROM items WHERE name ILIKE $1 ORDER BY created_at DESC';
    const result = await pool.query(query, [`%${searchTerm}%`]);
    return result.rows;
  }

  static async update(id: number, item: Partial<Item>): Promise<Item | null> {
    const fields: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    if (item.name !== undefined) {
      fields.push(`name = $${paramCount++}`);
      values.push(item.name);
    }
    if (item.image !== undefined) {
      fields.push(`image = $${paramCount++}`);
      values.push(item.image);
    }
    if (item.description !== undefined) {
      fields.push(`description = $${paramCount++}`);
      values.push(item.description);
    }
    if (item.tax_applicability !== undefined) {
      fields.push(`tax_applicability = $${paramCount++}`);
      values.push(item.tax_applicability);
    }
    if (item.tax !== undefined) {
      fields.push(`tax = $${paramCount++}`);
      values.push(item.tax);
    }
    if (item.base_amount !== undefined) {
      fields.push(`base_amount = $${paramCount++}`);
      values.push(item.base_amount);
    }
    if (item.discount !== undefined) {
      fields.push(`discount = $${paramCount++}`);
      values.push(item.discount);
    }
    if (item.total_amount !== undefined) {
      fields.push(`total_amount = $${paramCount++}`);
      values.push(item.total_amount);
    }

    fields.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(id);

    const query = `
      UPDATE items
      SET ${fields.join(', ')}
      WHERE id = $${paramCount}
      RETURNING *
    `;

    const result = await pool.query(query, values);
    return result.rows[0] || null;
  }
}
