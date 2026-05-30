"use client";

import {
  countWords,
  estimateReadMinutes,
} from "@/lib/admin/content-editor-defaults";
import { RichTextEditor } from "./rich-text-editor";

type ContentEditorMainProps = {
  title: string;
  body: string;
  lastEdited?: string;
  onTitleChange: (value: string) => void;
  onBodyChange: (value: string) => void;
};

export function ContentEditorMain({
  title,
  body,
  lastEdited = "just now",
  onTitleChange,
  onBodyChange,
}: ContentEditorMainProps) {
  const wordCount = countWords(body);
  const readMinutes = estimateReadMinutes(wordCount);

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col overflow-hidden bg-white">
      <div className="shrink-0 border-b border-slate-100 px-6 pt-6 pb-2">
        <input
          type="text"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          placeholder="Add title"
          className="w-full border-0 bg-transparent font-serif text-3xl font-normal text-slate-900 placeholder:text-slate-300 focus:outline-none focus:ring-0"
        />
        <p className="mt-2 text-xs text-slate-400">
          {wordCount} {wordCount === 1 ? "word" : "words"}, {readMinutes}{" "}
          {readMinutes === 1 ? "minute" : "minutes"} read time. Last edited{" "}
          {lastEdited}.
        </p>
      </div>
      <RichTextEditor
        content={body}
        onChange={onBodyChange}
        className="min-h-0 flex-1"
      />
    </div>
  );
}
