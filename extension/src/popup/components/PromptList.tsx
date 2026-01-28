import { PromptItem } from './PromptItem';
import type { Prompt } from '../../types';

interface PromptListProps {
  prompts: Prompt[];
  selectedIndex: number;
  onSelect: (prompt: Prompt) => void;
  onHover: (index: number) => void;
}

export function PromptList({ prompts, selectedIndex, onSelect, onHover }: PromptListProps) {
  return (
    <div className="flex flex-col gap-1 w-full relative">
      {prompts.map((prompt, index) => (
        <PromptItem
          key={prompt.id}
          prompt={prompt}
          isSelected={index === selectedIndex}
          onClick={() => onSelect(prompt)}
          onMouseEnter={() => onHover(index)}
        />
      ))}
    </div>
  );
}
