# Seminario de Matemática UTN (página web)

Página generada con [Quartz](https://quartz.jzhao.xyz) a partir de las notas de Obsidian del seminario.

## Publicar cambios (manual)

1. Escribí y corregí en Obsidian todo lo que quieras: nada se publica solo.
2. Cuando quieras actualizar la página, abrí una terminal en esta carpeta y corré:

   ```
   npm run publicar
   ```

   Copia las notas de la bóveda a `content/`, las sube a GitHub y la página se actualiza en uno o dos minutos.

- Las notas con `draft: true` en sus propiedades no se publican.
- La carpeta `Plantillas` y la configuración de Obsidian no se publican.
- La ruta de la bóveda se configura en `publicar.config.json`.
- El estilo SUNMAT está en `quartz/styles/custom.scss` y se aplica a las notas con `cssclasses: sunmat`.
