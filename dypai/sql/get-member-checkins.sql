SELECT id, checked_in_at
FROM public.check_ins
WHERE member_id = ${input.member_id}::uuid
ORDER BY checked_in_at DESC
LIMIT 200
