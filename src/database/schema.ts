import pool from '../config/database';

const createTables = async () => {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');

    // Create Categories table
    await client.query(`
      CREATE TABLE IF NOT EXISTS categories (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL UNIQUE,
        image VARCHAR(500),
        description TEXT,
        tax_applicability BOOLEAN DEFAULT false,
        tax NUMERIC(5,2) DEFAULT 0,
        tax_type VARCHAR(50),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create SubCategories table
    await client.query(`
      CREATE TABLE IF NOT EXISTS sub_categories (
        id SERIAL PRIMARY KEY,
        category_id INTEGER NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
        name VARCHAR(255) NOT NULL,
        image VARCHAR(500),
        description TEXT,
        tax_applicability BOOLEAN,
        tax NUMERIC(5,2),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(category_id, name)
      )
    `);

    // Create Items table
    await client.query(`
      CREATE TABLE IF NOT EXISTS items (
        id SERIAL PRIMARY KEY,
        category_id INTEGER REFERENCES categories(id) ON DELETE CASCADE,
        sub_category_id INTEGER REFERENCES sub_categories(id) ON DELETE CASCADE,
        name VARCHAR(255) NOT NULL,
        image VARCHAR(500),
        description TEXT,
        tax_applicability BOOLEAN DEFAULT false,
        tax NUMERIC(5,2) DEFAULT 0,
        base_amount NUMERIC(10,2) NOT NULL,
        discount NUMERIC(10,2) DEFAULT 0,
        total_amount NUMERIC(10,2) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        CHECK (category_id IS NOT NULL OR sub_category_id IS NOT NULL)
      )
    `);

    // Create indexes for better query performance
    await client.query(`
      CREATE INDEX IF NOT EXISTS idx_subcategories_category_id ON sub_categories(category_id)
    `);
    
    await client.query(`
      CREATE INDEX IF NOT EXISTS idx_items_category_id ON items(category_id)
    `);
    
    await client.query(`
      CREATE INDEX IF NOT EXISTS idx_items_sub_category_id ON items(sub_category_id)
    `);
    
    await client.query(`
      CREATE INDEX IF NOT EXISTS idx_items_name ON items(name)
    `);

    await client.query('COMMIT');
    console.log('Database tables created successfully');
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error creating tables:', error);
    throw error;
  } finally {
    client.release();
  }
};

export default createTables;
