INSERT INTO categories (id, name) VALUES ('fixtures', 'Pruebas');
INSERT INTO models (id, collection, glb_key, zones_key) VALUES
  ('a', 'men', 'a.glb', 'a.bin'), ('b', 'women', 'b.glb', 'b.bin'), ('c', 'men', 'c.glb', 'c.bin');
INSERT INTO products (id, name, description, category_id, model_id, slot, image_key) VALUES
  ('1', 'Prueba 100%', '', 'fixtures', 'a', 'upper', 'polo.webp'),
  ('2', 'Prueba', '', 'fixtures', 'b', 'upper', NULL),
  ('0', 'Sin variantes', '', 'fixtures', 'c', 'upper', NULL);
INSERT INTO colors (id, name, hex) VALUES ('black', 'Negro', '#000000'), ('red', 'Rojo', '#ff0000');
INSERT INTO sizes (id, system, label) VALUES ('m', 'alpha', 'M'), ('s', 'alpha', 'S');
INSERT INTO variants (product_id, color_id, size_id, price_cents, currency, stock) VALUES
  ('1', 'red', 'm', 2000, 'PEN', 2),
  ('1', 'black', 's', 1000, 'PEN', 1),
  ('1', 'red', 's', 2500, 'PEN', 3),
  ('2', 'black', 'm', 1500, 'PEN', 1);
