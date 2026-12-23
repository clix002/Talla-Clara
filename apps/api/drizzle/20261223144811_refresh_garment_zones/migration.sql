UPDATE models AS m
SET zones_key = v.new_key
FROM (VALUES
	('man-in-t-shirt', 'heCkJQqgIn3yngtshXiseWaHt96SrpmqG3LEFNiu5ol1AT4b', 'heCkJQqgIn3yZbODzujAl1SmkDtcK3P59MJXOx6Lf70iBoFI', 'heCkJQqgIn3ysVM8LlK6Edmhe13oMYbAKgXP7cWlVLTOqGnU'),
	('teen-character', 'heCkJQqgIn3yguChzgz4K6kleThF3Q1L0uiqANMsngyOd9Xz', 'heCkJQqgIn3yiIlwAUFPARs5c6oDQSHJfEbTYIC8XONizLvU', 'heCkJQqgIn3yOR72VZxwaqQMrY3vWyNbAhTzHU8GJ0dC6Rgs'),
	('business-woman', 'heCkJQqgIn3yo7zXpFyqrLJ6gAZz23I7dfhpjNDuQRyX5aVY', 'heCkJQqgIn3yBissbCS46PqWxg3Qu5TamFGycRLiMZpzX8Ht', 'heCkJQqgIn3yvHYXjOry4DoJPBxKXWwSpm76lh0tUTgNcqVu'),
	('businessman', 'heCkJQqgIn3y1xTOghOA7Kaq6v2kQIdYZVUXGz4xWTFPJCjS', 'heCkJQqgIn3yHGoh8gcitz5HQJ974BPrVWsXkyvEmSxLRqp1', 'heCkJQqgIn3yDQGUlzW4WSz0oUFcjmX6vwtQThVC7KMrslJ2'),
	('man', 'heCkJQqgIn3ySsD92s1I6ghPVoYFNK2juUZkctTwW14ezv87', 'heCkJQqgIn3ybaOaRc7EunwSjNMU527gp861sAP3ZvFrcxle', 'heCkJQqgIn3yheirEMxgIn3yGfBqgQ6Rw0FSZJu2tYzOosTl'),
	('woman', 'heCkJQqgIn3yWcB8oP5pwVTeSIbR6XOnzh35Ds4CB8MPGKvN', 'heCkJQqgIn3yQsr8aCIhcTsWGVwRLND2vniCAzJtegp39r4k', 'heCkJQqgIn3y5G38gbTU4IN63PGkCneVoAufxijZm8OQhXcb')
) AS v(id, glb_key, old_key, new_key)
WHERE m.id = v.id
  AND m.glb_key = v.glb_key
  AND m.zones_key = v.old_key;
