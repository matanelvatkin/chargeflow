import { useCustomState } from "./useCustomState";
import { useCustomEffect } from "./useCustomEffect";

export const useHoverWithDelay = (delay: number) => {
  const [isHovered, setIsHovered] = useCustomState(false);
  const [isTriggered, setIsTriggered] = useCustomState(false);

  useCustomEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    if (isHovered) {
      timer = setTimeout(() => {
        setIsTriggered(true);
      }, delay);
    } else {
      setIsTriggered(false);
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
    }

    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [isHovered, delay]);

  return {
    isTriggered,
    onMouseEnter: () => setIsHovered(true),
    onMouseLeave: () => setIsHovered(false),
  };
};