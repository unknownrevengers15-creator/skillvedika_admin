import { memo, useEffect, useRef, useState } from "react";
import { ImageIcon } from "lucide-react";
import Image from "next/image";

const BASE_IMAGE_URL = process.env.NEXT_PUBLIC_IMAGE_URL || "";

const ImageUploadButton = ({ onImageSelect, imageFile, isRequired, error }) => {
  const fileInputRef = useRef(null);
  const [imagePath, setImagePath] = useState("");

  // Update preview when imageFile from parent changes (e.g., after API call)
  useEffect(() => {
    if (typeof imageFile === "string" && imageFile !== "") {
      setImagePath(BASE_IMAGE_URL + "/" + imageFile);
    }
  }, [imageFile]);

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImagePath(imageUrl); // Preview immediately
      onImageSelect?.(file); // Send file back to parent
    }
  };

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={handleButtonClick}
        className="bg-sky-700 flex gap-2 items-center text-white p-2 rounded-lg"
      >
        <ImageIcon className="w-5 h-5" />
        Choose Image
      </button>

      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
      />

      {imagePath && (
        <Image
          src={imagePath}
          alt="Selected"
          width={20}
          height={15}
          className="w-20 h-15 rounded object-cover border"
        />
      )}
      {isRequired && error && (
        <p className="text-red-500 text-sm mt-1">{error}</p>
      )}
    </div>
  );
};

export default memo(ImageUploadButton);
