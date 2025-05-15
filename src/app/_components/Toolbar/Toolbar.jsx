"use client";
import React from "react";
import {
  Bold,
  Strikethrough,
  Italic,
  List,
  ListOrdered,
  Heading1,
  Heading2,
  Heading3,
  Heading4,
  Heading5,
  Heading6,
  Underline,
  Undo,
  Redo,
  Link,
  Palette,
  Eraser,
} from "lucide-react";

import styles from "./toolbar.module.css";

const Toolbar = ({ editor }) => {
  if (!editor) return null;

  const getButtonClass = (isActive) =>
    isActive ? styles.activeButton : styles.inactiveButton;

  return (
    <div className={styles.toolbarContainer}>
      <div className={styles.toolbarButtons}>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={getButtonClass(editor.isActive("bold"))}
        >
          <Bold className={styles.icon} />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={getButtonClass(editor.isActive("italic"))}
        >
          <Italic className={styles.icon} />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={getButtonClass(editor.isActive("underline"))}
        >
          <Underline className={styles.icon} />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={getButtonClass(editor.isActive("strike"))}
        >
          <Strikethrough className={styles.icon} />
        </button>

        {[1, 2, 3, 4, 5, 6].map((level) => {
          const Icon = {
            1: Heading1,
            2: Heading2,
            3: Heading3,
            4: Heading4,
            5: Heading5,
            6: Heading6,
          }[level];

          return (
            <button
              key={level}
              type="button"
              onClick={() =>
                editor.chain().focus().toggleHeading({ level }).run()
              }
              className={getButtonClass(editor.isActive("heading", { level }))}
            >
              <Icon className={styles.icon} />
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => {
            const color = prompt("Enter a color (name, hex, or rgb):");
            if (color) editor.chain().focus().setColor(color).run();
          }}
          className={styles.colorButton}
        >
          <Palette className={styles.icon} />
        </button>

        <button
          type="button"
          onClick={() => {
            if (editor.isActive("link")) {
              editor.chain().focus().unsetLink().run();
            } else {
              const url = prompt("Enter a URL:");
              if (url) editor.chain().focus().setLink({ href: url }).run();
            }
          }}
          className={getButtonClass(editor.isActive("link"))}
        >
          <Link className={styles.icon} />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={getButtonClass(editor.isActive("bulletList"))}
        >
          <List className={styles.icon} />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={getButtonClass(editor.isActive("orderedList"))}
        >
          <ListOrdered className={styles.icon} />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().undo().run()}
          className={styles.utilityButton}
        >
          <Undo className={styles.icon} />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().redo().run()}
          className={styles.utilityButton}
        >
          <Redo className={styles.icon} />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().unsetColor().run()}
          className={styles.utilityButton}
        >
          <Eraser className={styles.icon} />
        </button>
      </div>
    </div>
  );
};

export default Toolbar;
