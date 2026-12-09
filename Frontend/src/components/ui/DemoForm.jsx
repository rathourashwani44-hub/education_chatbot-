import { createContext, useContext, useEffect, useRef, useState } from 'react';

const FormContext = createContext({ sent: false });

/**
 * Demo form: blocks the real submit, shows a friendly note for 4s and resets.
 * Replace `handleSubmit` with a call to your own API / form service.
 */
export default function DemoForm({ children, ...rest }) {
  const [sent, setSent] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // const data = Object.fromEntries(new FormData(e.currentTarget));  // <- your payload
    e.currentTarget.reset();
    setSent(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setSent(false), 4000);
  };

  return (
    <FormContext.Provider value={{ sent }}>
      <form {...rest} onSubmit={handleSubmit}>
        {children}
      </form>
    </FormContext.Provider>
  );
}

/** Confirmation message that only shows after a successful submit. */
export function FormNote({ as: Tag = 'p', children, ...rest }) {
  const { sent } = useContext(FormContext);
  return (
    <Tag hidden={!sent} {...rest}>
      {children}
    </Tag>
  );
}
