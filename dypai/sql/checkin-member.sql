INSERT INTO public.check_ins (member_id)
VALUES (${input.member_id}::uuid)
RETURNING id, member_id, checked_in_at
