import { useState } from 'react';
import TabButton from '../TabButton/TabButton';
import type { TabContextProps } from './TabContext.interface';

function TabContext({ tabButtons, components }: TabContextProps) {
  const [selectedTabButtonIndex, setSelectedTabButtonIndex] =
    useState<number>(0);

  function handleTabButtonSelect(index: number): void {
    setSelectedTabButtonIndex(index);
  }

  return (
    <div className="flex flex-col justify-center items-center gap-20">
      <div className="flex justify-center gap-10">
        {tabButtons.map((tabButton, index) => (
          <TabButton
            key={tabButton.id}
            buttonText={tabButton.buttonText}
            selected={index === selectedTabButtonIndex}
            onClick={() => handleTabButtonSelect(index)}
          />
        ))}
      </div>
      {components[selectedTabButtonIndex]}
    </div>
  );
}

export default TabContext;
