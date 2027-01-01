CREATE DATABASE IF NOT EXISTS cardify;
USE cardify;

CREATE TABLE IF NOT EXISTS `user` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(255) NULL,
  `email` VARCHAR(255) NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `role` VARCHAR(20) NOT NULL DEFAULT 'user',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user_email` (`email`)
);

CREATE TABLE IF NOT EXISTS `card` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` INT UNSIGNED NOT NULL,
  `template` VARCHAR(255) NULL,
  `fullname` VARCHAR(255) NOT NULL,
  `job` VARCHAR(255) NULL,
  `company` VARCHAR(255) NULL,
  `email` VARCHAR(255) NULL,
  `phone_number` VARCHAR(50) NULL,
  `website` VARCHAR(255) NULL,
  `address` VARCHAR(255) NULL,
  `short_description` TEXT NULL,
  `social_media_link` TEXT NULL,
  `profile` VARCHAR(255) NULL,
  `qr_code` VARCHAR(255) NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_card_user_id` (`user_id`),
  CONSTRAINT `fk_card_user`
    FOREIGN KEY (`user_id`) REFERENCES `user` (`id`)
    ON DELETE CASCADE
);
