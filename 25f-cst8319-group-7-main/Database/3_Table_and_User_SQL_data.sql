-- Developer's NOTE:
  -- This SQL script populates the roles and users tables with initial data to support the Plus Closet application.

use plusclosetdb;

INSERT INTO roles (name) VALUES
  ('ROLE_ADMIN'),
  ('ROLE_USER'),
  ('ROLE_RESELLER');
  
  -- This has been modified with added columns
INSERT INTO users (username, email, password_hash, first_name, last_name, telephone, status)
VALUES
  ('admin', 'admin@example.com', '$2a$12$8.RxrS/ZhXj/kRK5Km8hWeZp4C/mO6uM2NYBIVSAKhEfUbk9wWTBi', 'T', 'T', '817-888-0000', 'VERIFIED'),   -- Admin, username: admin, password: password123
  ('user1', 'user@example.com', '$2a$12$8.RxrS/ZhXj/kRK5Km8hWeZp4C/mO6uM2NYBIVSAKhEfUbk9wWTBi', 'T', 'T', '817-888-0000', 'VERIFIED'), -- Regular user, username: user1, password: password123
  ('reseller1', 'reseller@example.com', '$2a$12$8.RxrS/ZhXj/kRK5Km8hWeZp4C/mO6uM2NYBIVSAKhEfUbk9wWTBi','T', 'T', '817-888-0000', 'VERIFIED'), -- Reseller, username: reseller1, password: password123
  ('jeff', 'someemail@somedomain.com', '$2a$12$8.RxrS/ZhXj/kRK5Km8hWeZp4C/mO6uM2NYBIVSAKhEfUbk9wWTBi', 'Jeff', 'c2', '817-888-0000', 'UNVERIFIED'); -- Jeff, username: jeff, password: password123, using this to test login verification email
  
  --  ADMIN
INSERT INTO user_roles (user_id, role_id)
VALUES (1, 1);

--  USER
INSERT INTO user_roles (user_id, role_id)
VALUES (2, 2);

--  RESELLER
INSERT INTO user_roles (user_id, role_id)
VALUES (3, 3);  
  
INSERT INTO reseller_profile (user_id, state, about_me)
VALUES (3, 'Ontario', 'I am a reseller of high-quality products.');

