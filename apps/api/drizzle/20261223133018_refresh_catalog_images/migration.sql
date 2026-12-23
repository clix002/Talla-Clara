-- Only replace unchanged products from the previous seed.
UPDATE products AS p
SET name = v.new_name, description = v.new_name, image_key = v.new_key
FROM (VALUES
	('05-upper', 'Polo gris jaspeado', 'heCkJQqgIn3y4zhVnXeCaqsbTFXGYWBulrPHek7yf8MAnO2J', 'Polo gris jaspeado', 'heCkJQqgIn3yeO3aUYuYIzSXbPfJr5ciLD3s2A0xMByTNuE7'),
	('05-lower', 'Jean recto azul oscuro', 'heCkJQqgIn3yDOafJyW4WSz0oUFcjmX6vwtQThVC7KMrslJ2', 'Jean recto azul oscuro', 'heCkJQqgIn3ynygbn4iseWaHt96SrpmqG3LEFNiu5ol1AT4b'),
	('05-footwear', 'Zapatillas de gamuza marrón', 'heCkJQqgIn3ynbdCd8iseWaHt96SrpmqG3LEFNiu5ol1AT4b', 'Zapatillas de gamuza marrón', 'heCkJQqgIn3yNFzrgisslWG7SHQhoXEgVurmz1xtqpYdUFiT'),
	('06-upper', 'Polo azul lavado', 'heCkJQqgIn3yZ5QGGLjAl1SmkDtcK3P59MJXOx6Lf70iBoFI', 'Polo azul lavado', 'heCkJQqgIn3yBmBb3sS46PqWxg3Qu5TamFGycRLiMZpzX8Ht'),
	('06-lower', 'Bermuda cargo piedra', 'heCkJQqgIn3ynZKMEjFiseWaHt96SrpmqG3LEFNiu5ol1AT4', 'Bermuda cargo piedra', 'heCkJQqgIn3yZFRdwRjAl1SmkDtcK3P59MJXOx6Lf70iBoFI'),
	('06-footwear', 'Zapatillas blancas y naranjas', 'heCkJQqgIn3yvHzasCry4DoJPBxKXWwSpm76lh0tUTgNcqVu', 'Zapatillas blancas y naranjas', 'heCkJQqgIn3y1gQPXhA7Kaq6v2kQIdYZVUXGz4xWTFPJCjSh'),
	('07-upper', 'Saco gris con blusa', 'heCkJQqgIn3yIkG9bt3dVMXvxc4jazYOKwERl7mGCTZIfi1r', 'Saco con blusa', 'heCkJQqgIn3y1RaeaVA7Kaq6v2kQIdYZVUXGz4xWTFPJCjSh'),
	('07-lower', 'Pantalón de vestir gris', 'heCkJQqgIn3yijHZeV4FPARs5c6oDQSHJfEbTYIC8XONizLv', 'Pantalón de vestir', 'heCkJQqgIn3yNvg4hosslWG7SHQhoXEgVurmz1xtqpYdUFiT'),
	('07-footwear', 'Botines negros', 'heCkJQqgIn3ykCysTz8fVaDSJQk9TXM2pbzI0lyeEoG8UjgH', 'Botines negros', 'heCkJQqgIn3yrVqVuGC4y1O70mwNTln8IUHZaVLbMgWDjK5C'),
	('08-upper', 'Saco azul con chaleco y corbata', 'heCkJQqgIn3y8KtkbU6EaXUhgDS7JQwlstGkB2cLpr1KbWyH', 'Saco con chaleco y corbata', 'heCkJQqgIn3yiPVDPCFPARs5c6oDQSHJfEbTYIC8XONizLvU'),
	('08-lower', 'Pantalón azul de rayas', 'heCkJQqgIn3yqB47eNQGfWlNv9oMe5F3OSi8E4aAbyUcsdP7', 'Pantalón de rayas', 'heCkJQqgIn3yehsOb9uYIzSXbPfJr5ciLD3s2A0xMByTNuE7'),
	('08-footwear', 'Zapatos de cuero coñac', 'heCkJQqgIn3ybgHkNpEunwSjNMU527gp861sAP3ZvFrcxleK', 'Zapatos de cuero coñac', 'heCkJQqgIn3yWqJOaapwVTeSIbR6XOnzh35Ds4CB8MPGKvNt'),
	('09-upper', 'Casaca bomber oliva', 'heCkJQqgIn3yF8IlrQZh5C0ftXLTBDsUrKyzoVkAq48j1R6N', 'Casaca bomber', 'heCkJQqgIn3yguKoOdb4K6kleThF3Q1L0uiqANMsngyOd9Xz'),
	('09-lower', 'Jean azul oscuro', 'heCkJQqgIn3y8WXHs7K6EaXUhgDS7JQwlstGkB2cLpr1KbWy', 'Jean azul oscuro', 'heCkJQqgIn3ySpG7m81I6ghPVoYFNK2juUZkctTwW14ezv87'),
	('09-footwear', 'Zapatillas de suela oliva', 'heCkJQqgIn3yS4Ap9T1I6ghPVoYFNK2juUZkctTwW14ezv87', 'Zapatillas de suela oliva', 'heCkJQqgIn3yaQ7PCadIMZ6vpi5Kfc3Vso4bhk0S2nmYOWJR'),
	('10-upper', 'Blazer teja', 'heCkJQqgIn3yK74TKnfCUHBX94l3mu7kJT5AP2fNtWVG6oRE', 'Blazer teja', 'heCkJQqgIn3yrO3SBvC4y1O70mwNTln8IUHZaVLbMgWDjK5C'),
	('10-lower', 'Pantalón ancho azul marino', 'heCkJQqgIn3yo2UgrqgyqrLJ6gAZz23I7dfhpjNDuQRyX5aV', 'Pantalón ancho azul marino', 'heCkJQqgIn3y4GCz4TeCaqsbTFXGYWBulrPHek7yf8MAnO2J'),
	('10-footwear', 'Zapatillas urbanas blancas', 'heCkJQqgIn3ygXkMuW4K6kleThF3Q1L0uiqANMsngyOd9XzY', 'Zapatillas urbanas blancas', 'heCkJQqgIn3yyrSGOoRs0LICehmzcO1vWNqZSwaFJ6toXjDQ')
) AS v(id, old_name, old_key, new_name, new_key)
WHERE p.id = v.id AND p.name = v.old_name
	AND p.description = v.old_name AND p.image_key = v.old_key;
