SELECT
  (SELECT COUNT(*)::int FROM public.check_ins WHERE checked_in_at::date = CURRENT_DATE) AS total_today,
  (
    SELECT COUNT(DISTINCT member_id)::int
    FROM public.check_ins
    WHERE checked_in_at::date = CURRENT_DATE
  ) AS unique_today,
  (
    SELECT COUNT(*)::int
    FROM public.check_ins
    WHERE checked_in_at >= date_trunc('week', CURRENT_TIMESTAMP)
  ) AS total_week,
  (
    SELECT COUNT(*)::int
    FROM public.check_ins
    WHERE checked_in_at >= date_trunc('month', CURRENT_TIMESTAMP)
  ) AS total_month
