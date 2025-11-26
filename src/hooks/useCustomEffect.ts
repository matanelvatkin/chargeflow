import { useEffect } from "react";

export const useCustomEffect = (effectFn: () => void, dependencies: any[]) => {
  useEffect(() => {
    effectFn();
  }, dependencies);
};