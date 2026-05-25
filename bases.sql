CREATE USER IF NOT EXISTS 'newuser'@'localhost' IDENTIFIED BY '';
GRANT ALL PRIVILEGES ON restoadmin_db.* TO 'newuser'@'localhost';
FLUSH PRIVILEGES;
SELECT user, host FROM mysql.user;