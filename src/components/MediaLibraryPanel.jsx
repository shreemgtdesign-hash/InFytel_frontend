import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  Film,
  FolderOpen,
  Image as ImageIcon,
  Play,
  RefreshCw,
  Search,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react';
import {
  deleteAdminGalleryItem,
  deleteMediaItem,
  getAdminGalleryItemById,
  getAdminGalleryItems,
  getMediaLibrary,
  uploadAdminGalleryFiles,
  uploadMediaFile,
} from '../services/api.js';

const FOLDER_OPTIONS = ['general', 'banners', 'services', 'documents'];
const ADMIN_CATEGORY_OPTIONS = [
  { value: 'AUTO', label: 'Auto-detect' },
  { value: 'IMAGE', label: 'Image' },
  { value: 'EVENT_PHOTO', label: 'Event Photo' },
  { value: 'VIDEO', label: 'Video' },
  { value: 'REPORT', label: 'Report / Document' },
  { value: 'OTHER', label: 'Other' },
];

function formatBytes(bytes) {
  const n = Number(bytes);
  if (!Number.isFinite(n) || n <= 0) return '0 B';
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MB`;
}

function getFileExtension(itemOrFile) {
  const name = itemOrFile?.originalName || itemOrFile?.fileName || itemOrFile?.name || '';
  const match = String(name).match(/\.([a-z0-9]+)$/i);
  if (match) return match[1].toUpperCase();
  const mime = String(itemOrFile?.mimeType || itemOrFile?.type || '');
  if (mime.includes('/')) return mime.split('/')[1].split('+')[0].toUpperCase();
  return 'FILE';
}

function resolveMediaKind(itemOrFile) {
  const mime = String(itemOrFile?.mimeType || itemOrFile?.type || '').toLowerCase();
  const name = String(itemOrFile?.originalName || itemOrFile?.fileName || itemOrFile?.name || '').toLowerCase();
  if (mime.startsWith('image/') || /\.(png|jpe?g|webp|gif|svg|avif|bmp|ico)$/i.test(name)) {
    return 'image';
  }
  if (mime.startsWith('video/') || /\.(mp4|mov|webm|avi|mkv|m4v)$/i.test(name)) {
    return 'video';
  }
  if (mime === 'application/pdf' || /\.pdf$/i.test(name)) {
    return 'pdf';
  }
  if (
    mime.includes('presentation') ||
    mime.includes('powerpoint') ||
    /\.(ppt|pptx|odp|key)$/i.test(name)
  ) {
    return 'ppt';
  }
  if (
    mime.includes('wordprocessingml') ||
    mime === 'application/msword' ||
    /\.(doc|docx|odt|rtf)$/i.test(name)
  ) {
    return 'doc';
  }
  if (
    mime.includes('spreadsheet') ||
    mime.includes('excel') ||
    mime === 'text/csv' ||
    /\.(xls|xlsx|csv|ods)$/i.test(name)
  ) {
    return 'sheet';
  }
  return 'other';
}

function getMediaUrl(item) {
  return item?.publicUrl || item?.fileUrl || item?.url || '';
}

function getKindBadgeStyle(kind) {
  if (kind === 'pdf') return 'bg-rose-500/15 border-rose-400/35 text-rose-300';
  if (kind === 'ppt') return 'bg-amber-500/15 border-amber-400/35 text-amber-300';
  if (kind === 'doc') return 'bg-blue-500/15 border-blue-400/35 text-blue-300';
  if (kind === 'sheet') return 'bg-emerald-500/15 border-emerald-400/35 text-emerald-300';
  if (kind === 'video') return 'bg-purple-500/15 border-purple-400/35 text-purple-300';
  return 'bg-[#38BDF8]/15 border-[#38BDF8]/35 text-[#38BDF8]';
}

/**
 * Shared Media Library panel:
 * - Admins (`isAdmin=true`) upload any file format (image, video, PPT, PDF, DOC, etc.)
 *   via POST /api/admin/gallery/upload (submitted for Admin 2 approval) and can manage both
 *   Admin Gallery and Workspace Media items.
 * - Non-admin users upload images via POST /api/media/upload and view workspace media (GET /api/media).
 */
export default function MediaLibraryPanel({
  authToken = '',
  isAdmin = false,
  allowAllFileTypes = false,
  theme = {
    cardBg: '#0B1325',
    cardElevated: '#111C35',
    borderColor: 'rgba(255,255,255,0.1)',
    accent: '#38BDF8',
    accentMuted: '#7DD3FC',
    accentDarkText: '#04101E',
  },
  onAdminMutation,
  onShowToast,
}) {
  const canUploadAnyFormat = Boolean(isAdmin || allowAllFileTypes);
  const fileInputRef = useRef(null);

  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 24, total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Filters
  const [page, setPage] = useState(1);
  const [folderFilter, setFolderFilter] = useState('all');
  const [scopeFilter, setScopeFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Upload Form State
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]);
  const [dragActive, setDragActive] = useState(false);
  const [titleInput, setTitleInput] = useState('');
  const [altTextInput, setAltTextInput] = useState('');
  const [uploadFolder, setUploadFolder] = useState('general');
  const [uploadCategory, setUploadCategory] = useState('AUTO');
  const [uploading, setUploading] = useState(false);

  // Item Actions
  const [deletingId, setDeletingId] = useState('');
  const [copiedId, setCopiedId] = useState('');
  const [lightboxItem, setLightboxItem] = useState(null);

  const resolvedToken =
    authToken ||
    (typeof window !== 'undefined' ? window.localStorage.getItem('infytel_vendor_token') || '' : '');

  const loadMedia = async (targetPage = page, targetFolder = folderFilter, targetScope = scopeFilter) => {
    if (!resolvedToken) {
      setItems([]);
      setErrorMsg('Sign in to view and upload media library files.');
      return;
    }
    setLoading(true);
    setErrorMsg('');

    if (isAdmin) {
      const fetchGallery = targetScope === 'all' || targetScope === 'gallery';
      const fetchWorkspaceMedia = targetScope === 'all' || targetScope === 'media';

      const [galleryRes, mediaRes] = await Promise.all([
        fetchGallery
          ? getAdminGalleryItems({ folder: targetFolder, page: targetPage, limit: 24 }, resolvedToken)
          : Promise.resolve(null),
        fetchWorkspaceMedia
          ? getMediaLibrary(
              { page: targetPage, limit: 24, folder: targetFolder, scope: 'all' },
              resolvedToken
            )
          : Promise.resolve(null),
      ]);
      setLoading(false);

      const galleryItems = galleryRes?.ok
        ? (galleryRes.data || []).map((it) => ({ ...it, _source: 'gallery', canDelete: true }))
        : [];
      const mediaItems = mediaRes?.ok
        ? (mediaRes.data || []).map((it) => ({ ...it, _source: 'media' }))
        : [];

      if (
        (fetchGallery && galleryRes && !galleryRes.ok) &&
        (!fetchWorkspaceMedia || (mediaRes && !mediaRes.ok))
      ) {
        setErrorMsg(galleryRes.message || mediaRes?.message || 'Unable to load media library.');
        return;
      }

      const seen = new Set();
      const merged = [];
      [...galleryItems, ...mediaItems].forEach((entry) => {
        if (!entry || (entry.id && seen.has(entry.id))) return;
        if (entry.id) seen.add(entry.id);
        merged.push(entry);
      });

      const totalCount =
        (galleryRes?.ok ? galleryRes.pagination?.total || galleryItems.length : 0) +
        (mediaRes?.ok ? mediaRes.pagination?.total || mediaItems.length : 0);
      const maxPages = Math.max(
        galleryRes?.ok ? galleryRes.pagination?.totalPages || 1 : 1,
        mediaRes?.ok ? mediaRes.pagination?.totalPages || 1 : 1
      );

      setItems(merged);
      setPagination({
        page: targetPage,
        limit: 24,
        total: totalCount || merged.length,
        totalPages: maxPages,
      });
      return;
    }

    const res = await getMediaLibrary(
      { page: targetPage, limit: 24, folder: targetFolder, scope: targetScope },
      resolvedToken
    );
    setLoading(false);

    if (!res.ok) {
      setErrorMsg(res.message || 'Unable to load media library.');
      return;
    }
    setItems((res.data || []).map((it) => ({ ...it, _source: 'media' })));
    setPagination(res.pagination || { page: targetPage, limit: 24, total: (res.data || []).length, totalPages: 1 });
  };

  useEffect(() => {
    loadMedia(page, folderFilter, scopeFilter);
  }, [resolvedToken, isAdmin, page, folderFilter, scopeFilter]);

  useEffect(() => {
    const urls = selectedFiles.map((file) =>
      resolveMediaKind(file) === 'image' ? URL.createObjectURL(file) : null
    );
    setPreviewUrls(urls);
    return () => {
      urls.forEach((u) => {
        if (u) URL.revokeObjectURL(u);
      });
    };
  }, [selectedFiles]);

  const handleFilesPicked = (fileList) => {
    const picked = Array.from(fileList || []);
    if (picked.length === 0) return;

    const incoming = canUploadAnyFormat
      ? picked.slice(0, 10)
      : picked.filter((f) => f.type.startsWith('image/'));

    if (incoming.length === 0) {
      setErrorMsg('Please select valid image files (PNG, JPG, WEBP, GIF, SVG).');
      return;
    }
    setErrorMsg('');
    setSelectedFiles(incoming);
    if (!titleInput && incoming.length === 1) {
      const baseName = incoming[0].name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');
      setTitleInput(baseName);
    }
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    if (selectedFiles.length === 0) {
      setErrorMsg(
        canUploadAnyFormat
          ? 'Select a file before uploading.'
          : 'Select an image file before uploading.'
      );
      return;
    }
    if (!resolvedToken) {
      setErrorMsg('Authentication required to upload media files.');
      return;
    }

    setUploading(true);
    setErrorMsg('');

    const res = isAdmin
      ? await uploadAdminGalleryFiles(
          selectedFiles,
          {
            category: uploadCategory,
            title: titleInput,
            altText: altTextInput,
            folder: uploadFolder,
          },
          resolvedToken
        )
      : await uploadMediaFile(
          selectedFiles.length === 1 ? selectedFiles[0] : selectedFiles,
          {
            title: titleInput,
            altText: altTextInput,
            folder: uploadFolder,
          },
          resolvedToken
        );
    setUploading(false);

    if (!res.ok) {
      setErrorMsg(res.message || 'File upload failed.');
      onShowToast?.({
        title: 'Upload Failed',
        body: res.message || 'Could not upload file.',
        variant: 'error',
      });
      return;
    }

    const uploadedItems = Array.isArray(res.items) && res.items.length > 0
      ? res.items
      : res.data
        ? [res.data]
        : [];

    if (uploadedItems.length > 0) {
      const tagged = uploadedItems.map((u) => ({
        ...u,
        _source: isAdmin ? 'gallery' : 'media',
        ...(isAdmin ? { canDelete: true } : {}),
      }));
      setItems((prev) => {
        const existingIds = new Set(prev.map((i) => i.id));
        const fresh = tagged.filter((u) => u && !existingIds.has(u.id));
        return [...fresh, ...prev];
      });
    }

    setSelectedFiles([]);
    setTitleInput('');
    setAltTextInput('');
    setUploadCategory('AUTO');
    if (fileInputRef.current) fileInputRef.current.value = '';

    onShowToast?.({
      title: isAdmin ? 'Gallery Upload Submitted' : 'Upload Successful',
      body:
        res.message ||
        (isAdmin
          ? 'Gallery upload submitted for Admin 2 approval'
          : 'File uploaded to media library successfully'),
      variant: 'success',
    });

    if (isAdmin) {
      onAdminMutation?.();
    }

    // Reload library from server to sync counts & pagination
    await loadMedia(1, folderFilter, scopeFilter);
    setPage(1);
  };

  const handleOpenLightbox = async (item) => {
    setLightboxItem(item);
    if (isAdmin && item?._source === 'gallery' && item?.id && resolvedToken && !getMediaUrl(item)) {
      const res = await getAdminGalleryItemById(item.id, resolvedToken);
      if (res.ok && res.data) {
        const updated = { ...item, ...res.data, _source: 'gallery', canDelete: true };
        setLightboxItem(updated);
        setItems((prev) => prev.map((it) => (it.id === updated.id ? updated : it)));
      }
    }
  };

  const handleDelete = async (item) => {
    if (!item?.id || !resolvedToken) return;
    setDeletingId(item.id);
    const res =
      isAdmin && item._source === 'gallery'
        ? await deleteAdminGalleryItem(item.id, resolvedToken)
        : await deleteMediaItem(item.id, resolvedToken);
    setDeletingId('');

    if (!res.ok) {
      setErrorMsg(res.message || 'Unable to delete media item.');
      onShowToast?.({
        title: 'Delete Failed',
        body: res.message || 'Could not delete media item.',
        variant: 'error',
      });
      return;
    }

    setItems((prev) => prev.filter((m) => m.id !== item.id));
    setPagination((p) => ({ ...p, total: Math.max(0, (p.total || 1) - 1) }));
    if (lightboxItem?.id === item.id) setLightboxItem(null);
    if (isAdmin && item._source === 'gallery') {
      onAdminMutation?.();
    }
    onShowToast?.({
      title: 'Media Deleted',
      body: `${item.title || item.originalName || 'File'} removed from library.`,
      variant: 'info',
    });
  };

  const handleCopyUrl = async (item) => {
    const targetUrl = getMediaUrl(item);
    if (!targetUrl || typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(targetUrl);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId((curr) => (curr === item.id ? '' : curr)), 2000);
    } catch (_) {
      // Ignore clipboard permission errors cleanly
    }
  };

  const visibleItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (m) =>
        (m.title || '').toLowerCase().includes(q) ||
        (m.originalName || '').toLowerCase().includes(q) ||
        (m.folder || '').toLowerCase().includes(q) ||
        (m.uploadedByName || '').toLowerCase().includes(q)
    );
  }, [items, searchQuery]);

  return (
    <div className="space-y-5">
      {/* 1. Upload Card */}
      <form
        onSubmit={handleUploadSubmit}
        className="rounded-xl border p-5 sm:p-6 space-y-4"
        style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <ImageIcon className="w-4 h-4" style={{ color: theme.accent }} />
              <span>Media Library</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {isAdmin
                ? 'Upload any file format (images, videos, PPT, PDF, DOC) to Admin Gallery for Admin 2 approval.'
                : canUploadAnyFormat
                  ? 'Upload images, videos, presentations (PPT), PDFs, and documents across your Infytel workspace.'
                  : 'Upload images to share across your Infytel workspace and view assets added by team users.'}
            </p>
          </div>
          <span
            className="px-2.5 py-1 rounded-full border text-[10.5px] font-mono"
            style={{
              backgroundColor: theme.cardElevated,
              borderColor: theme.borderColor,
              color: theme.accent,
            }}
          >
            {pagination.total || items.length} files
          </span>
        </div>

        {errorMsg && (
          <div className="px-3.5 py-2.5 rounded-xl bg-rose-500/15 border border-rose-400/40 text-xs text-rose-200">
            {errorMsg}
          </div>
        )}

        {/* Drag & Drop Picker */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragActive(false);
            handleFilesPicked(e.dataTransfer.files);
          }}
          onClick={() => fileInputRef.current?.click()}
          className={`rounded-xl border-2 border-dashed p-5 text-center cursor-pointer transition-all ${
            dragActive ? 'brightness-125' : 'hover:brightness-110'
          }`}
          style={{
            backgroundColor: theme.cardElevated,
            borderColor: dragActive ? theme.accent : theme.borderColor,
          }}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept={canUploadAnyFormat ? undefined : 'image/*'}
            multiple
            onChange={(e) => handleFilesPicked(e.target.files)}
            className="hidden"
          />
          <UploadCloud className="w-7 h-7 mx-auto mb-2" style={{ color: theme.accent }} />
          <p className="text-xs font-semibold text-white">
            {canUploadAnyFormat
              ? 'Click to choose file(s) or drag & drop here'
              : 'Click to choose image(s) or drag & drop here'}
          </p>
          <p className="text-[11px] text-slate-400 mt-1">
            {canUploadAnyFormat
              ? 'Supports all formats (up to 10 files): Images, Videos, PPT/PPTX, PDF, DOC/DOCX, XLS/XLSX, and more'
              : 'Supports PNG, JPG, WEBP, GIF, and SVG images'}
          </p>
        </div>

        {/* Selected File Previews + Metadata Fields */}
        {selectedFiles.length > 0 && (
          <div
            className="rounded-xl border p-4 space-y-3"
            style={{ backgroundColor: theme.cardElevated, borderColor: theme.borderColor }}
          >
            <div className="flex flex-wrap items-center gap-3">
              {selectedFiles.map((file, idx) => {
                const fileKind = resolveMediaKind(file);
                const fileExt = getFileExtension(file);
                return (
                  <div
                    key={`${file.name}-${idx}`}
                    className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg bg-black/30 border border-white/10"
                  >
                    {fileKind === 'image' && previewUrls[idx] ? (
                      <img
                        src={previewUrls[idx]}
                        alt={file.name}
                        className="w-10 h-10 rounded object-cover shrink-0"
                      />
                    ) : (
                      <div
                        className={`w-10 h-10 rounded border flex flex-col items-center justify-center shrink-0 ${getKindBadgeStyle(fileKind)}`}
                      >
                        {fileKind === 'video' ? (
                          <Film className="w-4 h-4" />
                        ) : fileKind === 'sheet' ? (
                          <FileSpreadsheet className="w-4 h-4" />
                        ) : (
                          <FileText className="w-4 h-4" />
                        )}
                        <span className="text-[8px] font-mono font-bold leading-none mt-0.5">
                          {fileExt.slice(0, 4)}
                        </span>
                      </div>
                    )}
                    <div className="text-left min-w-0 max-w-[180px]">
                      <div className="text-[11px] font-semibold text-white truncate">{file.name}</div>
                      <div className="text-[10px] text-slate-400">
                        {fileExt} · {formatBytes(file.size)}
                      </div>
                    </div>
                  </div>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setSelectedFiles([]);
                  if (fileInputRef.current) fileInputRef.current.value = '';
                }}
                className="ml-auto text-xs text-slate-400 hover:text-white inline-flex items-center gap-1"
              >
                <X className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            </div>

            <div className={`grid grid-cols-1 ${isAdmin ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3'} gap-3`}>
              <div>
                <label className="block text-[10.5px] font-semibold text-slate-300 mb-1">
                  Title (optional)
                </label>
                <input
                  type="text"
                  value={titleInput}
                  onChange={(e) => setTitleInput(e.target.value)}
                  placeholder="Workspace Banner"
                  className="w-full px-3 py-2 rounded-lg border bg-black/30 text-xs text-white placeholder-slate-500 outline-none"
                  style={{ borderColor: theme.borderColor }}
                />
              </div>

              <div>
                <label className="block text-[10.5px] font-semibold text-slate-300 mb-1">
                  Alt Text (optional)
                </label>
                <input
                  type="text"
                  value={altTextInput}
                  onChange={(e) => setAltTextInput(e.target.value)}
                  placeholder="Describe the asset"
                  className="w-full px-3 py-2 rounded-lg border bg-black/30 text-xs text-white placeholder-slate-500 outline-none"
                  style={{ borderColor: theme.borderColor }}
                />
              </div>

              <div>
                <label className="block text-[10.5px] font-semibold text-slate-300 mb-1">
                  Folder
                </label>
                <select
                  value={uploadFolder}
                  onChange={(e) => setUploadFolder(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border bg-[#091224] text-xs text-white outline-none"
                  style={{ borderColor: theme.borderColor }}
                >
                  {FOLDER_OPTIONS.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>

              {isAdmin && (
                <div>
                  <label className="block text-[10.5px] font-semibold text-slate-300 mb-1">
                    Category
                  </label>
                  <select
                    value={uploadCategory}
                    onChange={(e) => setUploadCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border bg-[#091224] text-xs text-white outline-none"
                    style={{ borderColor: theme.borderColor }}
                  >
                    {ADMIN_CATEGORY_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={uploading}
                className="px-5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-2 transition-all disabled:opacity-60"
                style={{ backgroundColor: theme.accent, color: theme.accentDarkText }}
              >
                <UploadCloud className="w-3.5 h-3.5" />
                <span>
                  {uploading
                    ? 'Uploading...'
                    : canUploadAnyFormat
                      ? `Upload ${selectedFiles.length > 1 ? `${selectedFiles.length} Files` : 'File'}`
                      : `Upload ${selectedFiles.length > 1 ? `${selectedFiles.length} Images` : 'Image'}`}
                </span>
              </button>
            </div>
          </div>
        )}
      </form>

      {/* 2. Filter Bar + Image Grid */}
      <div
        className="rounded-xl border p-5 sm:p-6 space-y-4"
        style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {/* Folder filter */}
            <div
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs"
              style={{ backgroundColor: theme.cardElevated, borderColor: theme.borderColor }}
            >
              <FolderOpen className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={folderFilter}
                onChange={(e) => {
                  setFolderFilter(e.target.value);
                  setPage(1);
                }}
                className="bg-transparent text-xs text-white outline-none cursor-pointer"
              >
                <option value="all" className="bg-[#091224]">
                  All folders
                </option>
                {FOLDER_OPTIONS.map((f) => (
                  <option key={f} value={f} className="bg-[#091224]">
                    {f}
                  </option>
                ))}
              </select>
            </div>

            {/* Scope filter */}
            <div
              className="inline-flex rounded-lg border p-0.5 text-[11px]"
              style={{ backgroundColor: theme.cardElevated, borderColor: theme.borderColor }}
            >
              {(isAdmin
                ? [
                    { key: 'all', label: 'All Media' },
                    { key: 'gallery', label: 'Admin Gallery' },
                    { key: 'media', label: 'User Uploads' },
                  ]
                : [
                    { key: 'all', label: 'All Uploads' },
                    { key: 'mine', label: 'My Uploads' },
                  ]
              ).map((sc) => {
                const active = scopeFilter === sc.key;
                return (
                  <button
                    key={sc.key}
                    type="button"
                    onClick={() => {
                      setScopeFilter(sc.key);
                      setPage(1);
                    }}
                    className="px-2.5 py-1 rounded-md font-medium transition-colors"
                    style={
                      active
                        ? { backgroundColor: theme.accent, color: theme.accentDarkText }
                        : { color: '#94A3B8' }
                    }
                  >
                    {sc.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div
              className="flex-1 sm:w-56 flex items-center gap-2 px-3 py-1.5 rounded-lg border"
              style={{ backgroundColor: theme.cardElevated, borderColor: theme.borderColor }}
            >
              <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search media..."
                className="w-full bg-transparent text-xs text-white placeholder-slate-500 outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => loadMedia(page, folderFilter, scopeFilter)}
              title="Refresh media"
              className="p-2 rounded-lg border text-slate-300 hover:text-white transition-colors"
              style={{ backgroundColor: theme.cardElevated, borderColor: theme.borderColor }}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Media Grid */}
        {loading && visibleItems.length === 0 ? (
          <div className="py-12 text-center text-xs text-slate-400">Loading media library...</div>
        ) : visibleItems.length === 0 ? (
          <div
            className="rounded-xl border py-12 px-4 text-center space-y-2"
            style={{ backgroundColor: theme.cardElevated, borderColor: theme.borderColor }}
          >
            <ImageIcon className="w-8 h-8 mx-auto text-slate-500" />
            <p className="text-xs font-medium text-slate-300">No media files found yet.</p>
            <p className="text-[11px] text-slate-400">
              {canUploadAnyFormat
                ? 'Upload a file above and it will appear right here in the Media Library.'
                : 'Upload an image above and it will appear right here in the Media Library.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
            {visibleItems.map((item) => {
              const kind = resolveMediaKind(item);
              const ext = getFileExtension(item);
              const mediaUrl = getMediaUrl(item);
              return (
                <div
                  key={item.id}
                  className="rounded-xl border overflow-hidden flex flex-col group"
                  style={{ backgroundColor: theme.cardElevated, borderColor: theme.borderColor }}
                >
                  <div
                    onClick={() => handleOpenLightbox(item)}
                    className="relative aspect-[16/10] bg-black/40 overflow-hidden cursor-pointer flex items-center justify-center"
                  >
                    {kind === 'image' && mediaUrl ? (
                      <img
                        src={mediaUrl}
                        alt={item.altText || item.title || item.originalName || 'Uploaded media'}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : kind === 'video' ? (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0A1730] to-[#060D1D] gap-1.5">
                        <div className="w-11 h-11 rounded-full bg-[#38C6F4]/20 border border-[#38BDF8]/50 flex items-center justify-center text-[#38BDF8] group-hover:scale-110 transition-transform">
                          <Play className="w-4 h-4 fill-current ml-0.5" />
                        </div>
                        <span className="text-[10px] font-mono text-slate-300 uppercase">
                          Video · {ext}
                        </span>
                      </div>
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0D1A33] to-[#070E1E] gap-2 px-3">
                        <div
                          className={`w-11 h-11 rounded-xl border flex items-center justify-center ${getKindBadgeStyle(kind)}`}
                        >
                          {kind === 'sheet' ? (
                            <FileSpreadsheet className="w-5 h-5" />
                          ) : (
                            <FileText className="w-5 h-5" />
                          )}
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[9.5px] font-mono font-bold text-white">
                          {ext} · {formatBytes(item.sizeBytes)}
                        </span>
                      </div>
                    )}
                    {item.folder && (
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/70 text-[9.5px] font-mono uppercase text-slate-200 border border-white/10">
                        {item.folder}
                      </span>
                    )}
                    <div className="absolute top-2 right-2 flex items-center gap-1">
                      {isAdmin && item.status && (
                        <span
                          className={`px-2 py-0.5 rounded text-[9px] font-mono uppercase border ${
                            item.status === 'APPROVED'
                              ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'
                              : item.status === 'REJECTED'
                                ? 'bg-rose-500/20 border-rose-400/40 text-rose-200'
                                : 'bg-amber-500/20 border-amber-400/40 text-amber-200'
                          }`}
                        >
                          {item.status}
                        </span>
                      )}
                      {kind !== 'image' && (
                        <span className="px-2 py-0.5 rounded bg-black/70 text-[9.5px] font-mono uppercase text-[#38BDF8] border border-white/10">
                          {ext}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-3 flex-1 flex flex-col justify-between gap-2.5">
                    <div>
                      <div className="text-xs font-semibold text-white truncate">
                        {item.title || item.originalName || item.fileName}
                      </div>
                      <div className="text-[10.5px] text-slate-400 mt-0.5 truncate">
                        {item.uploadedByName || item.uploadedByEmail || item.uploadedBy?.email || 'Workspace user'} ·{' '}
                        {formatBytes(item.sizeBytes)}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/[0.06]">
                      <button
                        type="button"
                        disabled={!mediaUrl}
                        onClick={() => handleCopyUrl(item)}
                        className="text-[11px] text-slate-300 hover:text-white inline-flex items-center gap-1 font-medium disabled:opacity-40"
                      >
                        {copiedId === item.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" />
                            <span className="text-emerald-300">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy URL</span>
                          </>
                        )}
                      </button>

                      {item.canDelete && (
                        <button
                          type="button"
                          disabled={deletingId === item.id}
                          onClick={() => handleDelete(item)}
                          className="text-[11px] text-rose-300 hover:text-rose-200 inline-flex items-center gap-1 font-medium disabled:opacity-50"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>{deletingId === item.id ? 'Deleting...' : 'Delete'}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        {(pagination.totalPages || 1) > 1 && (
          <div className="flex items-center justify-between pt-2 border-t border-white/[0.08] text-xs text-slate-400">
            <span>
              Page {pagination.page} of {pagination.totalPages}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-2.5 py-1 rounded-lg border text-slate-200 disabled:opacity-40 inline-flex items-center gap-1"
                style={{ backgroundColor: theme.cardElevated, borderColor: theme.borderColor }}
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                disabled={page >= (pagination.totalPages || 1)}
                onClick={() => setPage((p) => p + 1)}
                className="px-2.5 py-1 rounded-lg border text-slate-200 disabled:opacity-40 inline-flex items-center gap-1"
                style={{ backgroundColor: theme.cardElevated, borderColor: theme.borderColor }}
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Lightbox / File Preview Modal */}
      {lightboxItem && (() => {
        const previewKind = resolveMediaKind(lightboxItem);
        const previewUrl = getMediaUrl(lightboxItem);
        const previewExt = getFileExtension(lightboxItem);
        return (
          <div
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[9998] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-2xl border overflow-hidden shadow-2xl"
              style={{ backgroundColor: '#0A152B', borderColor: 'rgba(56,189,248,0.35)' }}
            >
              <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-white truncate">
                    {lightboxItem.title || lightboxItem.originalName}
                  </h3>
                  <p className="text-[11px] text-slate-400 truncate">
                    {lightboxItem.folder} · {previewExt} · {formatBytes(lightboxItem.sizeBytes)} · Uploaded by{' '}
                    {lightboxItem.uploadedByName || lightboxItem.uploadedByEmail || lightboxItem.uploadedBy?.email || 'Admin'}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {previewUrl && (
                    <a
                      href={previewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      download={lightboxItem.originalName || lightboxItem.fileName}
                      className="px-3 py-1.5 rounded-lg bg-[#38C6F4] hover:bg-[#56D2FA] text-[#04101E] text-xs font-semibold inline-flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Open / Download</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setLightboxItem(null)}
                    className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="bg-black/60 max-h-[72vh] flex items-center justify-center p-4 overflow-auto">
                {previewKind === 'image' ? (
                  <img
                    src={previewUrl}
                    alt={lightboxItem.altText || lightboxItem.title || lightboxItem.originalName}
                    className="max-h-[64vh] w-auto object-contain rounded-lg"
                  />
                ) : previewKind === 'video' ? (
                  <video
                    src={previewUrl}
                    controls
                    autoPlay
                    className="max-h-[64vh] w-full rounded-lg bg-black"
                  />
                ) : previewKind === 'pdf' && previewUrl ? (
                  <iframe
                    title={lightboxItem.title || lightboxItem.originalName}
                    src={previewUrl}
                    className="w-full h-[64vh] rounded-lg bg-white"
                  />
                ) : (
                  <div className="py-10 px-4 text-center space-y-3">
                    <div
                      className={`w-14 h-14 mx-auto rounded-2xl border flex items-center justify-center ${getKindBadgeStyle(previewKind)}`}
                    >
                      {previewKind === 'sheet' ? (
                        <FileSpreadsheet className="w-7 h-7" />
                      ) : (
                        <FileText className="w-7 h-7" />
                      )}
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-white">
                        {lightboxItem.originalName || lightboxItem.fileName}
                      </p>
                      <p className="text-xs text-slate-400">
                        {previewExt} · {formatBytes(lightboxItem.sizeBytes)}
                      </p>
                    </div>
                    {previewUrl && (
                      <a
                        href={previewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        download={lightboxItem.originalName || lightboxItem.fileName}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-[#38BDF8]" />
                        <span>Open or Download {previewExt} File</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
