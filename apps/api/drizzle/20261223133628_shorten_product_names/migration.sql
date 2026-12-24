UPDATE products AS p
SET name = v.new_name, description = v.new_name
FROM (VALUES
	('05-lower', 'Jean recto azul oscuro', 'Jean recto', 'heCkJQqgIn3ynygbn4iseWaHt96SrpmqG3LEFNiu5ol1AT4b'),
	('05-footwear', 'Zapatillas de gamuza marrón', 'Zapatillas de gamuza', 'heCkJQqgIn3yNFzrgisslWG7SHQhoXEgVurmz1xtqpYdUFiT'),
	('06-lower', 'Bermuda cargo piedra', 'Bermuda cargo', 'heCkJQqgIn3yZFRdwRjAl1SmkDtcK3P59MJXOx6Lf70iBoFI'),
	('06-footwear', 'Zapatillas blancas y naranjas', 'Zapatillas bicolor', 'heCkJQqgIn3y1gQPXhA7Kaq6v2kQIdYZVUXGz4xWTFPJCjSh'),
	('08-upper', 'Saco con chaleco y corbata', 'Saco con chaleco', 'heCkJQqgIn3yiPVDPCFPARs5c6oDQSHJfEbTYIC8XONizLvU'),
	('08-footwear', 'Zapatos de cuero coñac', 'Zapatos de cuero', 'heCkJQqgIn3yWqJOaapwVTeSIbR6XOnzh35Ds4CB8MPGKvNt'),
	('09-footwear', 'Zapatillas de suela oliva', 'Zapatillas suela oliva', 'heCkJQqgIn3yaQ7PCadIMZ6vpi5Kfc3Vso4bhk0S2nmYOWJR'),
	('10-lower', 'Pantalón ancho azul marino', 'Pantalón ancho', 'heCkJQqgIn3y4GCz4TeCaqsbTFXGYWBulrPHek7yf8MAnO2J'),
	('10-footwear', 'Zapatillas urbanas blancas', 'Zapatillas urbanas', 'heCkJQqgIn3yyrSGOoRs0LICehmzcO1vWNqZSwaFJ6toXjDQ')
) AS v(id, old_name, new_name, image_key)
WHERE p.id = v.id AND p.image_key = v.image_key
	AND p.name = v.old_name AND p.description = v.old_name;
