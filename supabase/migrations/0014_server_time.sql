-- Lets the site read the server clock so scheduled buttons don't depend on the visitor's device time.
create or replace function public.server_time()
returns timestamptz
language sql
stable
as $$ select now() $$;

grant execute on function public.server_time() to anon, authenticated;