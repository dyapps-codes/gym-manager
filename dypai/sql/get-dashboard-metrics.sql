SELECT
  (SELECT COUNT(*)::int FROM public.members WHERE deleted_at IS NULL) AS total_members,
  (SELECT COUNT(*)::int FROM public.members WHERE deleted_at IS NULL AND status = 'active') AS active_members,
  (SELECT COUNT(*)::int FROM public.classes) AS total_classes,
  (
    SELECT COUNT(*)::int
    FROM public.classes c
    WHERE lower(trim(c.day)) = lower(trim(to_char(CURRENT_TIMESTAMP, 'FMDay')))
  ) AS classes_today
