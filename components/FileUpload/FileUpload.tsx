import { useRef, useState, useEffect } from "react";
import { CloudUpload, X, File } from "lucide-react";
import { cn } from "@/lib/utils";

interface FileWithPreview {
  file: File;
  preview: string | null;
}

interface FileUploadProps {
  accept?: string;
  maxSize?: number; // in MB
  multiple?: boolean;
  onFileSelect?: (files: File[]) => void;
  onFileRemove?: (file: File) => void;
  className?: string;
}

export function FileUpload({
  accept = "image/*,.pdf",
  maxSize = 3,
  multiple = true,
  onFileSelect,
  onFileRemove,
  className,
}: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<FileWithPreview[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const filesNeedingPreview = selectedFiles.filter(
      (item) => item.file.type.startsWith("image/") && !item.preview
    );

    if (filesNeedingPreview.length === 0) return;

    const loadPreviews = async () => {
      const previews = await Promise.all(
        filesNeedingPreview.map(
          (item) =>
            new Promise<{ file: File; preview: string }>((resolve) => {
              const reader = new FileReader();
              reader.onloadend = () => {
                resolve({
                  file: item.file,
                  preview: reader.result as string,
                });
              };
              reader.readAsDataURL(item.file);
            })
        )
      );

      setSelectedFiles((prev) =>
        prev.map((item) => {
          const previewItem = previews.find((p) => p.file === item.file);
          return previewItem
            ? { file: item.file, preview: previewItem.preview }
            : item;
        })
      );
    };

    loadPreviews();
  }, [selectedFiles.length]);

  const handleFileSelect = (files: FileList | null) => {
    if (!files || files.length === 0) return;

    const validFiles: File[] = [];
    const invalidFiles: string[] = [];

    Array.from(files).forEach((file) => {
      if (file.size > maxSize * 1024 * 1024) {
        invalidFiles.push(file.name);
      } else {
        validFiles.push(file);
      }
    });

    if (invalidFiles.length > 0) {
      alert(
        `الملفات التالية أكبر من ${maxSize}MB: ${invalidFiles.join(", ")}`
      );
    }

    if (validFiles.length > 0) {
      const newFiles: FileWithPreview[] = validFiles.map((file) => ({
        file,
        preview: null,
      }));

      setSelectedFiles((prev) => [...prev, ...newFiles]);
      onFileSelect?.(validFiles);
    }
  };

  const handleRemove = (e: React.MouseEvent, fileToRemove: File) => {
    e.stopPropagation();
    setSelectedFiles((prev) => prev.filter((item) => item.file !== fileToRemove));
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    onFileRemove?.(fileToRemove);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileSelect(e.dataTransfer.files);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFileSelect(e.target.files);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div
        className={cn(
          "relative rounded-lg border-0 p-8 text-center cursor-pointer transition-colors",
          isDragging
            ? "border-primary-main bg-primary-main/10"
            : "border-gray-main/30 bg-info-8"
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleFileInputChange}
          className="hidden"
        />
        <div className="flex flex-col items-center gap-4">
          <CloudUpload className="w-12 h-12 text-gray-main" />
          <div className="flex flex-col gap-2">
            <p className="text-gray-main text-sm">
              اسحب وأفلت هنا أو أضغط{" "}
              <span className="text-primary-main underline cursor-pointer">
                تحميل مرفق
              </span>
            </p>
            <p className="text-gray-main/70 text-xs">
              PDF, PNG, JPG or GIF (max. {maxSize}MB)
            </p>
          </div>
        </div>
      </div>

      {selectedFiles.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {selectedFiles.map((item, index) => {
            const isImage = item.file.type.startsWith("image/");
            return (
              <div
                key={`${item.file.name}-${index}`}
                className="relative aspect-square rounded-lg overflow-hidden border-2 border-gray-disabled bg-white"
              >
                {isImage && item.preview ? (
                  <>
                    <img
                      src={item.preview}
                      alt={item.file.name}
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={(e) => handleRemove(e, item.file)}
                      className="absolute top-1 right-1 bg-white rounded-full p-1 shadow-md hover:bg-gray-100 transition-colors"
                      aria-label="إزالة الملف"
                    >
                      <X className="w-3 h-3 text-gray-main" />
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full p-2">
                    <File className="w-6 h-6 text-primary-main mb-1" />
                    <p className="text-[10px] text-gray-main truncate w-full text-center">
                      {item.file.name}
                    </p>
                    <button
                      onClick={(e) => handleRemove(e, item.file)}
                      className="absolute top-1 right-1 bg-white rounded-full p-1 shadow-md hover:bg-gray-100 transition-colors"
                      aria-label="إزالة الملف"
                    >
                      <X className="w-3 h-3 text-gray-main" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
