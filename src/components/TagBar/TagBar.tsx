"use client";

import { useState } from "react";
import { cn } from "@/utils/cn";
import { FilterDropdown, SortOption } from "@/components/FilterDropdown/filter";

interface ITagBarProps {
  tags: string[];
  sortBy: SortOption;
  onTagSelect?: (tag: string | null) => void;
  onSortChange?: (sortBy: SortOption) => void;
}

export function TagBar({
  tags,
  sortBy,
  onTagSelect,
  onSortChange,
}: ITagBarProps) {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const handleTagClick = (tag: string) => {
    const newTag = selectedTag === tag ? null : tag;
    setSelectedTag(newTag);
    onTagSelect?.(newTag);
  };

  return (
    <div className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-8">
        <div className="flex items-center gap-8 py-4">
          <div className="flex-shrink-0">
            <FilterDropdown value={sortBy} onChange={onSortChange!} />
          </div>

          <div className="h-6 w-px flex-shrink-0 bg-gray-300" />

          <div className="flex items-center gap-8 overflow-x-auto">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => handleTagClick(tag)}
                className={cn(
                  "whitespace-nowrap text-sm font-medium transition-colors hover:text-gray-900",
                  selectedTag === tag ? "text-gray-900" : "text-gray-600"
                )}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
