// init_db.js - Database initialization with auto-create
require('dotenv').config(); // Use .env for credentials
const mysql = require('mysql2');

// Database config
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'luct_database'
};

// Connect to MySQL server without specifying database first
const connection = mysql.createConnection({
  host: dbConfig.host,
  user: dbConfig.user,
  password: dbConfig.password
});

connection.connect((err) => {
  if (err) throw err;
  console.log('✅ Connected to MySQL server!');

  // Create database if not exists
  connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbConfig.database}\``, (err) => {
    if (err) throw err;
    console.log(`✅ Database '${dbConfig.database}' is ready.`);

    // Connect to the database
    const db = mysql.createConnection(dbConfig);
    db.connect((err) => {
      if (err) throw err;
      console.log(`✅ Connected to MySQL database '${dbConfig.database}'!`);

      // Tables creation queries
      const tables = [
        `CREATE TABLE IF NOT EXISTS users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            username VARCHAR(255) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,
            role ENUM('student','lecturer','prl','pl') NOT NULL,
            faculty_name VARCHAR(255),
            name VARCHAR(100),
            email VARCHAR(100),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )`,
        `CREATE TABLE IF NOT EXISTS courses (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            description TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )`,
        `CREATE TABLE IF NOT EXISTS modules (
            id INT AUTO_INCREMENT PRIMARY KEY,
            course_id INT NOT NULL,
            name VARCHAR(100) NOT NULL,
            description TEXT,
            FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
        )`,
        `CREATE TABLE IF NOT EXISTS course_lecturers (
            id INT AUTO_INCREMENT PRIMARY KEY,
            course_id INT NOT NULL,
            lecturer_id INT NOT NULL,
            assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
            FOREIGN KEY (lecturer_id) REFERENCES users(id) ON DELETE CASCADE
        )`,
        `CREATE TABLE IF NOT EXISTS reports (
            id INT AUTO_INCREMENT PRIMARY KEY,
            faculty_name VARCHAR(255),
            class_name VARCHAR(255),
            week_of_reporting VARCHAR(50),
            date_of_lecture DATE,
            course_name VARCHAR(255),
            course_code VARCHAR(255),
            lecturer_name VARCHAR(255),
            actual_students INT,
            total_registered_students INT,
            venue VARCHAR(255),
            scheduled_time TIME,
            topic_taught TEXT,
            learning_outcomes TEXT,
            recommendations TEXT,
            lecturer_id INT,
            feedback TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (lecturer_id) REFERENCES users(id)
        )`,
        `CREATE TABLE IF NOT EXISTS ratings (
            id INT AUTO_INCREMENT PRIMARY KEY,
            report_id INT,
            rating INT CHECK (rating >=1 AND rating <=5),
            user_id INT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (report_id) REFERENCES reports(id),
            FOREIGN KEY (user_id) REFERENCES users(id),
            UNIQUE KEY unique_rating (report_id, user_id)
        )`,
        `CREATE TABLE IF NOT EXISTS monitoring (
            id INT AUTO_INCREMENT PRIMARY KEY,
            description TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )`,
        `CREATE TABLE IF NOT EXISTS classes (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            description TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )`,
        `CREATE TABLE IF NOT EXISTS lectures (
            id INT AUTO_INCREMENT PRIMARY KEY,
            title VARCHAR(200) NOT NULL,
            description TEXT,
            scheduled_at DATETIME,
            class_id INT,
            course_id INT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (class_id) REFERENCES classes(id),
            FOREIGN KEY (course_id) REFERENCES courses(id)
        )`
      ];

      // Sequentially execute table creation
      const createTablesSequentially = (i = 0) => {
        if (i >= tables.length) {
          console.log('✅ All tables are set up!');
          return db.end();
        }
        db.query(tables[i], (err) => {
          if (err) throw err;
          console.log(`Table ${i+1}/${tables.length} created/verified`);
          createTablesSequentially(i + 1);
        });
      };

      createTablesSequentially();
    });

    module.exports = db;
  });
});
