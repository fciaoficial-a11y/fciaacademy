-- Concede o papel de admin para a conta blindadoemotivado@gmail.com.
-- Idempotente: nao duplica o papel e nao falha se a conta ainda nao existir no auth.
DO $$
DECLARE
  v_user_id uuid;
BEGIN
  SELECT id INTO v_user_id
  FROM auth.users
  WHERE lower(email) = lower('blindadoemotivado@gmail.com')
  LIMIT 1;

  IF v_user_id IS NULL THEN
    RAISE NOTICE 'Conta blindadoemotivado@gmail.com nao encontrada em auth.users; nada foi alterado.';
    RETURN;
  END IF;

  IF EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = v_user_id AND role = 'admin'::public.app_role
  ) THEN
    RAISE NOTICE 'A conta ja possui o papel admin; nada foi alterado.';
    RETURN;
  END IF;

  INSERT INTO public.user_roles (user_id, role)
  VALUES (v_user_id, 'admin'::public.app_role);

  RAISE NOTICE 'Papel admin concedido para blindadoemotivado@gmail.com (%).', v_user_id;
END $$;
