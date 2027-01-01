CREATE TABLE IF NOT EXISTS `user` (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS card (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  template VARCHAR(100),
  fullname VARCHAR(150) NOT NULL,
  job VARCHAR(150),
  company VARCHAR(150),
  email VARCHAR(150),
  phone_number VARCHAR(50),
  website VARCHAR(255),
  address VARCHAR(255),
  short_description TEXT,
  social_media_link TEXT,
  profile LONGTEXT,
  qr_code TEXT,
  FOREIGN KEY (user_id) REFERENCES `user`(id) ON DELETE CASCADE
) CHARACTER SET utf8mb4;
