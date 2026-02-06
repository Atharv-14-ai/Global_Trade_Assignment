const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME || 'Global_trade',
  process.env.DB_USER || 'postgres',
  process.env.DB_PASSWORD || 'postgres',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    dialect: 'postgres',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000
    },
    dialectOptions: process.env.NODE_ENV === 'production' ? {
      ssl: {
        require: true,
        rejectUnauthorized: false
      }
    } : {}
  }
);

// Test database connection
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connection established successfully.');
    
    // Sync models with database
    if (process.env.NODE_ENV === 'development') {
      await sequelize.sync();
      console.log('📊 Database models synchronized');
    }
    
    return true;
  } catch (error) {
    console.error('❌ Unable to connect to the database:', error.message);
    
    // If PostgreSQL not available, use SQLite for development
    if (process.env.NODE_ENV === 'development') {
      console.log('🔄 Falling back to SQLite for development...');
      
      const sqliteSequelize = new Sequelize({
        dialect: 'sqlite',
        storage: './database.sqlite',
        logging: false
      });
      
      Object.assign(sequelize, sqliteSequelize);
      
      try {
        await sequelize.authenticate();
        await sequelize.sync({ alter: true });
        console.log('✅ SQLite database connected and synchronized');
        return true;
      } catch (sqliteError) {
        console.error('❌ SQLite connection failed:', sqliteError.message);
        return false;
      }
    }
    
    return false;
  }
};

module.exports = {
  sequelize,
  testConnection,
  Sequelize
};