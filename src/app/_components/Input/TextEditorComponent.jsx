"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Placeholder from "@tiptap/extension-placeholder";
import Link from "@tiptap/extension-link";
import Color from "@tiptap/extension-color";
import TextStyle from "@tiptap/extension-text-style";
import Toolbar from "../Toolbar/Toolbar";
import styles from "./toolbar.module.css";
import { useEffect } from "react";
const TextEditorComponent = ({
  onChange,
  content,
  placeholder = "Start typing...",
}) => {
  const handleChange = (newContent) => {
    onChange(newContent);
  };

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Placeholder.configure({
        placeholder: placeholder,
      }),
      Link.configure({
        openOnClick: true,
      }),
      TextStyle,
      Color.configure({ types: ["textStyle"] }),
    ],
    content: content,
    editorProps: {
      attributes: {
        class: `outline-none font-medium text-[16px] min-h-[200px] ${styles.editorContent}`,
      },
    },
    onUpdate: ({ editor }) => {
      handleChange(editor.getHTML());
    },
    immediatelyRender: false,
  });

  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content || "");
    }
  }, [content, editor]);

  if (!editor) return null;

  return (
    <div className="w-full mb-4 border rounded-lg shadow-sm p-3">
      <Toolbar editor={editor} />
      <EditorContent
        editor={editor}
        className="prose prose-sm sm:prose lg:prose-lg max-w-none"
        style={{ whiteSpace: "pre-line" }}
      />
    </div>
  );
};

export default TextEditorComponent;
