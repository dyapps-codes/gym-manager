-- Auto-generated — do NOT edit by hand.
-- Regenerated on every dypai_pull and after schema-affecting execute_sql (CREATE/ALTER/DROP/RENAME TABLE).

CREATE TABLE public.check_ins (
  id uuid NOT NULL PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id uuid NOT NULL,
  checked_in_at timestamp with time zone DEFAULT now()
);
-- FK: member_id -> public.members(id)

CREATE TABLE public.class_enrollments (
  id uuid NOT NULL PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id uuid NOT NULL,
  class_id uuid NOT NULL,
  enrolled_at timestamp with time zone DEFAULT now()
);
-- FK: member_id -> public.members(id)
-- FK: class_id -> public.classes(id)

CREATE TABLE public.classes (
  id uuid NOT NULL PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  instructor text NOT NULL,
  day text NOT NULL,
  time text NOT NULL,
  capacity integer NOT NULL DEFAULT 20,
  enrolled integer NOT NULL DEFAULT 0,
  created_at timestamp with time zone DEFAULT now()
);

CREATE TABLE public.gym_settings (
  id uuid NOT NULL PRIMARY KEY DEFAULT gen_random_uuid(),
  business_name text NOT NULL DEFAULT 'GymPro'::text,
  logo_url text DEFAULT ''::text,
  contact_email text DEFAULT ''::text,
  timezone text DEFAULT 'UTC'::text,
  updated_at timestamp with time zone DEFAULT now()
);

CREATE TABLE public.members (
  id uuid NOT NULL PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  plan text NOT NULL DEFAULT 'Basic'::text,
  status text NOT NULL DEFAULT 'active'::text,
  join_date timestamp with time zone DEFAULT now(),
  notes text,
  created_at timestamp with time zone DEFAULT now(),
  deleted_at timestamp with time zone,
  membership_end_date timestamp with time zone
);

CREATE TABLE public.payments (
  id uuid NOT NULL PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id uuid NOT NULL,
  amount numeric NOT NULL,
  plan text NOT NULL,
  months integer NOT NULL DEFAULT 1,
  payment_date timestamp with time zone DEFAULT now(),
  notes text
);
-- FK: member_id -> public.members(id)
