ALTER TABLE public.trainers ADD COLUMN IF NOT EXISTS location text;
ALTER TABLE public.trainers ADD COLUMN IF NOT EXISTS secondary_category text;
