UPDATE public.members SET
  name = ${input.name},
  email = ${input.email},
  phone = ${input.phone},
  plan = COALESCE(${input.plan}, plan),
  notes = NULLIF(${input.notes}, '')
WHERE id = ${input.id}::uuid AND deleted_at IS NULL
RETURNING id, name, email, phone, plan, status, join_date, notes
