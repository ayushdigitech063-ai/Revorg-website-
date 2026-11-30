"use client";

import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";

const ReactQuill = dynamic(() => import("react-quill-new"), {
  ssr: false,
  loading: () => (
    <div className="h-64 bg-stone-50 border border-stone-200 rounded-xl flex items-center justify-center text-xs text-stone-400">
      Loading visual text editor...
    </div>
  ),
});

const modules = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    ["bold", "italic", "underline", "strike", "blockquote"],
    [{ list: "ordered" }, { list: "bullet" }],
    ["link", "image", "code-block"],
    ["clean"],
  ],
};

const formats = [
  "header",
  "bold",
  "italic",
  "underline",
  "strike",
  "blockquote",
  "list",
  "bullet",
  "link",
  "image",
  "code-block",
];

export default function BlogEditor({ value, onChange, placeholder = "Write rich blog content here..." }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden border border-stone-200 focus-within:border-[#0b351e] transition-colors">
      <ReactQuill
        theme="snow"
        value={value || ""}
        onChange={onChange}
        modules={modules}
        formats={formats}
        placeholder={placeholder}
        className="min-h-[260px]"
      />
      <style jsx global>{`
        .quill {
          display: flex;
          flex-direction: column;
        }
        .ql-toolbar {
          border: none !important;
          border-bottom: 1px solid #e5e7eb !important;
          background-color: #fafaf9;
          border-top-left-radius: 0.75rem;
          border-top-right-radius: 0.75rem;
        }
        .ql-container {
          border: none !important;
          font-family: inherit;
          font-size: 0.875rem;
          min-height: 240px;
        }
        .ql-editor {
          min-height: 240px;
          line-height: 1.6;
        }
      `}</style>
    </div>
  );
}
