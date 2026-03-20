'use client'
import { useState, useCallback, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import toast from 'react-hot-toast'
import { createClient } from '@/lib/supabase'
import { AdminPageHeader } from '@/components/admin/AdminPageHeader'

interface MediaFile {
  name: string
  url: string
  created_at: string
}

const BUCKET = 'salon-media'

export default function MediaManagerPage() {
  const [files, setFiles] = useState<MediaFile[]>([])
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState<string | null>(null)
  const [notConfigured, setNotConfigured] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const fetchFiles = useCallback(async () => {
    setLoading(true)
    try {
      const supabase = createClient()
      const { data, error } = await supabase.storage.from(BUCKET).list('', {
        sortBy: { column: 'created_at', order: 'desc' },
      })
      if (error) {
        if (error.message.includes('not found') || error.message.includes('bucket')) {
          setNotConfigured(true)
        } else {
          throw error
        }
      } else {
        const filesWithUrls = (data || [])
          .filter((f) => f.name !== '.emptyFolderPlaceholder')
          .map((f) => {
            const { data: urlData } = supabase.storage
              .from(BUCKET)
              .getPublicUrl(f.name)
            return {
              name: f.name,
              url: urlData.publicUrl,
              created_at: f.created_at || '',
            }
          })
        setFiles(filesWithUrls)
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to load media'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchFiles()
  }, [fetchFiles])

  const uploadFile = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      toast.error('Only image files are supported')
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error('File must be under 10MB')
      return
    }

    setUploading(true)
    setUploadProgress(0)
    const fileName = `${Date.now()}-${file.name.replace(/\s+/g, '-')}`

    try {
      const supabase = createClient()
      // Simulate progress
      const progressInterval = setInterval(() => {
        setUploadProgress((p) => Math.min(p + 15, 85))
      }, 200)

      const { error } = await supabase.storage
        .from(BUCKET)
        .upload(fileName, file, { cacheControl: '3600', upsert: false })

      clearInterval(progressInterval)

      if (error) throw error

      setUploadProgress(100)
      toast.success('Image uploaded successfully!')
      await fetchFiles()
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Upload failed'
      if (msg.includes('bucket') || msg.includes('not found')) {
        setNotConfigured(true)
        toast.error('Storage bucket not configured. Create "salon-media" bucket in Supabase.')
      } else {
        toast.error(msg)
      }
    } finally {
      setUploading(false)
      setUploadProgress(0)
    }
  }

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setDragging(false)
      const dropped = Array.from(e.dataTransfer.files)
      if (dropped[0]) uploadFile(dropped[0])
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  )

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) uploadFile(file)
    if (e.target) e.target.value = ''
  }

  const handleDelete = async (fileName: string) => {
    setDeleting(fileName)
    try {
      const supabase = createClient()
      const { error } = await supabase.storage.from(BUCKET).remove([fileName])
      if (error) throw error
      setFiles((prev) => prev.filter((f) => f.name !== fileName))
      toast.success('Image deleted')
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Delete failed'
      toast.error(msg)
    } finally {
      setDeleting(null)
    }
  }

  if (notConfigured) {
    return (
      <div>
        <AdminPageHeader title="Media Manager" subtitle="Upload and manage gallery images" />
        <div className="backdrop-blur-xl bg-white/5 border border-[#8B5CF6]/20 rounded-2xl p-10 text-center">
          <div className="w-16 h-16 rounded-2xl bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 flex items-center justify-center mx-auto mb-5">
            <svg className="w-8 h-8 text-[#8B5CF6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
          </div>
          <h3 className="text-white font-semibold text-lg mb-2" style={{ fontFamily: 'var(--font-sora)' }}>
            Storage Not Configured
          </h3>
          <p className="text-white/50 text-sm max-w-md mx-auto mb-6">
            To enable media uploads, create a storage bucket named{' '}
            <code className="text-[#8B5CF6] bg-[#8B5CF6]/10 px-1.5 py-0.5 rounded">salon-media</code>{' '}
            in your Supabase project and make it public.
          </p>
          <div className="bg-white/[0.03] border border-white/10 rounded-xl p-4 text-left max-w-sm mx-auto">
            <p className="text-white/40 text-xs font-mono space-y-1">
              <span className="block">1. Go to Supabase Dashboard</span>
              <span className="block">2. Storage → New Bucket</span>
              <span className="block">3. Name: <strong className="text-white/70">salon-media</strong></span>
              <span className="block">4. Enable: Public bucket</span>
            </p>
          </div>
          <button
            onClick={() => { setNotConfigured(false); fetchFiles() }}
            className="mt-6 px-5 py-2 rounded-xl bg-white/10 text-white/70 text-sm hover:bg-white/15 transition-all"
          >
            Retry Connection
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <AdminPageHeader
        title="Media Manager"
        subtitle="Upload and manage gallery images"
        action={
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#00D4FF] to-[#8B5CF6] text-white font-semibold text-sm hover:opacity-90 transition-all disabled:opacity-50"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Upload Image
          </button>
        }
      />

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />

      {/* Drop Zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => !uploading && fileInputRef.current?.click()}
        className={`mb-6 border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all ${
          dragging
            ? 'border-[#00D4FF]/60 bg-[#00D4FF]/5'
            : 'border-white/15 hover:border-white/30 hover:bg-white/[0.02]'
        }`}
      >
        {uploading ? (
          <div className="space-y-4">
            <div className="w-12 h-12 border-2 border-[#00D4FF]/30 border-t-[#00D4FF] rounded-full animate-spin mx-auto" />
            <p className="text-white/60 text-sm">Uploading...</p>
            <div className="max-w-xs mx-auto bg-white/10 rounded-full h-1.5 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#00D4FF] to-[#8B5CF6] transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
            <p className="text-[#00D4FF] text-xs">{uploadProgress}%</p>
          </div>
        ) : (
          <>
            <div className={`w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center transition-colors ${dragging ? 'bg-[#00D4FF]/20 border border-[#00D4FF]/30' : 'bg-white/5 border border-white/10'}`}>
              <svg className={`w-7 h-7 ${dragging ? 'text-[#00D4FF]' : 'text-white/40'}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <polyline points="16 16 12 12 8 16" />
                <line x1="12" y1="12" x2="12" y2="21" />
                <path d="M20.39 18.39A5 5 0 0018 9h-1.26A8 8 0 103 16.3" />
              </svg>
            </div>
            <p className="text-white/60 text-sm mb-1">
              {dragging ? 'Drop to upload' : 'Drag & drop images here'}
            </p>
            <p className="text-white/30 text-xs">or click to browse — PNG, JPG, WebP up to 10MB</p>
          </>
        )}
      </div>

      {/* Media Grid */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="aspect-square bg-white/5 border border-white/10 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : files.length === 0 ? (
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-12 text-center">
          <svg className="w-12 h-12 text-white/20 mx-auto mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <polyline points="21 15 16 10 5 21" />
          </svg>
          <p className="text-white/40 text-sm">No images uploaded yet</p>
          <p className="text-white/25 text-xs mt-1">Upload your first image above</p>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          <AnimatePresence>
            {files.map((file) => (
              <motion.div
                key={file.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="relative aspect-square group rounded-xl overflow-hidden border border-white/10 bg-white/5"
              >
                <Image
                  src={file.url}
                  alt={file.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <a
                    href={file.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  </a>
                  <button
                    onClick={() => handleDelete(file.name)}
                    disabled={deleting === file.name}
                    className="p-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors disabled:opacity-50"
                  >
                    {deleting === file.name ? (
                      <div className="w-4 h-4 border-2 border-red-400/30 border-t-red-400 rounded-full animate-spin" />
                    ) : (
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                        <path d="M10 11v6M14 11v6" />
                        <path d="M9 6V4h6v2" />
                      </svg>
                    )}
                  </button>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white/70 text-xs truncate">{file.name}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  )
}
