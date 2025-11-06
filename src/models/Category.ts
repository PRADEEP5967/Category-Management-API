import pool from '../config/database';
import { Category } from './types';

export class CategoryModel {
  static async create(category: Category): Promise<Category> {
    const query = `
      INSERT INTO categories (name, image, description, tax_applicability, tax, tax_type)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `;
    
    const values = [
      category.name,
      category.image || null,
      category.description || null,
      category.tax_applicability,
      category.tax || 0,
      category.tax_type || null
    ];
    
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async findAll(): Promise<Category[]> {
    const query = 'SELECT * FROM categories ORDER BY created_at DESC';
    const result = await pool.query(query);
    return result.rows;
  }

  static async findById(id: number): Promise<Category | null> {
    const query = 'SELECT * FROM categories WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  }

  static async findByName(name: string): Promise<Category | null> {
    const query = 'SELECT * FROM categories WHERE name = $1';
    const result = await pool.query(query, [name]);
    return result.rows[0] || null;
  }

  static async update(id: number, category: Partial<Category>): Promise<Category | null> {
    const fields: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    if (category.name !== undefined) {
      fields.push(`name = $${paramCount++}`);
      values.push(category.name);
    }
    if (category.image !== undefined) {
      fields.push(`image = $${paramCount++}`);
      values.push(category.image);
    }
    if (category.description !== undefined) {
      fields.push(`description = $${paramCount++}`);
      values.push(category.description);
    }
    if (category.tax_applicability !== undefined) {
      fields.push(`tax_applicability = $${paramCount++}`);
      values.push(category.tax_applicability);
    }
    if (category.tax !== undefined) {
      fields.push(`tax = $${paramCount++}`);
      values.push(category.tax);
    }
    if (category.tax_type !== undefined) {
      fields.push(`tax_type = $${paramCount++}`);
      values.push(category.tax_type);
    }

    fields.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(id);

    const query = `
      UPDATE categories
      SET ${fields.join(', ')}
      WHERE id = $${paramCount}
      RETURNING *
    `;

    const result = await pool.query(query, values);
    return result.rows[0] || null;
  }
}
