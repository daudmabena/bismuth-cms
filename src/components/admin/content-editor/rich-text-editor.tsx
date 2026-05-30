"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useEffect } from "react";

type RichTextEditorProps = {
  content: string;
  onChange: (html: string) => void;
  placeholder?: string;
  className?: string;
};

export function RichTextEditor({
  content,
  onChange,
  placeholder = "Start writing…",
  className = "",
}: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [StarterKit],
    content,
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class:
          "prose prose-slate max-w-none min-h-full px-6 py-4 focus:outline-none text-base leading-relaxed",
      },
    },
    onUpdate: ({ editor: ed }) => {
      onChange(ed.getHTML());
    },
  });

  useEffect(() => {
    if (!editor) return;
    if (editor.getHTML() !== content) {
      editor.commands.setContent(content || "<p></p>", { emitUpdate: false });
    }
  }, [content, editor]);

  if (!editor) {
    return (
      <div
        className={`animate-pulse border-t border-slate-100 bg-slate-50 px-6 py-4 ${className}`}
      />
    );
  }

  const isEmpty = !content.replace(/<[^>]+>/g, "").trim();

  return (
    <div
      className={`flex min-h-0 flex-col overflow-hidden border-t border-slate-100 ${className}`}
    >
      <div className="flex shrink-0 flex-wrap gap-1 border-b border-slate-100 bg-slate-50/80 px-4 py-2">
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBold().run()}
          active={editor.isActive("bold")}
          label="B"
          className="font-bold"
        />
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleItalic().run()}
          active={editor.isActive("italic")}
          label="I"
          className="italic"
        />
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          active={editor.isActive("heading", { level: 2 })}
          label="H2"
        />
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          active={editor.isActive("bulletList")}
          label="List"
        />
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          active={editor.isActive("blockquote")}
          label="Quote"
        />
      </div>
      <div className="relative min-h-0 flex-1 overflow-y-auto">
        <EditorContent editor={editor} />
        {isEmpty && (
          <p className="pointer-events-none absolute left-6 top-4 text-slate-400">
            {placeholder}
          </p>
        )}
      </div>
    </div>
  );
}

function ToolbarButton({
  onClick,
  active,
  label,
  className = "",
}: {
  onClick: () => void;
  active: boolean;
  label: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded px-2 py-1 text-xs transition ${
        active
          ? "bg-slate-200 text-slate-900"
          : "text-slate-600 hover:bg-slate-100"
      } ${className}`}
    >
      {label}
    </button>
  );
}
