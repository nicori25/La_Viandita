# Actualización de acceso y recuperación

1. En Supabase SQL Editor ejecutar `sql/upgrade_roles.sql` después de las migraciones originales (`upgrade_gestion.sql` y `upgrade_registro.sql`). No volver a ejecutar las políticas antiguas después de esta actualización.
2. Si las siete cuentas de prueba ya existen en Authentication > Users y son exclusivamente de demostración, ejecutar opcionalmente `sql/vincular_roles_prueba.sql`. Verificar que devuelve siete filas con sus roles correspondientes. No crea usuarios ni cambia claves.
3. En Authentication > Sign In / Providers > Email, comprobar que la longitud mínima de contraseña es 6 si se desea aceptar exactamente seis caracteres; otras reglas del proveedor pueden seguir aplicándose. Se conserva el mínimo de 12 en el registro original. Para producción se recomiendan contraseñas más largas.
4. Reemplazar el código del repositorio con este ZIP y desplegar mediante el workflow original. Para correr local: `npm ci`, `npm run dev`. Para pruebas unitarias: `npm test`.

## Vistas
- Administración: todos los módulos.
- Tesorero: libro de caja (inicio), suscripciones, informe, proyecto.
- Distribución: pedidos (inicio), entregas, menú, proyecto.
- Secretario: asociados (inicio), tareas, actas, proyecto.
- Asociado: resumen agregado (inicio), menú, proyecto.
- Docente asesor: resumen, menú, tareas, actas, informe, proyecto; solo lectura.
- Director: resumen, informe, proyecto; solo lectura.

El resumen e informe contienen indicadores agregados generales según el diseño original. Algunas tablas de referencia son consultables por roles que las necesitan para formularios, aunque no aparezcan como módulos en el menú. Por ejemplo, distribución necesita asociar pedidos con suscripciones. Las políticas SQL bloquean escrituras fuera del rol y el acceso a tablas ajenas. Las cuentas se identifican por el perfil de `public.usuarios`, no por el nombre del correo ni por metadatos editables.

No se aplicaron migraciones ni se modificó el proyecto remoto. Pruebas unitarias ejecutadas: 13 aprobadas. Las pruebas de navegador y compilación requieren instalar las dependencias; no se pudieron verificar en este entorno por falta de acceso a paquetes npm.
