'use client';

import React, { useState } from 'react';

const FileInputComponent = ({ name, value, onChange, label, multiple = false }) => {
    const [imagePreviews, setImagePreviews] = useState(multiple ? [] : null); // Initialize as empty array for multiple

    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);

        if (multiple) {
            const newImagePreviews = [...imagePreviews];

            files.forEach((file) => {
                const reader = new FileReader();
                reader.onloadend = () => {
                    newImagePreviews.push(reader.result);
                    setImagePreviews(newImagePreviews);
                    onChange(e); // Update parent component with the files
                };
                reader.readAsDataURL(file); // Read the image as a base64 string
            });
        } else {
            const file = files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreviews(reader.result);
                onChange(e); // Update parent component with the file
            };
            reader.readAsDataURL(file); // Read the image as a base64 string
        }
    };

    const handleRemoveImage = (index) => {
        if (multiple) {
            const updatedPreviews = imagePreviews.filter((_, i) => i !== index);
            setImagePreviews(updatedPreviews);
            onChange({ target: { name, value: updatedPreviews } }); // Update parent with the remaining files
        } else {
            setImagePreviews(null);
            onChange({ target: { name, value: null } }); // Reset the input field value for single file
        }
    };

    return (
        <div className="mb-6">
            <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
            <div className="flex flex-col">
                <input
                    type="file"
                    name={name}
                    onChange={handleFileChange}
                    accept="image/*"
                    multiple={multiple} // Dynamically set the multiple attribute
                    className="w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <div className="flex flex-wrap space-x-4 mt-4">
                    {multiple ? (
                        imagePreviews.map((imagePreview, index) => (
                            <div key={index} className="relative w-32 h-32 mb-4">
                                <img
                                    src={imagePreview}
                                    alt={`Preview ${index + 1}`}
                                    className="w-full h-full object-cover rounded-lg border-2 border-gray-300"
                                />
                                <button
                                    type="button"
                                    onClick={() => handleRemoveImage(index)}
                                    className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center border-2 border-white shadow-md"
                                >
                                    <span className="text-xs font-semibold">X</span>
                                </button>
                            </div>
                        ))
                    ) : (
                        imagePreviews && (
                            <div className="relative w-32 h-32 mb-4">
                                <img
                                    src={imagePreviews}
                                    alt="Preview"
                                    className="w-full h-full object-cover rounded-lg border-2 border-gray-300"
                                />
                                <button
                                    type="button"
                                    onClick={() => handleRemoveImage()}
                                    className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center border-2 border-white shadow-md"
                                >
                                    <span className="text-xs font-semibold">X</span>
                                </button>
                            </div>
                        )
                    )}
                </div>
            </div>
        </div>
    );
};

export default FileInputComponent;
