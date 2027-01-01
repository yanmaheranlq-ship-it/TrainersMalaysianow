/*
# Add location and secondary_category columns to trainers

1. Modified Tables
  - `trainers`: two new nullable text columns:
    - `location`: the trainer's location (e.g. city/state), shown under their name on the profile.
    - `secondary_category`: an optional second category so a trainer can appear under two category filters.
2. Security
  - No RLS or grant changes: both columns are nullable text covered by the table's existing grants and policies.
*/

ALTER TABLE public.trainers ADD COLUMN IF NOT EXISTS location text;
ALTER TABLE public.trainers ADD COLUMN IF NOT EXISTS secondary_category text;
