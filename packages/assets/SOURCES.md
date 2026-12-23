# Modelos de Grab3D para Talla Clara

Los archivos originales de [Grab3D](https://grab3d.com/models/characters/) están en formato GLB con texturas, esqueleto y animaciones. El nombre abre la ficha del personaje. Cada ficha indica [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).

La altura y el ancho corresponden a la vista de comparación de Grab3D. El ancho incluye los brazos en la pose de referencia. Para recomendar tallas faltan los contornos corporales y las medidas de cada prenda.

Cada personaje conserva su propia malla, esqueleto, texturas y animaciones.

## Modelos del catálogo

| ID  | Ficha                                                                            | Altura | Ancho en pose | Vestuario                                                         | Archivo                                                                                                                  |
| --- | -------------------------------------------------------------------------------- | -----: | ------------: | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| 05  | [Man in T-Shirt and Jeans](https://grab3d.com/models/characters/man-in-t-shirt/) | 178 cm |        109 cm | Polo gris, jean oscuro y zapatillas de gamuza                     | [Local](vestidos/man-in-t-shirt.glb) · [Descarga](https://grab3d.com/dl/man-in-t-shirt-rigged/man-in-t-shirt-rigged.glb) |
| 06  | [Teenager](https://grab3d.com/models/characters/teen-character/)                 | 165 cm |        103 cm | Polo azul, bermuda cargo, medias blancas y zapatillas naranjas    | [Local](vestidos/teen-character.glb) · [Descarga](https://grab3d.com/dl/teen-character-rigged/teen-character-rigged.glb) |
| 07  | [Business Woman](https://grab3d.com/models/characters/business-woman/)           | 170 cm |         97 cm | Traje gris de rayas, blusa crema y botines                        | [Local](vestidos/business-woman.glb) · [Descarga](https://grab3d.com/dl/business-woman-rigged/business-woman-rigged.glb) |
| 08  | [Businessman](https://grab3d.com/models/characters/businessman/)                 | 180 cm |        106 cm | Terno azul de tres piezas, corbata y zapatos marrones             | [Local](vestidos/businessman.glb) · [Descarga](https://grab3d.com/dl/businessman-rigged/businessman-rigged.glb)          |
| 09  | [Casual Man](https://grab3d.com/models/characters/man/)                          | 180 cm |        115 cm | Casaca bomber oliva, suéter crema, jean y zapatillas blancas      | [Local](vestidos/man.glb) · [Descarga](https://grab3d.com/dl/man-rigged/man-rigged.glb)                                  |
| 10  | [Casual Woman](https://grab3d.com/models/characters/woman/)                      | 170 cm |         91 cm | Blazer teja, top blanco, pantalón ancho azul y zapatillas blancas | [Local](vestidos/woman.glb) · [Descarga](https://grab3d.com/dl/woman-rigged/woman-rigged.glb)                            |

## Catálogo y selección de prendas

El [catálogo](catalogo/catalogo.json) contiene 18 productos. Las 38 fotos WebP con fondo transparente son ilustrativas y se generaron con IA. Cada archivo se identifica por producto y color. Las tallas del mismo color comparten la foto. Cada producto identifica el personaje y la zona que le corresponde.

- Al seleccionar una prenda se conserva su color y el resto de la ropa se muestra en gris opaco.
- Puedes marcar varias prendas de una fila o ver el conjunto completo. Al cambiar de fila se carga el personaje correspondiente.
- **Comparar** abre una segunda vista. Pulsa A o B para elegir dónde cambiar la selección. Al salir se conserva la vista activa.
- Arrastra para girar y usa la rueda para acercar. Con el foco en el visor usa las flechas izquierda y derecha y las teclas + y −.
- Las animaciones originales permiten revisar el movimiento. El visor no simula el ajuste de una talla ni modifica las proporciones corporales.

### Mapas de zonas

Los archivos `zonas/<modelo>.bin` siguen el orden de los triángulos de la malla GLB original. Cada byte contiene cuatro etiquetas de dos bits, desde los bits menos significativos. El valor 0 conserva el material original, 1 indica la parte superior, 2 la inferior y 3 el calzado. Si cambia la topología o el orden de índices, hay que regenerar el mapa. El visor agrupa los índices en memoria sin modificar el GLB.

### Variantes de color

Los ternos 07 y 08 permiten elegir por separado el color del saco y del pantalón. **Combinar terno** aplica el último color elegido a ambas piezas. En el 08 el chaleco sigue al saco. El 09 permite cambiar la bomber. La primera muestra recupera la textura original.

Las variantes son ilustrativas. El shader distingue la tela por el color de la textura, por lo que un detalle del mismo tono puede cambiar junto con ella. Cada vista de comparación mantiene sus propios colores mientras se conserve el modelo.
