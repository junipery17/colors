import { useRef, type ChangeEvent } from "react";

interface ImageUploaderProps {
  onSelect: (file: File) => void;
  disabled?: boolean;
}

export function ImageUploader({ onSelect, disabled }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onSelect(file);
    }
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        disabled={disabled}
        onChange={handleChange}
      />
    </div>
  );
}
