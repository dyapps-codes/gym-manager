SELECT
  COALESCE(SUM(p.amount), 0)::numeric AS total_revenue,
  COALESCE(
    SUM(p.amount) FILTER (
      WHERE p.payment_date >= date_trunc('month', CURRENT_TIMESTAMP)
    ),
    0
  )::numeric AS revenue_this_month,
  COALESCE(
    SUM(p.amount) FILTER (
      WHERE p.payment_date >= date_trunc('month', CURRENT_TIMESTAMP - interval '1 month')
        AND p.payment_date < date_trunc('month', CURRENT_TIMESTAMP)
    ),
    0
  )::numeric AS revenue_last_month,
  COUNT(*)::int AS total_count
FROM public.payments p
JOIN public.members m ON m.id = p.member_id
WHERE m.deleted_at IS NULL
  AND (
    ${input.search} IS NULL
    OR ${input.search}::text = ''
    OR m.name ILIKE '%' || ${input.search}::text || '%'
    OR m.email ILIKE '%' || ${input.search}::text || '%'
  )
  AND (
    ${input.plan} IS NULL
    OR ${input.plan}::text = ''
    OR p.plan = ${input.plan}::text
  )
