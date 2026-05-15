WITH updated AS (
  UPDATE public.members SET
    plan = ${input.plan},
    membership_end_date =
      CASE
        WHEN membership_end_date IS NOT NULL AND membership_end_date::date > CURRENT_DATE
        THEN membership_end_date + (COALESCE(${input.months}, 1) || ' months')::interval
        ELSE date_trunc('day', now()) + (COALESCE(${input.months}, 1) || ' months')::interval
      END,
    status = 'active'
  WHERE id = ${input.member_id}::uuid AND deleted_at IS NULL
  RETURNING id
)
INSERT INTO public.payments (member_id, amount, plan, months, notes)
SELECT ${input.member_id}::uuid, ${input.amount}, ${input.plan}, COALESCE(${input.months}, 1), ${input.notes}
WHERE EXISTS (SELECT 1 FROM updated)
RETURNING *
