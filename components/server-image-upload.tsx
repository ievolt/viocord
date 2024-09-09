"use client";

import { apiUploadImage } from "@/lib/requests";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

type ServerImageUploadProps = {
  setUploadedImage: React.Dispatch<React.SetStateAction<string | null>>;
};

export const ServerImageUpload: React.FC<ServerImageUploadProps> = ({
  setUploadedImage,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    const uploadImage = async () => {
      try {
        var formdata = new FormData();
        formdata.append("files", selectedFile!);

        const imageUrl = await apiUploadImage(formdata);
        console.log(imageUrl);
        setUploadedImage(imageUrl);
      } catch (error: any) {
        console.log(error.response?.data);
      }
    };
    uploadImage();
  }, [selectedImage]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const file = e.target.files[0];
      if (file) {
        if (file.size > 5 * 1024 * 1024) {
          toast.error("File is too large. Maximum size is 5MB.");
          setSelectedFile(null);
        } else if (file.type.startsWith("image/")) {
          setSelectedFile(file);
          setSelectedImage(URL.createObjectURL(file));
        } else {
          toast.error("Please select a valid image file.");
          setSelectedFile(null);
        }
      }
    }
  };

  return (
    <form>
      <div>
        <label htmlFor="serverImage" className="font-semibold text-[.9rem]">
          <div className="flex gap-1">
            {selectedImage ? (
              <div className="w-40 h-40 aspect-video rounded-full flex items-center justify-center border-2 cursor-pointer">
                <img
                  src={selectedImage}
                  alt="server image"
                  className="w-40 h-40 rounded-full"
                />
              </div>
            ) : (
              <div className="w-40 h-40 aspect-video rounded-full flex items-center justify-center border-2 border-dashed cursor-pointer">
                <span>Select Image</span>
              </div>
            )}
            <input
              type="file"
              name="serverImage"
              id="serverImage"
              accept="image/*"
              hidden
              onChange={handleFileChange}
            />
          </div>
        </label>
      </div>
    </form>
  );
};
