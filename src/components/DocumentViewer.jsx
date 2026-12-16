import React, { useEffect, useMemo, useState } from 'react';
import {
  Download,
  ExternalLink,
  Eye,
  FileSpreadsheet,
  FileText,
  Loader2,
  RefreshCw,
} from 'lucide-react';

export function formatFileBytes(bytes) {
  const n = Number(bytes);
  if (!Number.isFinite(n) || n <= 0) return '0 B';
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MB`;
}

export function getMediaUrl(item) {
  return item?.fileUrl || item?.publicUrl || item?.url || '';
}

export function getFileExtension(itemOrFile) {
  const name =
    itemOrFile?.originalName ||
    itemOrFile?.fileName ||
    itemOrFile?.name ||
    getMediaUrl(itemOrFile).split('?')[0] ||
    '';
  const match = String(name).match(/\.([a-z0-9]+)$/i);
  if (match) return match[1].toUpperCase();
  const mime = String(itemOrFile?.mimeType || itemOrFile?.type || '');
  if (mime.includes('/')) return mime.split('/')[1].split('+')[0].toUpperCase();
  return 'FILE';
}

export function resolveMediaKind(itemOrFile) {
  const cat = String(itemOrFile?.category || '').toUpperCase();
  const mime = String(itemOrFile?.mimeType || itemOrFile?.type || '').toLowerCase();
  const name = String(
    itemOrFile?.originalName ||
      itemOrFile?.fileName ||
      itemOrFile?.name ||
      getMediaUrl(itemOrFile).split('?')[0] ||
      ''
  ).toLowerCase();

  if (mime.startsWith('video/') || cat === 'VIDEO' || /\.(mp4|mov|webm|avi|mkv|m4v)$/i.test(name)) {
    return 'video';
  }
  if (
    mime.startsWith('image/') ||
    cat === 'IMAGE' ||
    cat === 'EVENT_PHOTO' ||
    /\.(png|jpe?g|webp|gif|svg|avif|bmp|ico)$/i.test(name)
  ) {
    return 'image';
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
  if (
    mime.startsWith('text/') ||
    mime === 'application/json' ||
    /\.(txt|json|md|log)$/i.test(name)
  ) {
    return 'text';
  }
  return 'other';
}

export function getKindBadgeStyle(kind) {
  if (kind === 'pdf') return 'bg-rose-500/15 border-rose-400/35 text-rose-300';
  if (kind === 'ppt') return 'bg-amber-500/15 border-amber-400/35 text-amber-300';
  if (kind === 'doc') return 'bg-blue-500/15 border-blue-400/35 text-blue-300';
  if (kind === 'sheet') return 'bg-emerald-500/15 border-emerald-400/35 text-emerald-300';
  if (kind === 'video') return 'bg-purple-500/15 border-purple-400/35 text-purple-300';
  return 'bg-[#38BDF8]/15 border-[#38BDF8]/35 text-[#38BDF8]';
}

function isOfficeKind(kind, ext) {
  return (
    kind === 'ppt' ||
    kind === 'doc' ||
    (kind === 'sheet' && ext !== 'CSV') ||
    ['PPT', 'PPTX', 'DOC', 'DOCX', 'XLS', 'XLSX', 'ODP', 'ODT', 'ODS'].includes(ext)
  );
}

function isPlainTextKind(kind, ext) {
  return kind === 'text' || ['CSV', 'TXT', 'JSON', 'MD', 'LOG'].includes(ext);
}

/**
 * Interactive previewer for images, videos, PDFs, Office files (PPT/PPTX, DOC/DOCX, XLS/XLSX),
 * and text/CSV/JSON reports. Uses Office Online Embed and Google Docs Viewer for browser-safe
 * inline slide/document reading alongside native PDF and text previews.
 */
export default function DocumentViewer({ item, url: urlProp }) {
  const fileUrl = urlProp || getMediaUrl(item);
  const kind = resolveMediaKind(item);
  const ext = getFileExtension(item);
  const isOffice = isOfficeKind(kind, ext);
  const isText = isPlainTextKind(kind, ext);

  const defaultMode = useMemo(() => {
    if (kind === 'pdf') return 'native';
    if (isOffice) return 'office';
    if (isText) return 'text';
    return 'google';
  }, [kind, isOffice, isText]);

  const [viewerMode, setViewerMode] = useState(defaultMode);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [textState, setTextState] = useState({ loading: false, content: '', error: '' });

  useEffect(() => {
    setViewerMode(defaultMode);
    setReloadNonce(0);
  }, [fileUrl, defaultMode]);

  useEffect(() => {
    let cancelled = false;
    if (!fileUrl || !isText || viewerMode !== 'text') return undefined;

    setTextState({ loading: true, content: '', error: '' });
    fetch(fileUrl)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then((raw) => {
        if (cancelled) return;
        let formatted = raw;
        if (ext === 'JSON') {
          try {
            formatted = JSON.stringify(JSON.parse(raw), null, 2);
          } catch (_) {
            formatted = raw;
          }
        }
        setTextState({ loading: false, content: formatted, error: '' });
      })
      .catch(() => {
        if (!cancelled) {
          setTextState({
            loading: false,
            content: '',
            error: 'Direct inline text preview could not load. Try Google Viewer or Open / Download.',
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [fileUrl, isText, viewerMode, ext, reloadNonce]);

  if (!fileUrl) {
    return (
      <div className="py-12 text-center text-xs text-slate-400">
        File URL is unavailable for preview.
      </div>
    );
  }

  if (kind === 'image') {
    return (
      <img
        src={fileUrl}
        alt={item?.altText || item?.title || item?.originalName || 'Media preview'}
        className="max-h-[68vh] w-auto object-contain rounded-lg"
      />
    );
  }

  if (kind === 'video') {
    return (
      <video
        src={fileUrl}
        controls
        autoPlay
        className="max-h-[68vh] w-full rounded-lg bg-black"
      />
    );
  }

  const officeEmbedUrl = `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(fileUrl)}`;
  const googleEmbedUrl = `https://docs.google.com/gview?url=${encodeURIComponent(fileUrl)}&embedded=true`;
  const nativePdfUrl = fileUrl.includes('#') ? fileUrl : `${fileUrl}#toolbar=1&navpanes=0&view=FitH`;

  const modeTabs = isOffice
    ? [
        { key: 'office', label: 'Office Viewer' },
        { key: 'google', label: 'Google Docs Viewer' },
      ]
    : kind === 'pdf'
      ? [
          { key: 'native', label: 'Built-in PDF' },
          { key: 'google', label: 'Google Docs Viewer' },
        ]
      : isText
        ? [
            { key: 'text', label: 'Inline Reader' },
            { key: 'google', label: 'Google Docs Viewer' },
          ]
        : [{ key: 'google', label: 'Document Viewer' }];

  const activeIframeSrc =
    viewerMode === 'office'
      ? officeEmbedUrl
      : viewerMode === 'native'
        ? nativePdfUrl
        : googleEmbedUrl;

  return (
    <div className="w-full flex flex-col gap-3">
      {/* Document Viewer Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#0B152A] border border-white/10">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 text-[10.5px] font-mono uppercase text-slate-400 mr-1.5">
            <Eye className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>{ext} Viewer</span>
          </span>
          {modeTabs.map((tab) => {
            const active = viewerMode === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setViewerMode(tab.key)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                  active
                    ? 'bg-[#38C6F4] text-[#04101E]'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setReloadNonce((n) => n + 1)}
            title="Reload document preview"
            className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-[11px] inline-flex items-center gap-1"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Reload</span>
          </button>
          <a
            href={fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-[11px] font-medium inline-flex items-center gap-1"
          >
            <ExternalLink className="w-3 h-3 text-[#38BDF8]" />
            <span>New Tab</span>
          </a>
        </div>
      </div>

      {/* Rendered Document Content */}
      {viewerMode === 'text' && isText ? (
        <div className="w-full h-[64vh] rounded-xl bg-[#071022] border border-white/10 overflow-auto p-4 text-left">
          {textState.loading ? (
            <div className="h-full flex items-center justify-center gap-2 text-xs text-slate-400">
              <Loader2 className="w-4 h-4 animate-spin text-[#38BDF8]" />
              <span>Loading {ext} document...</span>
            </div>
          ) : textState.error ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-3 px-4">
              {kind === 'sheet' ? (
                <FileSpreadsheet className="w-10 h-10 text-emerald-300" />
              ) : (
                <FileText className="w-10 h-10 text-[#38BDF8]" />
              )}
              <p className="text-xs text-slate-300 max-w-md">{textState.error}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setViewerMode('google')}
                  className="px-3 py-1.5 rounded-lg bg-[#38C6F4] text-[#04101E] text-xs font-semibold"
                >
                  Try Google Docs Viewer
                </button>
                <a
                  href={fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download={item?.originalName || item?.fileName}
                  className="px-3 py-1.5 rounded-lg bg-white/10 text-white text-xs font-semibold inline-flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
              </div>
            </div>
          ) : (
            <pre className="text-xs font-mono text-slate-200 whitespace-pre-wrap break-words leading-relaxed">
              {textState.content}
            </pre>
          )}
        </div>
      ) : (
        <div className="relative w-full h-[65vh] rounded-xl overflow-hidden bg-white border border-white/15">
          <iframe
            key={`${viewerMode}-${reloadNonce}-${fileUrl}`}
            title={item?.title || item?.originalName || `${ext} Document Viewer`}
            src={activeIframeSrc}
            className="w-full h-full border-0 bg-white"
            allowFullScreen
          />
        </div>
      )}

      {isOffice && (
        <p className="text-[11px] text-slate-400 text-center">
          Viewing via {viewerMode === 'office' ? 'Microsoft Office Online' : 'Google Docs'} embed. If the preview is blank, switch the viewer mode above or click New Tab / Open &amp; Download.
        </p>
      )}
    </div>
  );
}
