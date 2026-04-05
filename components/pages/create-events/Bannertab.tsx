"use client";

import React, { useRef, useState } from "react";
import { MdCloudUpload, MdClose, MdImage } from "react-icons/md";
import { EventFormData, EventFormErrors } from "@/types/Eventform.types";

interface BannerTabProps {
  form: EventFormData;
  errors: EventFormErrors;
  loading: boolean;
  onChange: (key: keyof EventFormData, value: any) => void;
  onError: (key: string, msg: string | undefined) => void;
}

const BannerTab: React.FC<BannerTabProps> = ({
  form,
  errors,
  loading,
  onChange,
  onError,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      onError("banner", "Please upload a valid image file");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      onError("banner", "Image must be less than 5MB");
      return;
    }
    onError("banner", undefined);
    onChange("banner", file);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleRemove = () => {
    onChange("banner", null);
    setPreview(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <p className="text-sm font-semibold text-[#36454F]">Event Banner</p>
        <p className="text-xs text-[#36454F]/45">
          Recommended: 1920×1080px · PNG, JPG, WEBP · Max 5MB
        </p>
      </div>

      {preview ? (
        <div className="relative rounded-xl overflow-hidden bg-gray-50" style={{ aspectRatio: "16/9" }}>
          <img
            src={preview}
            alt="Banner preview"
            className="w-full h-full object-contain"
          />
          <button
            type="button"
            onClick={handleRemove}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors"
          >
            <MdClose className="text-base" />
          </button>
          <div
            className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg text-xs font-semibold text-white"
            style={{ background: "rgba(0,128,128,0.85)" }}
          >
            {form.banner?.name}
          </div>
        </div>
      ) : (
        <div
          className="rounded-xl border-2 border-dashed transition-all duration-200 cursor-pointer"
          style={{
            borderColor: dragOver ? "#008080" : errors.banner ? "#ef4444" : "#d1e8e8",
            background: dragOver ? "rgba(0,128,128,0.04)" : "#fafcfc",
          }}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => !loading && inputRef.current?.click()}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
          />
          <div className="flex flex-col items-center gap-3 py-14 px-4 text-center">
            <span
              className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{ background: "rgba(0,128,128,0.1)" }}
            >
              {dragOver ? (
                <MdCloudUpload className="text-3xl text-[#008080]" />
              ) : (
                <MdImage className="text-3xl text-[#008080]" />
              )}
            </span>
            <div>
              <p className="text-sm font-semibold text-[#36454F]">
                Drop your banner here or{" "}
                <span className="text-[#008080] underline underline-offset-2">browse</span>
              </p>
              <p className="text-xs text-[#36454F]/40 mt-1">
                Supports PNG, JPG, WEBP up to 5MB
              </p>
            </div>
          </div>
        </div>
      )}

      {errors.banner && (
        <p className="text-xs text-red-500">{errors.banner}</p>
      )}
    </div>
  );
};

export default BannerTab;