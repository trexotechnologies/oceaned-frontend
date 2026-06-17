"use client";

import { useCallback, useRef } from "react";
import { useEditor, EditorContent, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import TextAlign from "@tiptap/extension-text-align";
import {
  Bold,
  Italic,
  Strikethrough,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Code,
  Undo,
  Redo,
  Link as LinkIcon,
  Image as ImageIcon,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Minus,
} from "lucide-react";
import { toast } from "sonner";
import { useUploadImageMutation } from "@/store/api/uploadsApi";
import { cn } from "@/lib/utils";

export default function RichTextEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (html: string) => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadImage] = useUploadImageMutation();

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      Image.configure({ HTMLAttributes: { class: "rounded-lg" } }),
      Link.configure({ openOnClick: false, HTMLAttributes: { rel: "noopener" } }),
      Placeholder.configure({ placeholder: "Write your story…" }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
    ],
    content: value || "",
    editorProps: {
      attributes: {
        class:
          "blog-content min-h-[420px] max-w-none px-4 py-3 focus:outline-none",
      },
    },
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
  });

  const onPickImage = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file || !editor) return;
      const t = toast.loading("Uploading image…");
      try {
        const { url } = await uploadImage({ file, folder: "blog-content" }).unwrap();
        editor.chain().focus().setImage({ src: url }).run();
        toast.success("Image inserted", { id: t });
      } catch {
        toast.error("Image upload failed", { id: t });
      }
    },
    [editor, uploadImage],
  );

  if (!editor) {
    return <div className="min-h-[480px] rounded-lg border bg-muted/30" />;
  }

  const addLink = () => {
    const prev = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("Enter URL", prev || "https://");
    if (url === null) return;
    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  };

  return (
    <div className="overflow-hidden rounded-lg border">
      <div className="flex flex-wrap items-center gap-0.5 border-b bg-muted/40 p-1.5">
        <Btn editor={editor} active="bold" onClick={() => editor.chain().focus().toggleBold().run()}>
          <Bold className="h-4 w-4" />
        </Btn>
        <Btn editor={editor} active="italic" onClick={() => editor.chain().focus().toggleItalic().run()}>
          <Italic className="h-4 w-4" />
        </Btn>
        <Btn editor={editor} active="strike" onClick={() => editor.chain().focus().toggleStrike().run()}>
          <Strikethrough className="h-4 w-4" />
        </Btn>
        <Divider />
        <Btn
          editor={editor}
          active={{ name: "heading", attrs: { level: 2 } }}
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        >
          <Heading2 className="h-4 w-4" />
        </Btn>
        <Btn
          editor={editor}
          active={{ name: "heading", attrs: { level: 3 } }}
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        >
          <Heading3 className="h-4 w-4" />
        </Btn>
        <Divider />
        <Btn editor={editor} active="bulletList" onClick={() => editor.chain().focus().toggleBulletList().run()}>
          <List className="h-4 w-4" />
        </Btn>
        <Btn editor={editor} active="orderedList" onClick={() => editor.chain().focus().toggleOrderedList().run()}>
          <ListOrdered className="h-4 w-4" />
        </Btn>
        <Btn editor={editor} active="blockquote" onClick={() => editor.chain().focus().toggleBlockquote().run()}>
          <Quote className="h-4 w-4" />
        </Btn>
        <Btn editor={editor} active="codeBlock" onClick={() => editor.chain().focus().toggleCodeBlock().run()}>
          <Code className="h-4 w-4" />
        </Btn>
        <Btn editor={editor} onClick={() => editor.chain().focus().setHorizontalRule().run()}>
          <Minus className="h-4 w-4" />
        </Btn>
        <Divider />
        <Btn
          editor={editor}
          active={{ name: "textAlign", value: "left" }}
          onClick={() => editor.chain().focus().setTextAlign("left").run()}
        >
          <AlignLeft className="h-4 w-4" />
        </Btn>
        <Btn
          editor={editor}
          active={{ name: "textAlign", value: "center" }}
          onClick={() => editor.chain().focus().setTextAlign("center").run()}
        >
          <AlignCenter className="h-4 w-4" />
        </Btn>
        <Btn
          editor={editor}
          active={{ name: "textAlign", value: "right" }}
          onClick={() => editor.chain().focus().setTextAlign("right").run()}
        >
          <AlignRight className="h-4 w-4" />
        </Btn>
        <Divider />
        <Btn editor={editor} active="link" onClick={addLink}>
          <LinkIcon className="h-4 w-4" />
        </Btn>
        <Btn editor={editor} onClick={() => fileInputRef.current?.click()}>
          <ImageIcon className="h-4 w-4" />
        </Btn>
        <Divider />
        <Btn editor={editor} onClick={() => editor.chain().focus().undo().run()}>
          <Undo className="h-4 w-4" />
        </Btn>
        <Btn editor={editor} onClick={() => editor.chain().focus().redo().run()}>
          <Redo className="h-4 w-4" />
        </Btn>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={onPickImage}
        />
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}

type ActiveCheck =
  | string
  | { name: string; attrs?: Record<string, unknown>; value?: string };

function Btn({
  editor,
  active,
  onClick,
  children,
}: {
  editor: Editor;
  active?: ActiveCheck;
  onClick: () => void;
  children: React.ReactNode;
}) {
  let isActive = false;
  if (typeof active === "string") isActive = editor.isActive(active);
  else if (active?.value) isActive = editor.isActive({ textAlign: active.value });
  else if (active) isActive = editor.isActive(active.name, active.attrs);

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex h-8 w-8 items-center justify-center rounded transition-colors hover:bg-background",
        isActive && "bg-primary text-primary-foreground hover:bg-primary",
      )}
    >
      {children}
    </button>
  );
}

function Divider() {
  return <span className="mx-1 h-5 w-px bg-border" />;
}
