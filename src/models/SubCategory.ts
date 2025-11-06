import pool from '../config/database';
import { SubCategory } from './types';

export class SubCategoryModel {
  static async create(subCategory: SubCategory): Promise<SubCategory> {
    const query = `
      INSERT INTO sub_categories (category_id, name, image, description, tax_applicability, tax)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `;
    
    const values = [
      subCategory.category_id,
      subCategory.name,
      subCategory.image || null,
      subCategory.description || null,
      subCategory.tax_applicability,
      subCategory.tax
    ];
    
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async findAll(): Promise<SubCategory[]> {
    const query = 'SELECT * FROM sub_categories ORDER BY created_at DESC';
    const result = await pool.query(query);
    return result.rows;
  }

  static async findByCategory(categoryId: number): Promise<SubCategory[]> {
    const query = 'SELECT * FROM sub_categories WHERE category_id = $1 ORDER BY created_at DESC';
    const result = await pool.query(query, [categoryId]);
    return result.rows;
  }

  static async findById(id: number): Promise<SubCategory | null> {
    const query = 'SELECT * FROM sub_categories WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  }

  static async findByName(name: string): Promise<SubCategory | null> {
    const query = 'SELECT * FROM sub_categories WHERE name = $1';
    const result = await pool.query(query, [name]);
    return result.rows[0] || null;
  }

  static async update(id: number, subCategory: Partial<SubCategory>): Promise<SubCategory | null> {
    const fields: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    if (subCategory.name !== undefined) {
      fields.push(`name = $${paramCount++}`);
      values.push(subCategory.name);
    }
    if (subCategory.image !== undefined) {
      fields.push(`image = $${paramCount++}`);
      values.push(subCategory.image);
    }
    if (subCategory.description !== undefined) {
      fields.push(`description = $${paramCount++}`);
      values.push(subCategory.description);
    }
    if (subCategory.tax_applicability !== undefined) {
      fields.push(`tax_applicability = $${paramCount++}`);
      values.push(subCategory.tax_applicability);
    }
    if (subCategory.tax !== undefined) {
      fields.push(`tax = $${paramCount++}`);
      values.push(subCategory.tax);
    }

    fields.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(id);

    const query = `
      UPDATE sub_categories
      SET ${fields.join(', ')}
      WHERE id = $${paramCount}
      RETURNING *
    `;

    const result = await pool.query(query, values);
    return result.rows[0] || null;
  }
}
