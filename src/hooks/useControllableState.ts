import { useCallback, useRef, useState } from 'react';

/**
 * Lets every stateful component work both controlled (`value` + `onChange`)
 * and uncontrolled (`defaultValue`). One implementation means Tabs, Switch,
 * Checkbox, Pagination, Accordion-like components all behave the same way.
 */
export function useControllableState<T>(
  controlled: T | undefined,
  defaultValue: T,
  onChange?: (value: T) => void,
): [T, (next: T) => void] {
  const [internal, setInternal] = useState<T>(defaultValue);
  const isControlled = controlled !== undefined;
  const value = isControlled ? controlled : internal;
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const setValue = useCallback(
    (next: T) => {
      if (!isControlled) setInternal(next);
      onChangeRef.current?.(next);
    },
    [isControlled],
  );
  return [value, setValue];
}
