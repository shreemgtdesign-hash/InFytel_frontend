import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Download,
  Edit3,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  Film,
  FolderOpen,
  Image as ImageIcon,
  Layers,
  Play,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Tag,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react';
import {
  deleteAdminGalleryItem,
  getAdminGalleryItemById,
  getPublicGalleryItems,
  updateAdminGalleryItem,
  uploadAdminGalleryFiles,
} from '../services/api.js';
import galleryHeroImg from '../assets/gallery-hero-image.jpg';
import DocumentViewer, {
  formatFileBytes as formatBytes,
  getFileExtension,
  getKindBadgeStyle,
  getMediaUrl as getItemUrl,
  resolveMediaKind as resolveKind,
} from './DocumentViewer.jsx';

const CATEGORY_TABS = [
  { key: 'all', label: 'All Media', icon: Layers },
  { key: 'IMAGE', label: 'Images', icon: ImageIcon },
  { key: 'EVENT_PHOTO', label: 'Event Photos', icon: Sparkles },
  { key: 'VIDEO', label: 'Videos', icon: Film },
  { key: 'REPORT', label: 'Reports & PDFs', icon: FileText },
  { key: 'OTHER', label: 'Other Files', icon: FileSpreadsheet },
];

const UPLOAD_ACCEPT =
  '.jpg,.jpeg,.png,.webp,.gif,.avif,.mp4,.mov,.webm,.avi,.mkv,.pdf,.csv,.txt,.json,.doc,.docx,.xls,.xlsx,.ppt,.pptx,image/*,video/*,application/pdf';

export default function GalleryPage({
  isAdmin = false,
  adminToken = '',
  refreshTrigger = 0,
  onAdminMutation,
  onShowToast,
}) {
  const fileInputRef = useRef(null);

  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 24, total: 0, totalPages: 1 });
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  // Query & Filter State
  const [category, setCategory] = useState('all');
  const [folder, setFolder] = useState('all');
  const [publishedFilter, setPublishedFilter] = useState('all');
  const [searchInput, setSearchInput] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);

  // Admin Upload Studio State
  const [uploadPanelOpen, setUploadPanelOpen] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadMeta, setUploadMeta] = useState({
    category: 'AUTO',
    folder: 'general',
    title: '',
    description: '',
    altText: '',
    eventName: '',
    eventDate: '',
    tags: '',
    isPublished: true,
    displayOrder: 0,
  });

  // Preview Lightbox & Edit Modal State
  const [previewItem, setPreviewItem] = useState(null);
  const [loadingPreview, setLoadingPreview] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [editForm, setEditForm] = useState({
    title: '',
    description: '',
    eventName: '',
    tagsText: '',
    isPublished: true,
    displayOrder: 0,
  });
  const [savingEdit, setSavingEdit] = useState(false);
  const [deletingId, setDeletingId] = useState('');

  const loadGallery = async () => {
    setLoading(true);
    setErrorMsg('');
    const filters = {
      category: isAdmin ? category : 'all',
      folder: isAdmin ? folder : 'all',
      search: isAdmin ? searchTerm : '',
      page,
      limit: isAdmin ? 24 : 100,
      ...(isAdmin && publishedFilter !== 'all' ? { isPublished: publishedFilter } : {}),
    };
    const [listRes, summaryRes] = await Promise.all([
      getPublicGalleryItems(filters, isAdmin ? adminToken : ''),
    ]);
    setLoading(false);

    if (listRes.ok) {
      setItems(listRes.data || []);
      setPagination(
        listRes.pagination || {
          page,
          limit: 24,
          total: (listRes.data || []).length,
          totalPages: 1,
        }
      );
    } else {
      setItems([]);
      if (isAdmin || (listRes.status !== 401 && listRes.status !== 404)) {
        setErrorMsg(listRes.message || 'Unable to load gallery items right now.');
      }
    }

    if (summaryRes?.ok && summaryRes?.data) {
      setSummary(summaryRes.data);
    }
  };

  useEffect(() => {
    loadGallery();
  }, [isAdmin, adminToken, category, folder, publishedFilter, searchTerm, page, refreshTrigger]);

  // Debounce search input cleanly
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchTerm(searchInput.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Lock background scroll while Lightbox or Edit modal is open
  useEffect(() => {
    if (!previewItem && !editingItem) return undefined;
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    const onEsc = (e) => {
      if (e.key === 'Escape') {
        setPreviewItem(null);
        setEditingItem(null);
      }
    };
    document.addEventListener('keydown', onEsc);
    return () => {
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
      document.removeEventListener('keydown', onEsc);
    };
  }, [previewItem, editingItem]);

  const availableFolders = useMemo(() => {
    const set = new Set(['general', 'summit-2026']);
    items.forEach((it) => {
      if (it?.folder) set.add(it.folder);
    });
    return Array.from(set);
  }, [items]);

  const publicCategorySections = useMemo(() => {
    const imageItems = [];
    const videoItems = [];
    const docItems = [];

    items.forEach((item) => {
      const cat = String(item?.category || '').toUpperCase();
      const kind = resolveKind(item);
      if (cat === 'VIDEO' || kind === 'video') {
        videoItems.push(item);
      } else if (cat === 'REPORT' || cat === 'OTHER' || !['image', 'video'].includes(kind)) {
        docItems.push(item);
      } else {
        imageItems.push(item);
      }
    });

    return [
      {
        id: 'images',
        title: 'Images',
        subtitle: 'Visual showcases, event photography, and solution graphics',
        icon: ImageIcon,
        items: imageItems,
      },
      {
        id: 'videos',
        title: 'Videos',
        subtitle: 'Product walkthroughs, keynotes, and recorded highlights',
        icon: Film,
        items: videoItems,
      },
      {
        id: 'documents-reports',
        title: 'Documents and Reports',
        subtitle: 'Whitepapers, presentations, brochures, and PDF reports',
        icon: FileText,
        items: docItems,
      },
    ].filter((section) => section.items.length > 0);
  }, [items]);

  const handleFilesSelected = (fileList) => {
    const valid = Array.from(fileList || []).slice(0, 10);
    if (valid.length === 0) return;
    setSelectedFiles(valid);
    if (!uploadMeta.title && valid.length === 1) {
      setUploadMeta((prev) => ({
        ...prev,
        title: valid[0].name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' '),
      }));
    }
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    if (!isAdmin || !adminToken) return;
    if (selectedFiles.length === 0) {
      onShowToast?.({
        title: 'No Files Selected',
        body: 'Choose 1 to 10 images, videos, or documents to upload.',
        variant: 'error',
      });
      return;
    }

    setUploading(true);
    const res = await uploadAdminGalleryFiles(selectedFiles, uploadMeta, adminToken);
    setUploading(false);

    if (!res.ok) {
      onShowToast?.({
        title: 'Gallery Upload Failed',
        body: res.message || 'Could not upload gallery file(s).',
        variant: 'error',
      });
      return;
    }

    onShowToast?.({
      title: 'Gallery Updated',
      body: res.message || 'File(s) uploaded to gallery successfully.',
      variant: 'success',
    });
    setSelectedFiles([]);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setUploadMeta({
      category: 'AUTO',
      folder: 'general',
      title: '',
      description: '',
      altText: '',
      eventName: '',
      eventDate: '',
      tags: '',
      isPublished: true,
      displayOrder: 0,
    });
    setUploadPanelOpen(false);
    setPage(1);
    onAdminMutation?.();
    await loadGallery();
  };

  const handleOpenPreview = async (item) => {
    setPreviewItem(item);
    if (!item?.id || !isAdmin || !adminToken) return;
    setLoadingPreview(true);
    const res = await getAdminGalleryItemById(item.id, adminToken);
    setLoadingPreview(false);
    if (res.ok && res.data) {
      setPreviewItem(res.data);
      setItems((prev) => prev.map((it) => (it.id === res.data.id ? { ...it, ...res.data } : it)));
    }
  };

  const handleOpenEdit = (item, e) => {
    e?.stopPropagation();
    setEditingItem(item);
    setEditForm({
      title: item.title || '',
      description: item.description || '',
      eventName: item.eventName || '',
      tagsText: Array.isArray(item.tags) ? item.tags.join(', ') : '',
      isPublished: item.isPublished !== false,
      displayOrder: item.displayOrder ?? 0,
    });
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingItem?.id || !adminToken) return;

    setSavingEdit(true);
    const payload = {
      title: editForm.title.trim(),
      description: editForm.description.trim() || null,
      eventName: editForm.eventName.trim() || null,
      tags: editForm.tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      isPublished: Boolean(editForm.isPublished),
      displayOrder: Math.max(0, Math.floor(Number(editForm.displayOrder) || 0)),
    };
    const res = await updateAdminGalleryItem(editingItem.id, payload, adminToken);
    setSavingEdit(false);

    if (!res.ok) {
      onShowToast?.({
        title: 'Update Failed',
        body: res.message || 'Could not update gallery item details.',
        variant: 'error',
      });
      return;
    }

    onShowToast?.({
      title: 'Gallery Item Updated',
      body: `"${payload.title || editingItem.originalName}" updated successfully.`,
      variant: 'success',
    });
    setEditingItem(null);
    onAdminMutation?.();
    await loadGallery();
  };

  const handleDelete = async (item, e) => {
    e?.stopPropagation();
    if (!item?.id || !adminToken) return;
    setDeletingId(item.id);
    const res = await deleteAdminGalleryItem(item.id, adminToken);
    setDeletingId('');

    if (!res.ok) {
      onShowToast?.({
        title: 'Delete Failed',
        body: res.message || 'Could not delete gallery item.',
        variant: 'error',
      });
      return;
    }

    setItems((prev) => prev.filter((it) => it.id !== item.id));
    if (previewItem?.id === item.id) setPreviewItem(null);
    onShowToast?.({
      title: 'Gallery Item Deleted',
      body: res.message || 'Gallery item deleted',
      variant: 'info',
    });
    const summaryRes = await getAdminGallerySummary(adminToken);
    if (summaryRes?.ok && summaryRes?.data) setSummary(summaryRes.data);
    onAdminMutation?.();
  };

  return (
    <div className="w-full min-h-screen bg-[#020610] text-slate-100 select-none">
      {/* 1. Hero Header Section */}
      <section className="relative hero-cyber-bg border-b border-white/[0.06] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Eyebrow, Headline, Description & Admin Action */}
            <div className="lg:col-span-7 max-w-2xl">
              <div
                className="flex items-center gap-2.5 mb-4 animate-hero-fade-down"
                style={{ animationDelay: '60ms' }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#E12C2C] shadow-[0_0_8px_#E12C2C]" />
                <span className="text-[11px] font-semibold text-[#5E8BB6] uppercase tracking-[0.22em] font-mono">
                  GALLERY &amp; RESOURCES
                </span>
              </div>

              <h1
                className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white tracking-[-0.02em] leading-[1.16] mb-4 animate-hero-fade-up"
                style={{ animationDelay: '140ms' }}
              >
                Events, Media &amp;{' '}
                <span className="text-[#18A4E0]">Published Reports.</span>
              </h1>
              <p
                className="text-sm sm:text-[15px] text-slate-300/80 leading-[1.68] max-w-xl animate-hero-fade-up"
                style={{ animationDelay: '220ms' }}
              >
                Explore official event photos, solution videos, downloadable PDF reports, and company publications curated by Infytel.
              </p>

              {isAdmin && (
                <div
                  className="mt-6 flex flex-wrap items-center gap-3 animate-hero-fade-up"
                  style={{ animationDelay: '280ms' }}
                >
                  <button
                    type="button"
                    onClick={() => setUploadPanelOpen((v) => !v)}
                    className="px-5 py-3 rounded-xl bg-[#38C6F4] hover:bg-[#56D2FA] text-[#04101E] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 shadow-[0_8px_24px_rgba(56,198,244,0.28)] active:scale-95 transition-all"
                  >
                    {uploadPanelOpen ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    <span>{uploadPanelOpen ? 'Close Uploader' : 'Upload to Gallery'}</span>
                  </button>
                </div>
              )}
            </div>

            {/* Right Column: Animated Gallery Artwork */}
            <div className="lg:col-span-5 relative flex items-center justify-center min-h-[250px] sm:min-h-[300px]">
              {/* Concentric Orbital Rings & Ambient Glow */}
              <div className="absolute w-[290px] h-[290px] sm:w-[350px] sm:h-[350px] rounded-full border border-amber-400/[0.12] animate-career-orbit-pulse pointer-events-none" />
              <div className="absolute w-[245px] h-[245px] sm:w-[300px] sm:h-[300px] rounded-full border border-dashed border-[#18A4E0]/25 animate-spin-slow pointer-events-none" />
              <div className="absolute w-[220px] h-[220px] sm:w-[270px] sm:h-[270px] rounded-full bg-[#00A3E0]/20 blur-[56px] pointer-events-none" />

              {/* Floating Artwork Frame */}
              <div
                className="relative z-10 w-full max-w-[330px] sm:max-w-[390px] animate-hero-scale-in"
                style={{ animationDelay: '160ms' }}
              >
                <div className="relative animate-service-pedestal-float group">
                  <div className="relative rounded-3xl p-[1px] bg-gradient-to-br from-[#38BDF8]/45 via-white/15 to-[#E12C2C]/35 shadow-[0_24px_60px_rgba(0,163,224,0.24)]">
                    <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#020610]">
                      <img
                        src={galleryHeroImg}
                        alt="Infytel Gallery Media, Videos & Reports"
                        className="w-full h-full object-cover scale-[1.03] group-hover:scale-108 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#020610]/55 via-transparent to-[#38BDF8]/10 pointer-events-none" />
                    </div>
                  </div>

                  {/* Floating Category HUD Badges */}
                  <div
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#071124]/90 border border-[#38BDF8]/35 backdrop-blur-md text-[11px] font-semibold text-white shadow-lg absolute -top-3 -left-4 animate-hud-tl"
                  >
                    <ImageIcon className="w-3.5 h-3.5 text-[#38BDF8]" />
                    <span>Images</span>
                  </div>

                  <div
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#071124]/90 border border-purple-400/35 backdrop-blur-md text-[11px] font-semibold text-white shadow-lg absolute -top-3 -right-3 animate-hud-tr"
                  >
                    <Film className="w-3.5 h-3.5 text-purple-300" />
                    <span>Videos</span>
                  </div>

                  <div
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#071124]/90 border border-rose-400/35 backdrop-blur-md text-[11px] font-semibold text-white shadow-lg absolute -bottom-3 right-4 animate-hud-br"
                  >
                    <FileText className="w-3.5 h-3.5 text-rose-300" />
                    <span>Reports &amp; Docs</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Admin Gallery Category Summary Strip */}
          {isAdmin && summary && (
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
              <button
                type="button"
                onClick={() => {
                  setCategory('all');
                  setPage(1);
                }}
                className="rounded-xl bg-[#0B1325]/95 border border-white/[0.08] hover:border-[#38BDF8]/40 px-3.5 py-2.5 text-left transition-colors"
              >
                <div className="text-[10px] font-mono uppercase text-slate-400">Total Files</div>
                <div className="text-lg font-extrabold text-white mt-0.5">{summary.totalItems ?? 0}</div>
              </button>
              <div className="rounded-xl bg-[#0B1325]/95 border border-white/[0.08] px-3.5 py-2.5">
                <div className="text-[10px] font-mono uppercase text-slate-400">Total Size</div>
                <div className="text-lg font-extrabold text-[#38BDF8] mt-0.5">
                  {formatBytes(summary.totalBytes)}
                </div>
              </div>
              {['IMAGE', 'EVENT_PHOTO', 'VIDEO', 'REPORT', 'OTHER'].map((catKey) => {
                const stat = summary.byCategory?.[catKey] || { count: 0, totalBytes: 0 };
                const active = category === catKey;
                return (
                  <button
                    key={catKey}
                    type="button"
                    onClick={() => {
                      setCategory(catKey);
                      setPage(1);
                    }}
                    className={`rounded-xl bg-[#0B1325]/95 border px-3.5 py-2.5 text-left transition-colors ${
                      active ? 'border-[#38BDF8]' : 'border-white/[0.08] hover:border-white/25'
                    }`}
                  >
                    <div className="text-[10px] font-mono uppercase text-slate-400 truncate">
                      {catKey.replace('_', ' ')}
                    </div>
                    <div className="text-base font-bold text-white mt-0.5">
                      {stat.count}{' '}
                      <span className="text-[10px] font-normal text-slate-400">
                        ({formatBytes(stat.totalBytes)})
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Admin Upload Form Drawer */}
          {isAdmin && uploadPanelOpen && (
            <form
              onSubmit={handleUploadSubmit}
              className="mt-8 rounded-2xl bg-[#0B1325] border border-[#38BDF8]/35 p-5 sm:p-6 shadow-2xl space-y-5"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#38BDF8]">
                    ADMIN GALLERY UPLOAD
                  </span>
                  <h2 className="text-lg font-bold text-white mt-0.5">
                    Upload Images, Event Photos, Videos or Reports
                  </h2>
                </div>
                <span className="text-[11px] text-slate-400 font-mono">
                  Up to 10 files · Max 50 MB each
                </span>
              </div>

              {/* Dropzone */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragActive(false);
                  handleFilesSelected(e.dataTransfer.files);
                }}
                onClick={() => fileInputRef.current?.click()}
                className={`rounded-xl border-2 border-dashed p-6 text-center cursor-pointer transition-all ${
                  dragActive
                    ? 'bg-[#102446] border-[#38BDF8]'
                    : 'bg-[#070E1E] border-white/15 hover:border-[#38BDF8]/60'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept={UPLOAD_ACCEPT}
                  onChange={(e) => handleFilesSelected(e.target.files)}
                  className="hidden"
                />
                <UploadCloud className="w-8 h-8 mx-auto mb-2 text-[#38BDF8]" />
                <p className="text-xs sm:text-sm font-semibold text-white">
                  Drop files here or click to browse
                </p>
                <p className="text-[11px] text-slate-400 mt-1">
                  JPG, PNG, WebP, GIF, AVIF · MP4, MOV, WebM, AVI, MKV · PDF, CSV, TXT, JSON, DOC/X, XLS/X, PPT/X
                </p>
              </div>

              {selectedFiles.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {selectedFiles.map((f, idx) => (
                    <span
                      key={`${f.name}-${idx}`}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#11203E] border border-white/10 text-xs text-slate-200"
                    >
                      <span className="truncate max-w-[180px]">{f.name}</span>
                      <span className="text-[10px] text-slate-400">{formatBytes(f.size)}</span>
                    </span>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedFiles([]);
                      if (fileInputRef.current) fileInputRef.current.value = '';
                    }}
                    className="text-xs text-rose-300 hover:underline px-2"
                  >
                    Clear files
                  </button>
                </div>
              )}

              {/* Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-xs">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                    Category
                  </label>
                  <select
                    value={uploadMeta.category}
                    onChange={(e) => setUploadMeta((p) => ({ ...p, category: e.target.value }))}
                    className="w-full rounded-xl bg-[#070E1E] border border-white/15 px-3 py-2 text-white outline-none"
                  >
                    <option value="AUTO">Auto-detect</option>
                    <option value="IMAGE">IMAGE</option>
                    <option value="EVENT_PHOTO">EVENT_PHOTO</option>
                    <option value="VIDEO">VIDEO</option>
                    <option value="REPORT">REPORT</option>
                    <option value="OTHER">OTHER</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                    Folder
                  </label>
                  <input
                    type="text"
                    value={uploadMeta.folder}
                    onChange={(e) => setUploadMeta((p) => ({ ...p, folder: e.target.value }))}
                    placeholder="general"
                    className="w-full rounded-xl bg-[#070E1E] border border-white/15 px-3 py-2 text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                    Title (optional)
                  </label>
                  <input
                    type="text"
                    value={uploadMeta.title}
                    onChange={(e) => setUploadMeta((p) => ({ ...p, title: e.target.value }))}
                    placeholder="Infytel Annual Report"
                    className="w-full rounded-xl bg-[#070E1E] border border-white/15 px-3 py-2 text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={uploadMeta.displayOrder}
                    onChange={(e) => setUploadMeta((p) => ({ ...p, displayOrder: e.target.value }))}
                    className="w-full rounded-xl bg-[#070E1E] border border-white/15 px-3 py-2 text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                    Event Name (optional)
                  </label>
                  <input
                    type="text"
                    value={uploadMeta.eventName}
                    onChange={(e) => setUploadMeta((p) => ({ ...p, eventName: e.target.value }))}
                    placeholder="Infytel Summit 2026"
                    className="w-full rounded-xl bg-[#070E1E] border border-white/15 px-3 py-2 text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                    Event Date (optional)
                  </label>
                  <input
                    type="date"
                    value={uploadMeta.eventDate}
                    onChange={(e) => setUploadMeta((p) => ({ ...p, eventDate: e.target.value }))}
                    className="w-full rounded-xl bg-[#070E1E] border border-white/15 px-3 py-2 text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                    Tags (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={uploadMeta.tags}
                    onChange={(e) => setUploadMeta((p) => ({ ...p, tags: e.target.value }))}
                    placeholder="summit,keynote"
                    className="w-full rounded-xl bg-[#070E1E] border border-white/15 px-3 py-2 text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                    Alt Text (optional)
                  </label>
                  <input
                    type="text"
                    value={uploadMeta.altText}
                    onChange={(e) => setUploadMeta((p) => ({ ...p, altText: e.target.value }))}
                    placeholder="Accessibility description"
                    className="w-full rounded-xl bg-[#070E1E] border border-white/15 px-3 py-2 text-white outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
                <div className="sm:col-span-8">
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                    Description (optional)
                  </label>
                  <input
                    type="text"
                    value={uploadMeta.description}
                    onChange={(e) => setUploadMeta((p) => ({ ...p, description: e.target.value }))}
                    placeholder="Brief description shown in the public gallery"
                    className="w-full rounded-xl bg-[#070E1E] border border-white/15 px-3 py-2 text-xs text-white outline-none"
                  />
                </div>

                <label className="sm:col-span-4 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#070E1E] border border-white/10 cursor-pointer text-xs text-slate-200">
                  <input
                    type="checkbox"
                    checked={uploadMeta.isPublished}
                    onChange={(e) => setUploadMeta((p) => ({ ...p, isPublished: e.target.checked }))}
                    className="accent-[#38BDF8] w-4 h-4"
                  />
                  <span>Publish on public website</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setUploadPanelOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploading || selectedFiles.length === 0}
                  className="px-5 py-2.5 rounded-xl bg-[#38C6F4] hover:bg-[#56D2FA] text-[#04101E] text-xs font-semibold inline-flex items-center gap-2 disabled:opacity-50"
                >
                  <UploadCloud className="w-4 h-4" />
                  <span>{uploading ? 'Uploading...' : 'Upload to Gallery'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* 2. Category Filters (Admin Only) & Content Grid */}
      <section className="relative w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#020610]">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 55% 45% at 88% 12%, rgba(12, 34, 70, 0.35) 0%, transparent 72%)',
          }}
        />
        <div className="max-w-7xl mx-auto space-y-10 relative z-10">
        {isAdmin && (
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2">
              {CATEGORY_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = category === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => {
                      setCategory(tab.key);
                      setPage(1);
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 border transition-all ${
                      active
                        ? 'bg-[#38C6F4] text-[#04101E] border-[#38C6F4] shadow-[0_6px_20px_rgba(56,198,244,0.28)]'
                        : 'bg-[#0B1325]/90 border-white/10 text-slate-300 hover:text-white hover:border-white/25'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Search, Folder, Published Filter & Refresh */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0B1325] border border-white/10 text-xs">
                <FolderOpen className="w-3.5 h-3.5 text-[#38BDF8]" />
                <select
                  value={folder}
                  onChange={(e) => {
                    setFolder(e.target.value);
                    setPage(1);
                  }}
                  className="bg-transparent text-xs text-white outline-none cursor-pointer"
                >
                  <option value="all" className="bg-[#0B1325]">
                    All folders
                  </option>
                  {availableFolders.map((f) => (
                    <option key={f} value={f} className="bg-[#0B1325]">
                      {f}
                    </option>
                  ))}
                </select>
              </div>

              <select
                value={publishedFilter}
                onChange={(e) => {
                  setPublishedFilter(e.target.value);
                  setPage(1);
                }}
                className="px-3 py-2 rounded-xl bg-[#0B1325] border border-white/10 text-xs text-white outline-none cursor-pointer"
              >
                <option value="all">All Status</option>
                <option value="true">Published Only</option>
                <option value="false">Drafts Only</option>
              </select>

              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#0B1325] border border-white/10 w-56">
                <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search title, event, tag..."
                  className="w-full bg-transparent text-xs text-white placeholder-slate-500 outline-none"
                />
              </div>

              <button
                type="button"
                onClick={loadGallery}
                title="Refresh gallery"
                className="p-2.5 rounded-xl bg-[#0B1325] border border-white/10 text-slate-300 hover:text-white transition-colors"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>
        )}

        {errorMsg && (
          <div className="rounded-xl bg-[#0B1325] border border-white/10 px-5 py-4 text-xs text-slate-300">
            {errorMsg}
          </div>
        )}

        {/* Cards Grid (Admin Flat Grid vs. Public Category-Grouped Sections) */}
        {(() => {
          const renderGalleryCard = (item) => {
            const kind = resolveKind(item);
            const mediaUrl = getItemUrl(item);
            const ext = getFileExtension(item);
            return (
              <div
                key={item.id}
                onClick={() => handleOpenPreview(item)}
                className="rounded-2xl bg-[#0B1325]/95 border border-white/[0.09] hover:border-[#38BDF8]/45 overflow-hidden flex flex-col cursor-pointer transition-all group shadow-xl"
              >
                {/* Visual Preview Area */}
                <div className="relative aspect-[16/10] bg-[#060C18] overflow-hidden flex items-center justify-center">
                  {kind === 'image' && mediaUrl ? (
                    <img
                      src={mediaUrl}
                      alt={item.altText || item.title || item.originalName}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : kind === 'video' ? (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0A1730] to-[#060D1D] gap-2">
                      <div className="w-12 h-12 rounded-full bg-[#38C6F4]/20 border border-[#38BDF8]/50 flex items-center justify-center text-[#38BDF8] group-hover:scale-110 transition-transform">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </div>
                      <span className="text-[11px] font-mono text-slate-300 uppercase">
                        Video · {ext}
                      </span>
                    </div>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0D1A33] to-[#070E1E] gap-2 px-4">
                      <div
                        className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${getKindBadgeStyle(kind)}`}
                      >
                        {kind === 'sheet' ? (
                          <FileSpreadsheet className="w-6 h-6" />
                        ) : (
                          <FileText className="w-6 h-6" />
                        )}
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono font-bold text-white">
                        {ext} · {formatBytes(item.sizeBytes)}
                      </span>
                    </div>
                  )}

                  {/* Top Left Category Pill */}
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/75 border border-white/10 text-[10px] font-mono uppercase text-[#38BDF8]">
                    {(item.category || 'IMAGE').replace('_', ' ')}
                  </span>

                  {/* Draft indicator for Admin */}
                  {isAdmin && item.isPublished === false && (
                    <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-[10px] font-mono uppercase text-amber-300">
                      Draft
                    </span>
                  )}
                </div>

                {/* Card Details */}
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-white line-clamp-1 group-hover:text-[#38BDF8] transition-colors">
                      {item.title || item.originalName || item.fileName}
                    </h3>
                    {item.description && (
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    )}

                    <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[10.5px] text-slate-400">
                      {item.eventName && (
                        <span className="inline-flex items-center gap-1 text-slate-300">
                          <Calendar className="w-3 h-3 text-[#38BDF8]" />
                          {item.eventName}
                        </span>
                      )}
                      {item.folder && (
                        <span className="inline-flex items-center gap-1">
                          <FolderOpen className="w-3 h-3" />
                          {item.folder}
                        </span>
                      )}
                    </div>

                    {Array.isArray(item.tags) && item.tags.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {item.tags.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[9.5px] text-slate-300"
                          >
                            <Tag className="w-2.5 h-2.5 text-[#38BDF8]" />
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Footer Actions */}
                  <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between gap-2 text-[11px]">
                    <span className="text-[#38BDF8] font-semibold inline-flex items-center gap-1">
                      <span>{kind === 'image' || kind === 'video' ? 'Preview' : 'View Document'}</span>
                      <ExternalLink className="w-3 h-3" />
                    </span>

                    {isAdmin ? (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => handleOpenEdit(item, e)}
                          className="px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 inline-flex items-center gap-1"
                        >
                          <Edit3 className="w-3 h-3 text-[#38BDF8]" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          disabled={deletingId === item.id}
                          onClick={(e) => handleDelete(item, e)}
                          className="px-2 py-1 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 inline-flex items-center gap-1 disabled:opacity-50"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>{deletingId === item.id ? '...' : 'Delete'}</span>
                        </button>
                      </div>
                    ) : (
                      <span className="text-slate-400 font-mono">{formatBytes(item.sizeBytes)}</span>
                    )}
                  </div>
                </div>
              </div>
            );
          };

          if (loading && items.length === 0) {
            return (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-72 rounded-2xl bg-[#0B1325]/80 border border-white/[0.06] animate-pulse"
                  />
                ))}
              </div>
            );
          }

          if (items.length === 0) {
            return (
              <div className="rounded-2xl bg-[#0B1325]/90 border border-white/[0.08] py-16 px-6 text-center space-y-2">
                <ImageIcon className="w-10 h-10 mx-auto text-slate-500" />
                <h3 className="text-base font-bold text-white">No gallery items found</h3>
                <p className="text-xs text-slate-400 max-w-md mx-auto">
                  {isAdmin
                    ? 'Click "Upload to Gallery" above to add images, event photos, videos, or PDF reports.'
                    : 'Check back soon for new photos, videos, and published reports from Infytel.'}
                </p>
              </div>
            );
          }

          if (isAdmin) {
            return (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {items.map((item) => renderGalleryCard(item))}
              </div>
            );
          }

          return (
            <div className="space-y-12">
              {publicCategorySections.map((section) => {
                const SectionIcon = section.icon;
                return (
                  <div key={section.id} className="space-y-5">
                    <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/[0.08]">
                      <div className="flex items-center gap-3">
                        <div className="w-1.5 h-8 rounded-full bg-gradient-to-b from-[#38C6F4] to-[#E12C2C] shrink-0" />
                        <div className="w-9 h-9 rounded-xl bg-[#38C6F4]/12 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8] shrink-0">
                          <SectionIcon className="w-4 h-4" />
                        </div>
                        <div>
                          <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                            {section.title}
                          </h2>
                          <p className="text-xs text-slate-400">{section.subtitle}</p>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-[#0B1325] border border-white/10 text-[11px] font-mono text-slate-300 shrink-0">
                        {section.items.length} {section.items.length === 1 ? 'item' : 'items'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                      {section.items.map((item) => renderGalleryCard(item))}
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })()}

        {/* Pagination */}
        {(pagination.totalPages || 1) > 1 && (
          <div className="flex items-center justify-between pt-4 border-t border-white/[0.08] text-xs text-slate-400">
            <span>
              Page {pagination.page} of {pagination.totalPages} ({pagination.total} total)
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-3 py-1.5 rounded-xl bg-[#0B1325] border border-white/10 text-slate-200 disabled:opacity-40 inline-flex items-center gap-1"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                disabled={page >= (pagination.totalPages || 1)}
                onClick={() => setPage((p) => p + 1)}
                className="px-3 py-1.5 rounded-xl bg-[#0B1325] border border-white/10 text-slate-200 disabled:opacity-40 inline-flex items-center gap-1"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
        </div>
      </section>

      {/* Lightbox / Document Viewer Modal */}
      {previewItem && (
        <div
          onClick={() => setPreviewItem(null)}
          className="fixed inset-0 z-[9998] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl max-h-[92vh] flex flex-col rounded-2xl bg-[#0A152B] border border-[#38BDF8]/35 shadow-2xl overflow-hidden"
          >
            <div className="px-5 py-3.5 bg-[#0F203E] border-b border-white/10 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-bold text-white truncate">
                  {previewItem.title || previewItem.originalName}
                </h3>
                <p className="text-[11px] text-slate-300 truncate">
                  {(previewItem.category || 'IMAGE').replace('_', ' ')} · {getFileExtension(previewItem)} ·{' '}
                  {formatBytes(previewItem.sizeBytes)}
                  {previewItem.eventName ? ` · ${previewItem.eventName}` : ''}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {getItemUrl(previewItem) && (
                  <a
                    href={getItemUrl(previewItem)}
                    target="_blank"
                    rel="noopener noreferrer"
                    download={previewItem.originalName || previewItem.fileName}
                    className="px-3 py-1.5 rounded-lg bg-[#38C6F4] hover:bg-[#56D2FA] text-[#04101E] text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-[#050A14] overflow-auto overscroll-contain p-4 flex items-center justify-center min-h-[340px]">
              {loadingPreview && !getItemUrl(previewItem) ? (
                <span className="text-xs text-slate-400">Loading file URL...</span>
              ) : (
                <DocumentViewer item={previewItem} url={getItemUrl(previewItem)} />
              )}
            </div>
          </div>
        </div>
      )}

      {/* Admin Edit Metadata Modal */}
      {isAdmin && editingItem && (
        <div
          onClick={() => setEditingItem(null)}
          className="fixed inset-0 z-[9998] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-[#0A152B] border border-[#38BDF8]/35 p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#38BDF8]">
                  EDIT GALLERY ITEM
                </span>
                <h3 className="text-lg font-bold text-white truncate max-w-sm">
                  {editingItem.title || editingItem.originalName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">Title</label>
                <input
                  type="text"
                  value={editForm.title}
                  onChange={(e) => setEditForm((p) => ({ ...p, title: e.target.value }))}
                  className="w-full rounded-xl bg-[#070E1E] border border-white/15 px-3 py-2 text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={editForm.description}
                  onChange={(e) => setEditForm((p) => ({ ...p, description: e.target.value }))}
                  className="w-full rounded-xl bg-[#070E1E] border border-white/15 p-3 text-white outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                    Event Name
                  </label>
                  <input
                    type="text"
                    value={editForm.eventName}
                    onChange={(e) => setEditForm((p) => ({ ...p, eventName: e.target.value }))}
                    className="w-full rounded-xl bg-[#070E1E] border border-white/15 px-3 py-2 text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={editForm.displayOrder}
                    onChange={(e) => setEditForm((p) => ({ ...p, displayOrder: e.target.value }))}
                    className="w-full rounded-xl bg-[#070E1E] border border-white/15 px-3 py-2 text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  Tags (comma-separated)
                </label>
                <input
                  type="text"
                  value={editForm.tagsText}
                  onChange={(e) => setEditForm((p) => ({ ...p, tagsText: e.target.value }))}
                  className="w-full rounded-xl bg-[#070E1E] border border-white/15 px-3 py-2 text-white outline-none"
                />
              </div>

              <label className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#070E1E] border border-white/10 cursor-pointer text-xs text-slate-200">
                <input
                  type="checkbox"
                  checked={editForm.isPublished}
                  onChange={(e) => setEditForm((p) => ({ ...p, isPublished: e.target.checked }))}
                  className="accent-[#38BDF8] w-4 h-4"
                />
                <span>Published on website Gallery</span>
              </label>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingEdit}
                  className="px-5 py-2 rounded-xl bg-[#38C6F4] hover:bg-[#56D2FA] text-[#04101E] font-semibold disabled:opacity-50"
                >
                  {savingEdit ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
