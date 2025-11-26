"use client"

import type React from "react"
import { useRef, useState } from "react"
import { Upload } from "lucide-react"

interface ImageUploadZoneProps {
  onUpload: (file: File) => void
  label?: string
}

export default function ImageUploadZone({ onUpload, label = "Upload Image" }: ImageUploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)

  const handleClick = () => {
    inputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type.startsWith("image/")) {
      onUpload(file)
    } else {
      alert("Please select an image file")
    }
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file && file.type.startsWith("image/")) {
      onUpload(file)
    }
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  return (
    <div
      onClick={handleClick}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className={`w-full h-full flex flex-col items-center justify-center cursor-pointer transition-all rounded-lg p-4 ${
        isDragging ? "bg-accent/10 border-accent" : "hover:bg-secondary/50"
      }`}
    >
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-colors ${
          isDragging ? "bg-accent/20" : "bg-secondary"
        }`}
      >
        <Upload className={`w-5 h-5 ${isDragging ? "text-accent" : "text-muted-foreground"}`} />
      </div>
      <p className="text-xs font-medium text-foreground text-center">{label}</p>
      <p className="text-[10px] text-muted-foreground text-center mt-0.5">or drag & drop</p>
      <input ref={inputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
    </div>
  )
}
