SELECT
  initcap(to_char(gs, 'Mon')) AS month,
  COALESCE(t.cnt, 0)::int AS members
FROM generate_series(
  date_trunc('month', CURRENT_DATE)::timestamptz - interval '5 months',
  date_trunc('month', CURRENT_DATE)::timestamptz,
  interval '1 month'
) gs
LEFT JOIN (
  SELECT date_trunc('month', join_date) AS jm, COUNT(*)::int AS cnt
  FROM public.members
  WHERE deleted_at IS NULL
  GROUP BY 1
) t ON t.jm = date_trunc('month', gs)
ORDER BY gs
