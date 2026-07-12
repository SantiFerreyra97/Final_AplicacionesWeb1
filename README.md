# ViajaYa Turismo

Trabajo Práctico Final - Aplicaciones Web 1 (IES21)

## Descripción

Sitio web de una plataforma turística ficticia. Permite ver los destinos disponibles, simular una reserva calculando el costo según la cantidad de personas, los días y si se incluye una excursión, y enviar una consulta desde la página de contacto.

## Páginas

- **index.html**: página principal con presentación del sitio y destinos destacados.
- **destinos.html**: listado completo de destinos turísticos.
- **reserva.html**: formulario para simular una reserva con cálculo dinámico del costo.
- **contacto.html**: datos de contacto y formulario de consulta.

## Tecnologías utilizadas

- HTML5 semántico
- CSS3 (Flexbox, Grid, media queries, transiciones)
- Bootstrap 5
- JavaScript (DOM, validaciones, LocalStorage y SessionStorage)

## Funcionalidades principales

- Renderizado dinámico de las tarjetas de destinos desde un array de JavaScript.
- Cálculo dinámico del costo total de la reserva según destino, personas, días y excursión opcional.
- Habilitación/deshabilitación automática del checkbox de excursión según el destino elegido.
- Validaciones personalizadas de nombre, email y campos numéricos, con mensajes de error propios.
- Guardado de la última reserva en LocalStorage (se muestra al volver a entrar a la página).
- Uso de SessionStorage para pasar el destino elegido desde "Destinos" hacia el formulario de "Reserva".

## Cómo usarlo

1. Clonar o descargar este repositorio.
2. Abrir el archivo `index.html` en el navegador (no necesita instalación ni servidor).
3. Navegar entre las páginas desde el menú superior.

## Deploy

Link al sitio publicado: _[completar con el link de Netlify una vez hecho el deploy]_

## Autor

Santiago Ferreyra
