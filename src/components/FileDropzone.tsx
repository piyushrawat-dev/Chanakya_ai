import React, { useState } from "react";
import { Upload } from "lucide-react";

type Props = {
  id: string;
  accept: string; // e.g. ".pdf,.docx"
  multiple?: boolean;
  filled?: boolean;
  hint: string;
  describedBy?: string;
  onFiles: (files: File[]) => void;
};

const FileDropzone: React.FC<Props> = ({
  id,
  accept,
  multiple = false,
  filled = false,
  hint,
  describedBy,
  onFiles,
}) => {
  const [dragging, setDragging] = useState(false);
  const allowed = accept.split(",").map((a) => a.trim().toLowerCase());

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) onFiles(multiple ? files : files.slice(0, 1));
    e.target.value = ""; // allow re-selecting the same file
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setDragging(false);
    const files = Array.from(e.dataTransfer.files).filter((f) =>
      allowed.some((ext) => f.name.toLowerCase().endsWith(ext)),
    );
    if (files.length > 0) onFiles(multiple ? files : files.slice(0, 1));
  };

  return (
    <label
      htmlFor={id}
      className="dropzone-sketch"
      data-active={dragging}
      data-filled={filled}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
    >
      <input
        id={id}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleChange}
        aria-describedby={describedBy}
      />
      <span className="icon-circle mb-3" aria-hidden="true">
        <Upload className="h-6 w-6" />
      </span>
      <span className="block text-xl sm:text-2xl font-bold font-[Kalam]">
        {dragging ? "Drop it here!" : "Click to browse or drag & drop"}
      </span>
      <span className="block text-base sm:text-lg mt-1 text-[#4a4a4a]">
        {hint}
      </span>
    </label>
  );
};

export default FileDropzone;
