-- BrickStore - Stage 11: MariaDB schema and initial inventory
SET NAMES utf8mb4;
CREATE DATABASE IF NOT EXISTS brickstore CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE brickstore;

CREATE TABLE users (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nume VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    parola_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE categories (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nume VARCHAR(50) NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE legoSets (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNSIGNED NOT NULL,
    category_id INT UNSIGNED NULL,
    name VARCHAR(100) NOT NULL,
    setNumber VARCHAR(30) NOT NULL,
    pieces INT UNSIGNED NOT NULL CHECK (pieces > 0),
    price DECIMAL(12,2) NULL CHECK (price >= 0),
    currency ENUM('USD') NOT NULL DEFAULT 'USD',
    `condition` ENUM('new','used','sealed') NOT NULL DEFAULT 'new',
    available BOOLEAN NOT NULL DEFAULT TRUE,
    image TEXT NOT NULL,
    images JSON NOT NULL,
    description TEXT NOT NULL,
    instructionsUrl TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uq_user_set (user_id, setNumber),
    CONSTRAINT fk_lego_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_lego_category FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO users (id, nume, email, parola_hash)
VALUES (1, 'Ana Demo', 'ana@brickstore.local', '$2b$10$wWx4n7ZQoSELKxLEfWhfJOrOj9pGdN.DUZu94dTi701HE1/XZpKo.'),
       (2, 'Bogdan Demo', 'bogdan@brickstore.local', '$2b$10$DE0UvY/0FzyCA89FgpUE7Oim/RaK6XBENM1PugqjKtlG7R6a.y5va');

INSERT INTO categories (id, nume) VALUES
(1, 'Star Wars'),
(2, 'Technic'),
(3, 'Architecture'),
(4, 'Icons'),
(5, 'Harry Potter'),
(6, 'Ideas'),
(7, 'Test');

INSERT INTO legoSets (id, user_id, category_id, name, setNumber, pieces, price, currency, `condition`, available, image, images, description, instructionsUrl) VALUES
(1, 1, 1, 'Millennium Falcon', '75192', 7541, 849.99, 'USD', 'sealed', TRUE, '/images/75192/main.jpg', '["/images/75192/main.jpg", "/images/75192/detail-1.jpg", "/images/75192/detail-2.jpg"]', 'A detailed Ultimate Collector Series model of the Millennium Falcon, featuring intricate interior sections and iconic Star Wars details.', 'https://www.lego.com/en-us/service/buildinginstructions/75192'),
(2, 1, 2, 'Porsche 911 RSR', '42096', 1580, 149.99, 'USD', 'used', FALSE, '/images/42096/main.jpg', '["/images/42096/main.jpg", "/images/42096/detail-1.jpg", "/images/42096/detail-2.jpg"]', 'A LEGO Technic replica of the Porsche 911 RSR, featuring realistic engineering details and a detailed racing design.', 'https://www.lego.com/en-us/service/buildinginstructions/42096'),
(3, 1, 3, 'Great Pyramid of Giza', '21058', 1476, 139.99, 'USD', 'new', TRUE, '/images/21058/main.jpg', '["/images/21058/main.jpg", "/images/21058/detail-1.jpg", "/images/21058/detail-2.jpg"]', 'An architectural recreation of the Great Pyramid of Giza, showing the monument as it may have appeared in ancient Egypt.', 'https://www.lego.com/en-us/service/buildinginstructions/21058'),
(4, 1, 4, 'Titanic', '10294', 9090, NULL, 'USD', 'sealed', TRUE, '/images/10294/main.jpg', '["/images/10294/main.jpg", "/images/10294/detail-1.jpg", "/images/10294/detail-2.jpg"]', 'A large-scale model of the RMS Titanic, featuring detailed decks, lifeboats, and interior cross-sections.', 'https://www.lego.com/en-us/service/buildinginstructions/10294'),
(5, 1, 4, 'Eiffel Tower', '10307', 10001, NULL, 'USD', 'new', TRUE, '/images/10307/main.jpg', '["/images/10307/main.jpg", "/images/10307/detail-1.jpg", "/images/10307/detail-2.jpg"]', 'An impressive LEGO recreation of the Eiffel Tower, capturing its recognizable iron lattice structure.', 'https://www.lego.com/en-us/service/buildinginstructions/10307'),
(6, 1, 4, 'NASA Artemis Space Launch System', '10341', 3601, NULL, 'USD', 'sealed', FALSE, '/images/10341/main.jpg', '["/images/10341/main.jpg", "/images/10341/detail-1.jpg", "/images/10341/detail-2.jpg"]', 'A detailed display model inspired by NASA''s Artemis Space Launch System and its mobile launch tower.', 'https://www.lego.com/en-us/service/buildinginstructions/10341'),
(7, 2, 5, 'Hogwarts Castle', '71043', 6020, NULL, 'USD', 'used', TRUE, '/images/71043/main.jpg', '["/images/71043/main.jpg", "/images/71043/detail-1.jpg", "/images/71043/detail-2.jpg"]', 'A microscale recreation of Hogwarts Castle, featuring towers, classrooms, and memorable locations from the Harry Potter universe.', 'https://www.lego.com/en-us/service/buildinginstructions/71043'),
(8, 2, 2, 'Lamborghini Sián FKP 37', '42115', 3696, NULL, 'USD', 'sealed', TRUE, '/images/42115/main.jpg', '["/images/42115/main.jpg", "/images/42115/detail-1.jpg", "/images/42115/detail-2.jpg"]', 'A LEGO Technic supercar model featuring a V12 engine, working transmission, and Lamborghini-inspired styling.', 'https://www.lego.com/en-us/service/buildinginstructions/42115'),
(9, 2, 4, 'The Lord of the Rings: Rivendell', '10316', 6167, NULL, 'USD', 'new', TRUE, '/images/10316/main.jpg', '["/images/10316/main.jpg", "/images/10316/detail-1.jpg", "/images/10316/detail-2.jpg"]', 'A detailed recreation of Rivendell from The Lord of the Rings, featuring Elven architecture and recognizable scenes.', 'https://www.lego.com/en-us/service/buildinginstructions/10316'),
(10, 2, 4, 'Concorde', '10318', 2083, NULL, 'USD', 'sealed', TRUE, '/images/10318/main.jpg', '["/images/10318/main.jpg", "/images/10318/detail-1.jpg", "/images/10318/detail-2.jpg"]', 'A display model of the Concorde supersonic aircraft, including its distinctive nose and elegant aerodynamic shape.', 'https://www.lego.com/en-us/service/buildinginstructions/10318'),
(11, 2, 6, 'Vincent van Gogh – The Starry Night', '21333', 2316, NULL, 'USD', 'new', FALSE, '/images/21333/main.jpg', '["/images/21333/main.jpg", "/images/21333/detail-1.jpg", "/images/21333/detail-2.jpg"]', 'A three-dimensional LEGO interpretation of Vincent van Gogh''s famous painting, The Starry Night.', 'https://www.lego.com/en-us/service/buildinginstructions/21333'),
(12, 2, 2, 'McLaren P1', '42172', 3893, NULL, 'USD', 'sealed', TRUE, '/images/42172/main.jpg', '["/images/42172/main.jpg", "/images/42172/detail-1.jpg", "/images/42172/detail-2.jpg"]', 'A LEGO Technic recreation of the McLaren P1 hypercar, featuring complex mechanical details and an aerodynamic body.', 'https://www.lego.com/en-us/service/buildinginstructions/42172');
