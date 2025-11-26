// src/components/Filter/Filter.tsx
import { FC } from "react";
import { useFilterStore } from "../../store/filterStore";
import {
  FilterContainer,
  Label,
  ToggleButton,
  ToggleKnob,
  Text,
} from "./styles";

const Filter: FC = () => {
  const { hideCompleted, setHideCompleted } = useFilterStore();

  const handleToggle = () => {
    setHideCompleted(!hideCompleted);
  };

  return (
    <FilterContainer>
      <Label onClick={handleToggle}>
        <ToggleButton
          type="button"
          role="switch"
          aria-checked={hideCompleted}
          $checked={hideCompleted}
        >
          <ToggleKnob $checked={hideCompleted} />
        </ToggleButton>
        <Text>Hide completed</Text>
      </Label>
    </FilterContainer>
  );
};

export default Filter;
