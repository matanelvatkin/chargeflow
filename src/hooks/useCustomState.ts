import { useState, useCallback } from "react";

export const useCustomState = <T>(
  initialState: T,
  onChange?: (newState: T, prevState: T) => void
) => {
  const [state, setState] = useState<T>(initialState);

  const setCustomState = useCallback(
    (newState: T) => {
      onChange?.(newState, state);
      setState(newState);
    },
    [state, onChange]
  );

  return [state, setCustomState] as const;
};