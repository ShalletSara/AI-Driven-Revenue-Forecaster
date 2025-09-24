import React, { useCallback, useState } from 'react';
import { DocumentArrowUpIcon, DocumentTextIcon, XCircleIcon } from './icons/Icons';

interface FileUploadProps {
    onFileUpload: (file: File) => void;
    onReset: () => void;
    disabled: boolean;
    fileName: string | null;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onFileUpload, onReset, disabled, fileName }) => {
    const [isDragging, setIsDragging] = useState(false);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onFileUpload(e.target.files[0]);
        }
    };

    const handleDrop = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            if (e.dataTransfer.files[0].type === "text/csv") {
                onFileUpload(e.dataTransfer.files[0]);
            } else {
                alert("Please upload a CSV file.");
            }
        }
    }, [onFileUpload]);

    const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDragEnter = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };
    
    const handleDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    if (fileName) {
        return (
            <div className="bg-fuchsia-500/10 border border-fuchsia-500/30 rounded-lg p-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                    <DocumentTextIcon className="w-6 h-6 text-fuchsia-400" />
                    <span className="font-medium text-gray-200">{fileName}</span>
                </div>
                <button 
                    onClick={onReset}
                    disabled={disabled}
                    className="flex items-center space-x-2 text-sm text-gray-400 hover:text-red-400 disabled:opacity-50 transition-colors"
                >
                    <XCircleIcon className="w-5 h-5"/>
                    <span>Clear</span>
                </button>
            </div>
        )
    }

    return (
        <div className="w-full">
            <label
                htmlFor="file-upload"
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                className={`flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
                    disabled ? 'bg-gray-700/50 cursor-not-allowed' : 
                    isDragging ? 'bg-fuchsia-500/20 border-fuchsia-400' : 'bg-gray-700/20 hover:bg-gray-700/40 border-gray-600'
                }`}
            >
                <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center">
                    <DocumentArrowUpIcon className={`w-10 h-10 mb-4 ${isDragging ? 'text-fuchsia-400' : 'text-gray-400'}`} />
                    <p className="mb-2 text-sm text-gray-400">
                        <span className="font-semibold text-fuchsia-400">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs text-gray-400">CSV file with sales data</p>
                </div>
                <input id="file-upload" type="file" className="hidden" accept=".csv" onChange={handleFileChange} disabled={disabled} />
            </label>
        </div>
    );
};