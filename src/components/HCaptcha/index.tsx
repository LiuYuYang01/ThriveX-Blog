import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile';
import { forwardRef, Ref } from 'react';
import { useAppConfig } from '@/components/AppConfigProvider';
import { useConfigStore } from '@/stores';

export default forwardRef(({ setToken }: { setToken: (token: string) => void }, ref: Ref<TurnstileInstance>) => {
  const { publicConfig } = useAppConfig();
  const isDark = useConfigStore((state) => state.isDark);
  const sitekey = publicConfig?.turnstile_key?.key;

  if (!sitekey) {
    return null;
  }

  return (
    <div>
      <Turnstile theme={isDark ? 'dark' : 'light'} siteKey={sitekey} onSuccess={setToken} ref={ref} />
    </div>
  );
});
