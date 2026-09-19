-- ============================================================
--  0002 · Endurecer RLS — Jesús González Oficial
--  (auditoría de seguridad del 19-sep-2026)
--
--  NO se aplica solo. Orden exacto en Supabase → SQL Editor:
--    1. Despliega ANTES el código de la rama auditoria-arreglos-2026-09-19:
--       la agenda pública deja de leer `notas`. Si aplicas esto primero,
--       /agenda sale vacía hasta que despliegues.
--    2. Selecciona y ejecuta SOLO la PARTE 1 (crea public.admins y
--       public.es_admin(); no cambia nada visible).
--    3. Ejecuta el insert del final de este archivo con TU correo.
--    4. Ejecuta el archivo completo (es idempotente). La PARTE 2 se niega
--       a correr si public.admins está vacía, para no dejarte fuera.
--
--  Qué cambia:
--    - «tener sesión» deja de ser «ser admin»: leads, eventos, novedades
--      y articulos solo los gestiona un correo de public.admins;
--    - se BORRAN todas las políticas de esas cuatro tablas (también las
--      creadas a mano en el panel) y quedan solo las de este archivo;
--    - la agenda pública solo expone eventos publicables y sin notas;
--    - desde el sitio (anon) un lead ya no puede fijar id, fecha de
--      creación ni estado, y sus textos tienen un largo máximo.
-- ============================================================


-- ============================================================
--  PARTE 1 · Tabla de admins + public.es_admin()
-- ============================================================

-- Correos con permiso de admin. RLS activado y SIN políticas: ni anon ni
-- authenticated la pueden leer ni cambiar por la API. Solo el dueño,
-- desde el SQL Editor.
create table if not exists public.admins (
  email text primary key check (email = lower(btrim(email)))
);
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;

-- ¿El usuario de esta petición es admin? security definer para poder leer
-- public.admins (no tiene políticas) y search_path fijo contra secuestros.
create or replace function public.es_admin()
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1
    from public.admins
    where email = lower(auth.jwt() ->> 'email')
  );
$$;
revoke execute on function public.es_admin() from public, anon;
grant execute on function public.es_admin() to authenticated;


-- ============================================================
--  PARTE 2 · Políticas (solo si ya hay al menos un admin)
-- ============================================================

do $$
begin
  if not exists (select 1 from public.admins) then
    raise exception 'public.admins está vacía: ejecuta solo la PARTE 1, luego el insert del final con tu correo y después el archivo completo. No se aplicó ninguna política.';
  end if;
end
$$;

-- Parte de cero: quita TODAS las políticas de estas tablas (las de 0001 y
-- cualquiera creada a mano), así el resultado es exactamente este archivo.
do $$
declare
  tabla text;
  pol record;
begin
  foreach tabla in array array['leads', 'eventos', 'novedades', 'articulos'] loop
    for pol in
      select policyname from pg_policies
      where schemaname = 'public' and tablename = tabla
    loop
      execute format('drop policy %I on public.%I', pol.policyname, tabla);
    end loop;
  end loop;
end
$$;

-- ---------- LEADS ----------
-- El sitio (anon) solo puede CREAR; leer y editar, solo el admin.
create policy leads_insert_anon on public.leads
  for insert to anon, authenticated with check (true);
create policy leads_admin_all on public.leads
  for all to authenticated
  using ((select public.es_admin())) with check ((select public.es_admin()));

-- anon solo escribe los campos del formulario (src/utilidades/leads.ts):
-- no puede fijar id, creado_at ni estado.
revoke insert on public.leads from anon;
grant insert (nombre, whatsapp, tipo_evento, ciudad, fecha_evento, mensaje, origen)
  on public.leads to anon;

-- Largos máximos para frenar basura. NOT VALID: no revisa las filas que ya
-- existen, solo las nuevas y las que se editen. Para revisar las viejas:
--   alter table public.leads validate constraint leads_nombre_largo;  (etc.)
alter table public.leads drop constraint if exists leads_nombre_largo;
alter table public.leads add constraint leads_nombre_largo
  check (char_length(nombre) <= 120) not valid;
alter table public.leads drop constraint if exists leads_whatsapp_largo;
alter table public.leads add constraint leads_whatsapp_largo
  check (char_length(whatsapp) <= 20) not valid;
alter table public.leads drop constraint if exists leads_tipo_evento_largo;
alter table public.leads add constraint leads_tipo_evento_largo
  check (char_length(tipo_evento) <= 60) not valid;
alter table public.leads drop constraint if exists leads_ciudad_largo;
alter table public.leads add constraint leads_ciudad_largo
  check (char_length(ciudad) <= 120) not valid;
alter table public.leads drop constraint if exists leads_mensaje_largo;
alter table public.leads add constraint leads_mensaje_largo
  check (char_length(mensaje) <= 4000) not valid;
alter table public.leads drop constraint if exists leads_origen_largo;
alter table public.leads add constraint leads_origen_largo
  check (char_length(origen) <= 60) not valid;

-- ---------- EVENTOS ----------
-- El público solo ve lo publicable, lo mismo que filtra
-- src/contenido/agenda.ts (confirmado/tentativo, de hoy en adelante).
create policy eventos_select_public on public.eventos
  for select to anon
  using (estado in ('confirmado', 'tentativo') and fecha >= current_date);
create policy eventos_admin_all on public.eventos
  for all to authenticated
  using ((select public.es_admin())) with check ((select public.es_admin()));

-- anon: solo las columnas que pinta la agenda pública. Sin `notas`
-- (detalles internos) ni fechas de creación/edición.
revoke select on public.eventos from anon;
grant select (id, titulo, ciudad, fecha, estado) on public.eventos to anon;

-- ---------- NOVEDADES ----------
create policy novedades_select_public on public.novedades
  for select to anon, authenticated using (publicado = true);
create policy novedades_admin_all on public.novedades
  for all to authenticated
  using ((select public.es_admin())) with check ((select public.es_admin()));

-- ---------- ARTICULOS (blog) ----------
-- La tabla se creó fuera de este repo: solo se toca si existe.
-- Lectura pública de lo publicado (src/contenido/blog/fuente.ts);
-- escritura, solo el admin.
do $$
begin
  if to_regclass('public.articulos') is not null then
    alter table public.articulos enable row level security;
    create policy articulos_select_public on public.articulos
      for select to anon, authenticated using (publicado = true);
    create policy articulos_admin_all on public.articulos
      for all to authenticated
      using ((select public.es_admin())) with check ((select public.es_admin()));
  end if;
end
$$;


-- ============================================================
--  ANTES de la PARTE 2 (paso 3 del encabezado), con el correo con el que
--  entras al panel (el mismo de ADMIN_EMAIL en EasyPanel):
--
--    insert into public.admins(email) values (lower('<tu correo>'));
--
--  Comprobar:  select * from public.admins;
--  Además, en Authentication → Sign In / Providers: desactiva
--  «Allow new users to sign up» y los inicios de sesión anónimos.
-- ============================================================
