import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  FolderOpen,
  Image as ImageIcon,
  RefreshCw,
  Search,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react';
import {
  deleteMediaItem,
  getMediaLibrary,
  uploadMediaFile,
} from '../services/api.js';

const FOLDER_OPTIONS = ['general', 'banners', 'services', 'documents'];

function formatBytes(bytes) {
  const n = Number(bytes);
  if (!Number.isFinite(n) || n <= 0) return '0 B';
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * Shared Media Library panel allowing any authenticated user or admin
 * to upload images (POST /api/media/upload), browse shared/owned media (GET /api/media),
 * copy public URLs, preview full-size, and delete owned items (DELETE /api/media/:id).
 */
export default function MediaLibraryPanel({
  authToken = '',
  theme = {
    cardBg: '#0B1325',
    cardElevated: '#111C35',
    borderColor: 'rgba(255,255,255,0.1)',
    accent: '#38BDF8',
    accentMuted: '#7DD3FC',
    accentDarkText: '#04101E',
  },
  onShowToast,
}) {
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
    const res = await getMediaLibrary(
      { page: targetPage, limit: 24, folder: targetFolder, scope: targetScope },
      resolvedToken
    );
    setLoading(false);

    if (!res.ok) {
      setErrorMsg(res.message || 'Unable to load media library.');
      return;
    }
    setItems(res.data || []);
    setPagination(res.pagination || { page: targetPage, limit: 24, total: (res.data || []).length, totalPages: 1 });
  };

  useEffect(() => {
    loadMedia(page, folderFilter, scopeFilter);
  }, [resolvedToken, page, folderFilter, scopeFilter]);

  useEffect(() => {
    const urls = selectedFiles.map((file) => URL.createObjectURL(file));
    setPreviewUrls(urls);
    return () => {
      urls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [selectedFiles]);

  const handleFilesPicked = (fileList) => {
    const incoming = Array.from(fileList || []).filter((f) => f.type.startsWith('image/'));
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
      setErrorMsg('Select an image file before uploading.');
      return;
    }
    if (!resolvedToken) {
      setErrorMsg('Authentication required to upload images.');
      return;
    }

    setUploading(true);
    setErrorMsg('');
    const res = await uploadMediaFile(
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
      setErrorMsg(res.message || 'Image upload failed.');
      onShowToast?.({
        title: 'Upload Failed',
        body: res.message || 'Could not upload image.',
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
      setItems((prev) => {
        const existingIds = new Set(prev.map((i) => i.id));
        const fresh = uploadedItems.filter((u) => u && !existingIds.has(u.id));
        return [...fresh, ...prev];
      });
    }

    setSelectedFiles([]);
    setTitleInput('');
    setAltTextInput('');
    if (fileInputRef.current) fileInputRef.current.value = '';

    onShowToast?.({
      title: 'Upload Successful',
      body: res.message || 'Image uploaded to media library successfully',
      variant: 'success',
    });

    // Reload gallery from server to sync counts & pagination
    await loadMedia(1, folderFilter, scopeFilter);
    setPage(1);
  };

  const handleDelete = async (item) => {
    if (!item?.id || !resolvedToken) return;
    setDeletingId(item.id);
    const res = await deleteMediaItem(item.id, resolvedToken);
    setDeletingId('');

    if (!res.ok) {
      setErrorMsg(res.message || 'Unable to delete image.');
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
    onShowToast?.({
      title: 'Media Deleted',
      body: `${item.title || item.originalName || 'Image'} removed from library.`,
      variant: 'info',
    });
  };

  const handleCopyUrl = async (item) => {
    if (!item?.publicUrl || typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(item.publicUrl);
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
              Upload images to share across your Infytel workspace and view assets added by team users.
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
            accept="image/*"
            multiple
            onChange={(e) => handleFilesPicked(e.target.files)}
            className="hidden"
          />
          <UploadCloud className="w-7 h-7 mx-auto mb-2" style={{ color: theme.accent }} />
          <p className="text-xs font-semibold text-white">
            Click to choose image(s) or drag &amp; drop here
          </p>
          <p className="text-[11px] text-slate-400 mt-1">
            Supports PNG, JPG, WEBP, GIF, and SVG images
          </p>
        </div>

        {/* Selected File Previews + Metadata Fields */}
        {selectedFiles.length > 0 && (
          <div
            className="rounded-xl border p-4 space-y-3"
            style={{ backgroundColor: theme.cardElevated, borderColor: theme.borderColor }}
          >
            <div className="flex flex-wrap items-center gap-3">
              {selectedFiles.map((file, idx) => (
                <div
                  key={`${file.name}-${idx}`}
                  className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg bg-black/30 border border-white/10"
                >
                  {previewUrls[idx] && (
                    <img
                      src={previewUrls[idx]}
                      alt={file.name}
                      className="w-10 h-10 rounded object-cover shrink-0"
                    />
                  )}
                  <div className="text-left min-w-0 max-w-[180px]">
                    <div className="text-[11px] font-semibold text-white truncate">{file.name}</div>
                    <div className="text-[10px] text-slate-400">{formatBytes(file.size)}</div>
                  </div>
                </div>
              ))}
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

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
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
                  placeholder="Describe the image"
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
              {[
                { key: 'all', label: 'All Uploads' },
                { key: 'mine', label: 'My Uploads' },
              ].map((sc) => {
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
              Upload an image above and it will appear right here in the Media Library.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
            {visibleItems.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border overflow-hidden flex flex-col group"
                style={{ backgroundColor: theme.cardElevated, borderColor: theme.borderColor }}
              >
                <div
                  onClick={() => setLightboxItem(item)}
                  className="relative aspect-[16/10] bg-black/40 overflow-hidden cursor-pointer"
                >
                  <img
                    src={item.publicUrl}
                    alt={item.altText || item.title || item.originalName || 'Uploaded media'}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {item.folder && (
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/70 text-[9.5px] font-mono uppercase text-slate-200 border border-white/10">
                      {item.folder}
                    </span>
                  )}
                </div>

                <div className="p-3 flex-1 flex flex-col justify-between gap-2.5">
                  <div>
                    <div className="text-xs font-semibold text-white truncate">
                      {item.title || item.originalName || item.fileName}
                    </div>
                    <div className="text-[10.5px] text-slate-400 mt-0.5 truncate">
                      {item.uploadedByName || item.uploadedByEmail || 'Workspace user'} ·{' '}
                      {formatBytes(item.sizeBytes)}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/[0.06]">
                    <button
                      type="button"
                      onClick={() => handleCopyUrl(item)}
                      className="text-[11px] text-slate-300 hover:text-white inline-flex items-center gap-1 font-medium"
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
            ))}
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

      {/* Lightbox Image Preview Modal */}
      {lightboxItem && (
        <div
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-[9998] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl rounded-2xl border overflow-hidden shadow-2xl"
            style={{ backgroundColor: '#0A152B', borderColor: 'rgba(56,189,248,0.35)' }}
          >
            <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-white truncate">
                  {lightboxItem.title || lightboxItem.originalName}
                </h3>
                <p className="text-[11px] text-slate-400 truncate">
                  {lightboxItem.folder} · {formatBytes(lightboxItem.sizeBytes)} · Uploaded by{' '}
                  {lightboxItem.uploadedByName || lightboxItem.uploadedByEmail}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-black/60 max-h-[70vh] flex items-center justify-center p-4">
              <img
                src={lightboxItem.publicUrl}
                alt={lightboxItem.altText || lightboxItem.title || lightboxItem.originalName}
                className="max-h-[62vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
