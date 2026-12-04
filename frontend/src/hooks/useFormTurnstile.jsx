import { useCallback, useState } from 'react';
import FormTurnstile, { turnstileRequired } from '../components/FormTurnstile';

export function useFormTurnstile(action = 'contact') {
  const [token, setToken] = useState('');
  const [generation, setGeneration] = useState(0);
  const required = turnstileRequired();

  const assertReady = useCallback(() => {
    if (required && !token) {
      throw new Error('Please complete the security check');
    }
  }, [required, token]);

  const reset = useCallback(() => { setToken(''); setGeneration(n => n + 1); }, []);

  const widget = <FormTurnstile key={generation} onToken={setToken} action={action} />;

  return { token, required, assertReady, reset, widget };
}
