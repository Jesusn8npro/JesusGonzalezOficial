-- =====================================================================
-- Esquema de la app de gestión de agrupaciones (/gestion).
--
-- NO va en supabase/migrations: eso es la base del sitio público.
-- Este archivo se aplica en un proyecto Supabase APARTE, para que la
-- nómina y las cuentas del cliente no compartan base con el sitio.
--
-- Cada tabla corresponde a un tipo de src/gestion/tipos.ts.
-- =====================================================================

create type rol_usuario as enum ('dueno', 'admin', 'road_manager', 'musico');
create type estado_cotizacion as enum ('pendiente', 'analizando', 'aprobada', 'rechazada');
create type estado_show as enum ('confirmado', 'realizado', 'cancelado');
create type categoria_gasto as enum ('transporte', 'hotel', 'viaticos', 'sonido', 'oficina', 'otro');

-- ---------- Personas ----------

create table agrupaciones (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  color text not null default '#c9a84c',
  activa boolean not null default true,
  creada timestamptz not null default now()
);

create table musicos (
  id uuid primary key default gen_random_uuid(),
  agrupacion_id uuid not null references agrupaciones (id),
  nombre text not null,
  rol text not null, -- instrumento o cargo (acordeón, caja, asistente, conductor…)
  cedula text,
  tarifa_show bigint not null check (tarifa_show >= 0),
  telefono text,
  activo boolean not null default true
);

-- Un perfil por usuario que inicia sesión. El rol decide qué puede ver.
create table perfiles (
  id uuid primary key references auth.users (id) on delete cascade,
  nombre text not null,
  rol rol_usuario not null,
  musico_id uuid references musicos (id) -- solo para rol 'musico'
);

-- ---------- Ventas ----------

create table cotizaciones (
  id uuid primary key default gen_random_uuid(),
  agrupacion_id uuid not null references agrupaciones (id),
  cliente text not null,
  ciudad text not null,
  fecha_evento date not null,
  valor bigint not null check (valor > 0),
  estado estado_cotizacion not null default 'pendiente',
  notas text not null default '',
  creada timestamptz not null default now()
);

create table shows (
  id uuid primary key default gen_random_uuid(),
  agrupacion_id uuid not null references agrupaciones (id),
  cotizacion_id uuid references cotizaciones (id),
  fecha date not null,
  ciudad text not null,
  lugar text not null default 'Por definir',
  contratante text not null,
  valor bigint not null check (valor > 0),
  estado estado_show not null default 'confirmado',
  -- Logística del evento
  transporte text not null default '',
  hora_salida time,
  horas_viaje numeric(4, 1) not null default 0,
  hotel text not null default '',
  vestuario text not null default '',
  observaciones text not null default ''
);
create index shows_fecha on shows (fecha);

-- ---------- Plata que entra ----------

create table cobros (
  id uuid primary key default gen_random_uuid(),
  show_id uuid not null references shows (id),
  fecha date not null default current_date,
  monto bigint not null check (monto > 0),
  nota text not null default ''
);

-- ---------- Plata que sale ----------

create table gastos (
  id uuid primary key default gen_random_uuid(),
  show_id uuid references shows (id), -- null = gasto general de la empresa
  fecha date not null default current_date,
  categoria categoria_gasto not null,
  monto bigint not null check (monto > 0),
  descripcion text not null
);

create table nominas (
  id uuid primary key default gen_random_uuid(),
  musico_id uuid not null references musicos (id),
  fecha date not null default current_date,
  bruto bigint not null,
  descuento_adelantos bigint not null default 0,
  neto bigint not null,
  pagada_por uuid references auth.users (id)
);

-- Lo que gana cada músico por cada show. Se guarda el valor (no se lee de
-- la tarifa) para que cambiar una tarifa no altere shows ya hechos.
create table participaciones (
  id uuid primary key default gen_random_uuid(),
  show_id uuid not null references shows (id) on delete cascade,
  musico_id uuid not null references musicos (id),
  valor bigint not null check (valor >= 0),
  nomina_id uuid references nominas (id), -- null = aún no pagado
  viatico bigint not null default 0 check (viatico >= 0),
  viatico_pagado boolean not null default false,
  unique (show_id, musico_id)
);

create table adelantos (
  id uuid primary key default gen_random_uuid(),
  musico_id uuid not null references musicos (id),
  fecha date not null default current_date,
  monto bigint not null check (monto > 0),
  nota text not null default '',
  nomina_id uuid references nominas (id) -- null = aún no descontado
);

-- ---------- Historial: quién cambió qué ----------

create table auditoria (
  id bigint generated always as identity primary key,
  tabla text not null,
  operacion text not null,
  registro_id uuid,
  usuario uuid default auth.uid(),
  antes jsonb,
  despues jsonb,
  cuando timestamptz not null default now()
);

create function registrar_auditoria() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into auditoria (tabla, operacion, registro_id, antes, despues)
  values (
    tg_table_name,
    tg_op,
    coalesce(new.id, old.id),
    case when tg_op <> 'INSERT' then to_jsonb(old) end,
    case when tg_op <> 'DELETE' then to_jsonb(new) end
  );
  return coalesce(new, old);
end $$;

create trigger auditar after insert or update or delete on cobros
  for each row execute function registrar_auditoria();
create trigger auditar after insert or update or delete on gastos
  for each row execute function registrar_auditoria();
create trigger auditar after insert or update or delete on adelantos
  for each row execute function registrar_auditoria();
create trigger auditar after insert or update or delete on nominas
  for each row execute function registrar_auditoria();
create trigger auditar after insert or update or delete on participaciones
  for each row execute function registrar_auditoria();
create trigger auditar after update or delete on shows
  for each row execute function registrar_auditoria();

-- ---------- Permisos (Row Level Security) ----------
-- dueno y admin: todo.
-- road_manager: ve agrupaciones y shows; registra gastos. No ve nómina.
-- musico: ve sus shows, sus participaciones, adelantos y pagos.

create function rol_actual() returns rol_usuario
language sql stable security definer set search_path = public as $$
  select rol from perfiles where id = auth.uid()
$$;

create function mi_musico() returns uuid
language sql stable security definer set search_path = public as $$
  select musico_id from perfiles where id = auth.uid()
$$;

create function es_gerencia() returns boolean
language sql stable as $$
  select rol_actual() in ('dueno', 'admin')
$$;

alter table agrupaciones enable row level security;
alter table musicos enable row level security;
alter table perfiles enable row level security;
alter table cotizaciones enable row level security;
alter table shows enable row level security;
alter table cobros enable row level security;
alter table gastos enable row level security;
alter table nominas enable row level security;
alter table participaciones enable row level security;
alter table adelantos enable row level security;
alter table auditoria enable row level security;

-- Gerencia: acceso total a todas las tablas de trabajo.
create policy gerencia on agrupaciones for all to authenticated using (es_gerencia()) with check (es_gerencia());
create policy gerencia on musicos for all to authenticated using (es_gerencia()) with check (es_gerencia());
create policy gerencia on cotizaciones for all to authenticated using (es_gerencia()) with check (es_gerencia());
create policy gerencia on shows for all to authenticated using (es_gerencia()) with check (es_gerencia());
create policy gerencia on cobros for all to authenticated using (es_gerencia()) with check (es_gerencia());
create policy gerencia on gastos for all to authenticated using (es_gerencia()) with check (es_gerencia());
create policy gerencia on nominas for all to authenticated using (es_gerencia()) with check (es_gerencia());
create policy gerencia on participaciones for all to authenticated using (es_gerencia()) with check (es_gerencia());
create policy gerencia on adelantos for all to authenticated using (es_gerencia()) with check (es_gerencia());

-- Solo el dueño administra usuarios; cada quien lee su propio perfil.
create policy propio on perfiles for select to authenticated using (id = auth.uid());
create policy dueno on perfiles for all to authenticated
  using (rol_actual() = 'dueno') with check (rol_actual() = 'dueno');

-- El historial solo se lee, y solo gerencia.
create policy lectura on auditoria for select to authenticated using (es_gerencia());

-- Road manager.
create policy road_lee on agrupaciones for select to authenticated using (rol_actual() = 'road_manager');
create policy road_lee on shows for select to authenticated using (rol_actual() = 'road_manager');
create policy road_lee on gastos for select to authenticated
  using (rol_actual() = 'road_manager' and show_id is not null);
create policy road_registra on gastos for insert to authenticated
  with check (rol_actual() = 'road_manager' and show_id is not null);

-- Músico: solo lo suyo.
create policy musico_lee on participaciones for select to authenticated using (musico_id = mi_musico());
create policy musico_lee on adelantos for select to authenticated using (musico_id = mi_musico());
create policy musico_lee on nominas for select to authenticated using (musico_id = mi_musico());
create policy musico_lee on shows for select to authenticated
  using (exists (
    select 1 from participaciones p
    where p.show_id = shows.id and p.musico_id = mi_musico()
  ));

-- ---------- Pagar nómina de un músico en una sola operación ----------
-- Todo o nada: crea la nómina, marca los shows como pagados y descuenta
-- los adelantos. Así nunca queda un pago a medias.

create function pagar_nomina(p_musico uuid) returns uuid
language plpgsql security definer set search_path = public as $$
declare
  v_bruto bigint;
  v_descuento bigint;
  v_nomina uuid;
begin
  if not es_gerencia() then
    raise exception 'Sin permiso para pagar nómina';
  end if;

  select coalesce(sum(p.valor), 0) into v_bruto
  from participaciones p join shows s on s.id = p.show_id
  where p.musico_id = p_musico and p.nomina_id is null and s.estado = 'realizado';

  select coalesce(sum(monto), 0) into v_descuento
  from adelantos where musico_id = p_musico and nomina_id is null;

  if v_bruto - v_descuento <= 0 then
    raise exception 'No hay saldo a favor del músico';
  end if;

  insert into nominas (musico_id, bruto, descuento_adelantos, neto, pagada_por)
  values (p_musico, v_bruto, v_descuento, v_bruto - v_descuento, auth.uid())
  returning id into v_nomina;

  update participaciones p set nomina_id = v_nomina
  from shows s
  where s.id = p.show_id and p.musico_id = p_musico
    and p.nomina_id is null and s.estado = 'realizado';

  update adelantos set nomina_id = v_nomina
  where musico_id = p_musico and nomina_id is null;

  return v_nomina;
end $$;

revoke execute on function pagar_nomina(uuid) from public, anon;
grant execute on function pagar_nomina(uuid) to authenticated;
revoke execute on function registrar_auditoria() from public, anon, authenticated;
