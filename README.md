# App de Grillas y Cobertura

Frontend estático para GitHub Pages. Base de datos y login: Supabase (a conectar).

## Estructura
| Carpeta/archivo | Rol | Equivale en el plan Python |
|---|---|---|
| `index.html` | Pantalla única con pestañas por perfil | `templates/` |
| `css/estilos.css` | Estilos | `static/` |
| `js/datos.js` | Datos de ejemplo en memoria | tablas (provisorio) |
| `js/reglas.js` | Días seguidos, horas, extras | `rules.py` |
| `js/app.js` | Vistas por perfil y acciones | `services.py` + plantillas |
| `js/config.js` | URL y clave anon de Supabase | configuración |
| `sql/` | Tablas, reglas, RLS, auditoría (próximo paso) | `models.py` + validación de servidor |

## Publicar en GitHub Pages
Subir todo a un repositorio, luego Settings > Pages > Deploy from a branch > `main` / root.

## Próximos pasos
1. Crear proyecto en Supabase y completar `js/config.js`.
2. Escribir `sql/01_tablas.sql` y `sql/02_reglas.sql`.
3. Reemplazar los datos de `datos.js` por llamadas a Supabase y las acciones de `app.js` por funciones RPC.
