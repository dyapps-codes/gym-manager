INSERT INTO public.members (name, email, phone, plan, status, join_date, notes)
VALUES (
  ${input.name},
  ${input.email},
  ${input.phone},
  COALESCE(${input.plan}, 'Basic'),
  'active',
  CASE
    WHEN ${input.start_date} IS NOT NULL AND ${input.start_date}::text != '' THEN ${input.start_date}::timestamptz
    ELSE now()
  END,
  NULLIF(${input.notes}, '')
)
RETURNING id, name, email, phone, plan, status, join_date
