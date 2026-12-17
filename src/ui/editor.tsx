"use client";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Icon } from "./actions";
export function RichEditor({
  initialContent = "",
  advanced = true,
  onChange,
}: {
  initialContent?: string;
  advanced?: boolean;
  onChange?: (html: string) => void;
}) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: initialContent,
    immediatelyRender: false,
    shouldRerenderOnTransaction: true,
    editorProps: {
      attributes: {
        "aria-label": "Rich text",
        role: "textbox",
        "aria-multiline": "true",
      },
    },
    onUpdate: ({ editor }) => onChange?.(editor.getHTML()),
  });
  if (!editor) return <div className="editor editor-pending" aria-busy />;
  const chain = () => editor.chain().focus();
  const tools: [string, string, () => boolean, string?][] = [
    ["Bold", "bold", () => chain().toggleBold().run(), "bold"],
    ["Italic", "italic", () => chain().toggleItalic().run(), "italic"],
    [
      "Underline",
      "underline",
      () => chain().toggleUnderline().run(),
      "underline",
    ],
    ["Strike", "strikethrough", () => chain().toggleStrike().run(), "strike"],
    [
      "Bullets",
      "list-ul",
      () => chain().toggleBulletList().run(),
      "bulletList",
    ],
    [
      "Numbers",
      "list-ol",
      () => chain().toggleOrderedList().run(),
      "orderedList",
    ],
  ];
  if (advanced)
    tools.push(
      [
        "Heading",
        "heading",
        () => chain().toggleHeading({ level: 2 }).run(),
        "heading",
      ],
      [
        "Quote",
        "bxs-quote-alt-left",
        () => chain().toggleBlockquote().run(),
        "blockquote",
      ],
      ["Code", "code-alt", () => chain().toggleCodeBlock().run(), "codeBlock"],
      [
        "Clear format",
        "eraser",
        () => chain().clearNodes().unsetAllMarks().run(),
      ],
      ["Undo", "undo", () => chain().undo().run()],
      ["Redo", "redo", () => chain().redo().run()],
    );
  return (
    <div className="editor">
      <div className="row wrap" role="toolbar" aria-label="Formatting">
        {tools.map(([label, icon, run, mark]) => (
          <button
            key={label}
            className="icon-btn"
            aria-label={label}
            title={label}
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={run}
            aria-pressed={mark ? editor.isActive(mark) : undefined}
          >
            <Icon name={icon} size={20} />
          </button>
        ))}
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
