import React from 'react';
import type { Prompt } from '../../types';
import { cn } from '../../lib/utils';
import { ChevronRight } from 'lucide-react';

interface PromptItemProps {
  prompt: Prompt;
  isSelected: boolean;
  onClick: () => void;
  onMouseEnter: () => void;
}

export function PromptItem({ prompt, isSelected, onClick, onMouseEnter }: PromptItemProps) {
  return (
    <div
      className={cn(
        "group relative p-3 rounded-xl cursor-pointer transition-all duration-200 border border-transparent",
        "flex flex-col gap-2",
        isSelected 
          ? "bg-primary/10 border-primary/20 shadow-sm" 
          : "hover:bg-muted/50 hover:border-border/50"
      )}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
    >
      {/* Selection Indicator */}
      {isSelected && (
        <div className="absolute left-0 top-3 bottom-3 w-1 bg-primary rounded-r-full" />
      )}

      {/* Header */}
      <div className="flex items-center justify-between w-full min-w-0">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <span className="text-lg flex-shrink-0 select-none">
            {prompt.category?.icon || '📝'}
          </span>
          <span className={cn(
            "text-sm font-semibold truncate",
            isSelected ? "text-primary" : "text-foreground"
          )}>
            {prompt.title}
          </span>
        </div>
        
        {/* Category Tag */}
        {prompt.category && (
          <span className={cn(
            "text-[10px] px-1.5 py-0.5 rounded-md font-medium uppercase tracking-wider flex-shrink-0 ml-2",
            "bg-muted text-muted-foreground group-hover:bg-background group-hover:text-foreground transition-colors"
          )}>
            {prompt.category.name}
          </span>
        )}
      </div>

      {/* Content Preview */}
      <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed font-medium opacity-80 group-hover:opacity-100 transition-opacity">
        {prompt.content}
      </p>

      {/* Hover Action */}
      <div className={cn(
        "absolute right-3 bottom-3 opacity-0 transition-all duration-200 transform translate-x-2",
        "text-primary",
        isSelected && "opacity-100 translate-x-0"
      )}>
        <ChevronRight className="w-4 h-4" />
      </div>
    </div>
  );
}
