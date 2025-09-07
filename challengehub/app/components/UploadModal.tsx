"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Button } from "./DemoComponents";

type UploadModalProps = {
  onClose: () => void;
};

export function UploadModal({ onClose }: UploadModalProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFiles(acceptedFiles);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  const handleSubmit = () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      alert("Video uploaded successfully!");
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-[var(--app-card-bg)] rounded-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Upload Video</h2>
        <div
          {...getRootProps()}
          className={`border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-4 cursor-pointer ${isDragActive ? "border-[var(--app-accent)]" : ""}`}>
          <input {...getInputProps()} />
          {files.length > 0 ? (
            <div>
              <p className="font-medium">Selected file:</p>
              <p>{files[0].name}</p>
            </div>
          ) : isDragActive ? (
            <p className="text-[var(--app-accent)]">Drop the files here ...</p>
          ) : (
            <p className="text-gray-500">Drag and drop your video here, or click to select a file</p>
          )}
        </div>
        <div className="flex justify-end space-x-4">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSubmit} disabled={files.length === 0 || isUploading}>
            {isUploading ? "Uploading..." : "Submit"}
          </Button>
        </div>
      </div>
    </div>
  );
}