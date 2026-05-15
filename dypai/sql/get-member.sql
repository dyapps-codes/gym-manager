SELECT
  m.id,
  m.name,
  m.email,
  m.phone,
  m.plan,
  m.status,
  m.join_date,
  m.notes,
  m.membership_end_date,
  COALESCE((SELECT COUNT(*)::int FROM public.check_ins ci WHERE ci.member_id = m.id), 0) AS total_checkins,
  COALESCE((SELECT COUNT(*)::int FROM public.class_enrollments ce WHERE ce.member_id = m.id), 0) AS enrolled_classes,
  COALESCE((SELECT SUM(p.amount) FROM public.payments p WHERE p.member_id = m.id), 0)::numeric AS total_paid,
  GREATEST(0, FLOOR(EXTRACT(EPOCH FROM (now() - COALESCE(m.join_date, m.created_at))) / 86400)::int) AS days_member
FROM public.members m
WHERE m.id = ${input.id}::uuid AND m.deleted_at IS NULL
