-- Solo para las siete cuentas de demostración ya creadas en Authentication.
-- No crea cuentas ni cambia contraseñas. No ejecutar con correos de usuarios reales.
BEGIN;
WITH roles(email,rol,nombre) AS (VALUES
 ('admin@viandita.com','administracion','Administración'),
 ('tesorero@viandita.com','tesorero','Tesorero'),
 ('distribucion@viandita.com','distribucion','Distribución'),
 ('secretario@viandita.com','secretario','Secretario'),
 ('asociado@viandita.com','asociado','Asociado'),
 ('docente@viandita.com','docente_asesor','Docente asesor'),
 ('director@viandita.com','director','Director')
)
INSERT INTO public.usuarios(auth_user_id,email,rol,nombre,activo)
SELECT u.id,u.email,r.rol,r.nombre,true FROM roles r JOIN auth.users u ON lower(u.email)=r.email
ON CONFLICT(auth_user_id) DO UPDATE SET rol=excluded.rol, activo=true;
COMMIT;
SELECT email,rol,activo FROM public.usuarios WHERE email IN ('admin@viandita.com','tesorero@viandita.com','distribucion@viandita.com','secretario@viandita.com','asociado@viandita.com','docente@viandita.com','director@viandita.com') ORDER BY rol;
