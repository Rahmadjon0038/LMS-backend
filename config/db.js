const mysql = require('mysql2');

const pool = mysql.createPool({
    host: 'localhost',       
    user: 'rahmadjon',            
    password: 'parolingiz',    
    database: 'lms',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

const db = pool.promise();

db.getConnection()
  .then(() => console.log('MariaDB bazasiga ulanish muvaffaqiyatli'))
  .catch((err) => console.log('Bazaga ulanishda xatolik', err));

module.exports = db;
