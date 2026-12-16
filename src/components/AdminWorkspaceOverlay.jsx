import React, { useEffect, useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Edit3,
  Eye,
  Image as ImageIcon,
  LogOut,
  PieChart,
  RefreshCw,
  ShieldCheck,
  Target,
  X,
  XCircle,
} from 'lucide-react';
import {
  DEFAULT_ADMIN_VISION_MISSION,
  adminLogout,
  approveAdminHomeChange,
  getAdminHomeChanges,
  getAdminHomeSection,
  rejectAdminHomeChange,
  updateAdminHomeSection,
} from '../services/api.js';
import { unregisterCurrentFcmToken } from '../services/firebaseNotifications.js';
import NotificationBell from './NotificationBell.jsx';
import MediaLibraryPanel from './MediaLibraryPanel.jsx';

function formatDiffValue(val) {
  if (val === null || val === undefined || val === '') return '—';
  if (typeof val === 'boolean') return val ? 'true' : 'false';
  if (Array.isArray(val)) {
    if (val.length === 0) return '—';
    if (val.every((el) => el === null || typeof el !== 'object')) {
      return val.join(', ');
    }
    return JSON.stringify(val, null, 2);
  }
  if (typeof val === 'object') {
    const entries = Object.entries(val);
    if (entries.length === 0) return '—';
    return JSON.stringify(val, null, 2);
  }
  return String(val);
}

function getGalleryPreviewFromChange(item) {
  const nv = item?.newValues && typeof item.newValues === 'object' ? item.newValues : {};
  const ov = item?.oldValues && typeof item.oldValues === 'object' ? item.oldValues : {};
  const firstItem = Array.isArray(nv.items) && nv.items[0] ? nv.items[0] : {};
  const merged = { ...item, ...ov, ...nv, ...firstItem };
  const url = merged.publicUrl || merged.fileUrl || merged.url || '';
  const mime = String(merged.mimeType || '').toLowerCase();
  const cat = String(merged.category || '').toUpperCase();
  const isImage =
    mime.startsWith('image/') ||
    ((cat === 'IMAGE' || cat === 'EVENT_PHOTO') && Boolean(url));
  const title = merged.title || merged.originalName || merged.fileName || '';
  const isGalleryTarget =
    Boolean(item?.isGalleryRequest) ||
    String(item?.targetModel || '').toLowerCase().includes('gallery') ||
    Boolean(url || merged.originalName || merged.fileName);

  if (!isGalleryTarget) return null;
  return {
    url,
    isImage,
    title,
    category: cat || (mime.startsWith('video/') ? 'VIDEO' : mime === 'application/pdf' ? 'REPORT' : 'GALLERY'),
    folder: merged.folder || '',
    mimeType: merged.mimeType || '',
  };
}

function StatusBadge({ status }) {
  const styles = {
    PENDING: 'bg-amber-400/15 text-amber-300 border-amber-400/30',
    APPROVED: 'bg-emerald-400/15 text-emerald-300 border-emerald-400/30',
    REJECTED: 'bg-rose-400/15 text-rose-300 border-rose-400/30',
  };
  return (
    <span
      className={`px-2 py-0.5 rounded-full border text-[10px] font-mono font-semibold uppercase ${
        styles[status] || styles.PENDING
      }`}
    >
      {status}
    </span>
  );
}

export default function AdminWorkspaceOverlay({
  adminSession,
  editorOpen,
  setEditorOpen,
  editorTab = 'vision-mission',
  setEditorTab,
  reviewOpen,
  setReviewOpen,
  focusChangeId = '',
  onClearFocusChange,
  changes,
  onChangesUpdated,
  onApprovedRefreshHome,
  onAdminLogout,
  onShowToast,
  notificationProps = {},
}) {
  const admin = adminSession?.admin;
  const token = adminSession?.token;
  const isEditor = admin?.role === 'EDITOR';
  const isApprover = admin?.role === 'APPROVER';

  const [localTab, setLocalTab] = useState(editorTab);
  const activeTab = setEditorTab ? editorTab : localTab;
  const selectTab = (tab) => {
    setEditFeedback({ type: '', text: '' });
    if (setEditorTab) setEditorTab(tab);
    else setLocalTab(tab);
  };

  // Vision & Mission Editor State (Admin 1)
  const [sectionRecord, setSectionRecord] = useState(DEFAULT_ADMIN_VISION_MISSION);
  const [formState, setFormState] = useState({
    headline: DEFAULT_ADMIN_VISION_MISSION.headline,
    visionTitle: DEFAULT_ADMIN_VISION_MISSION.visionTitle,
    visionText: DEFAULT_ADMIN_VISION_MISSION.visionText,
    missionTitle: DEFAULT_ADMIN_VISION_MISSION.missionTitle,
    missionText: DEFAULT_ADMIN_VISION_MISSION.missionText,
    coreValuesText: DEFAULT_ADMIN_VISION_MISSION.coreValues.join(', '),
  });

  // Success Stories (KPIs, Growth, Industries) Editor State
  const [origKpis, setOrigKpis] = useState([]);
  const [kpiDrafts, setKpiDrafts] = useState([]);
  const [origGrowth, setOrigGrowth] = useState([]);
  const [growthDrafts, setGrowthDrafts] = useState([]);
  const [origIndustries, setOrigIndustries] = useState([]);
  const [industryDrafts, setIndustryDrafts] = useState([]);

  const [loadingSection, setLoadingSection] = useState(false);
  const [submittingEdit, setSubmittingEdit] = useState(false);
  const [editFeedback, setEditFeedback] = useState({ type: '', text: '' });

  // Review & Approval State (Admin 2 & History)
  const [activeFilter, setActiveFilter] = useState(isApprover ? 'PENDING' : 'ALL');
  const [loadingChanges, setLoadingChanges] = useState(false);
  const [actionBusyId, setActionBusyId] = useState('');
  const [rejectTargetId, setRejectTargetId] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');
  const [reviewFeedback, setReviewFeedback] = useState({ type: '', text: '' });
  const [mediaOpen, setMediaOpen] = useState(false);

  const loadSectionData = async () => {
    if (!token) return;
    setLoadingSection(true);
    const [vmRes, kpiRes, growthRes, indRes] = await Promise.all([
      getAdminHomeSection('vision-mission', token),
      getAdminHomeSection('success-stories', token),
      getAdminHomeSection('growth', token),
      getAdminHomeSection('industries', token),
    ]);
    setLoadingSection(false);

    const rec = Array.isArray(vmRes.data) ? vmRes.data[0] : vmRes.data;
    if (rec) {
      setSectionRecord(rec);
      setFormState({
        headline: rec.headline || '',
        visionTitle: rec.visionTitle || '',
        visionText: rec.visionText || '',
        missionTitle: rec.missionTitle || '',
        missionText: rec.missionText || '',
        coreValuesText: Array.isArray(rec.coreValues) ? rec.coreValues.join(', ') : '',
      });
    }

    if (kpiRes.ok && Array.isArray(kpiRes.data)) {
      const sorted = [...kpiRes.data].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
      setOrigKpis(sorted);
      setKpiDrafts(sorted.map((k) => ({ ...k })));
    }
    if (growthRes.ok && Array.isArray(growthRes.data)) {
      const sorted = [...growthRes.data].sort((a, b) => (a.year || 0) - (b.year || 0));
      setOrigGrowth(sorted);
      setGrowthDrafts(sorted.map((g) => ({ ...g })));
    }
    if (indRes.ok && Array.isArray(indRes.data)) {
      const sorted = [...indRes.data].sort(
        (a, b) => (a.outcomeDisplayOrder || 0) - (b.outcomeDisplayOrder || 0)
      );
      setOrigIndustries(sorted);
      setIndustryDrafts(sorted.map((ind) => ({ ...ind })));
    }
  };

  const refreshChangesList = async () => {
    if (!token) return;
    setLoadingChanges(true);
    const res = await getAdminHomeChanges(token);
    setLoadingChanges(false);
    if (res.ok && Array.isArray(res.data)) {
      onChangesUpdated(res.data);
    }
  };

  useEffect(() => {
    if (editorOpen) {
      setEditFeedback({ type: '', text: '' });
      loadSectionData();
    }
  }, [editorOpen]);

  useEffect(() => {
    if (reviewOpen) {
      setReviewFeedback({ type: '', text: '' });
      refreshChangesList();
    }
  }, [reviewOpen]);

  useEffect(() => {
    if (!editorOpen && !reviewOpen && !mediaOpen) return undefined;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        if (editorOpen) setEditorOpen(false);
        if (reviewOpen) setReviewOpen(false);
        if (mediaOpen) setMediaOpen(false);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.removeEventListener('keydown', handleEscape);
    };
  }, [editorOpen, reviewOpen, mediaOpen]);

  useEffect(() => {
    if (!focusChangeId || !reviewOpen) return;
    const match = (changes || []).find((c) => c.id === focusChangeId);
    if (match?.status) {
      setActiveFilter(match.status);
    } else {
      setActiveFilter('ALL');
    }
  }, [focusChangeId, reviewOpen]);

  if (!adminSession || !admin) return null;

  const dedupedChanges = Array.from(
    new Map((changes || []).filter((c) => c && c.id).map((c) => [c.id, c])).values()
  );
  const pendingList = dedupedChanges.filter((c) => c.status === 'PENDING');
  const filteredChanges =
    activeFilter === 'ALL'
      ? dedupedChanges
      : dedupedChanges.filter((c) => c.status === activeFilter);

  const handleJumpToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmitEdit = async (e) => {
    e.preventDefault();
    setEditFeedback({ type: '', text: '' });

    if (activeTab === 'vision-mission') {
      const parsedCoreValues = formState.coreValuesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      const candidate = {
        headline: formState.headline.trim(),
        visionTitle: formState.visionTitle.trim(),
        visionText: formState.visionText.trim(),
        missionTitle: formState.missionTitle.trim(),
        missionText: formState.missionText.trim(),
        coreValues: parsedCoreValues,
      };

      const diffPayload = {};
      Object.keys(candidate).forEach((key) => {
        if (JSON.stringify(candidate[key]) !== JSON.stringify(sectionRecord[key])) {
          diffPayload[key] = candidate[key];
        }
      });

      if (Object.keys(diffPayload).length === 0) {
        setEditFeedback({
          type: 'error',
          text: 'No changes detected. Modify at least one field before submitting for approval.',
        });
        return;
      }

      setSubmittingEdit(true);
      const res = await updateAdminHomeSection(
        'vision-mission',
        sectionRecord.id || DEFAULT_ADMIN_VISION_MISSION.id,
        diffPayload,
        token
      );
      setSubmittingEdit(false);

      if (!res.ok) {
        setEditFeedback({
          type: 'error',
          text: res.message || 'Could not submit Vision & Mission changes.',
        });
        return;
      }

      const submittedMsg = res.message || 'Vision & Mission changes submitted for Admin 2 approval.';
      setEditFeedback({ type: 'success', text: submittedMsg });
      setEditorOpen(false);
      onShowToast?.({
        title: 'Changes Submitted Successfully',
        body: submittedMsg,
        variant: 'success',
      });
      await refreshChangesList();
      notificationProps?.onRefresh?.();
      return;
    }

    // Success Stories KPIs | Growth Graph | Sector Piechart batch diff submission
    const pendingPayloads = [];
    if (activeTab === 'success-stories') {
      kpiDrafts.forEach((draft) => {
        const orig = origKpis.find((o) => o.id === draft.id);
        if (!orig) return;
        const nextVal = Number(draft.value);
        if (!Number.isFinite(nextVal) || nextVal < 0) return;
        if (nextVal !== Number(orig.value)) {
          pendingPayloads.push({ section: 'success-stories', id: draft.id, body: { value: nextVal } });
        }
      });
    } else if (activeTab === 'growth') {
      growthDrafts.forEach((draft) => {
        const orig = origGrowth.find((o) => o.id === draft.id);
        if (!orig) return;
        const body = {};
        const nextProj = Number(draft.projectsCount);
        const nextClients = Number(draft.clientsCount);
        if (Number.isFinite(nextProj) && nextProj >= 0 && nextProj !== Number(orig.projectsCount)) {
          body.projectsCount = nextProj;
        }
        if (Number.isFinite(nextClients) && nextClients >= 0 && nextClients !== Number(orig.clientsCount)) {
          body.clientsCount = nextClients;
        }
        if (Object.keys(body).length > 0) {
          pendingPayloads.push({ section: 'growth', id: draft.id, body });
        }
      });
    } else if (activeTab === 'industries') {
      industryDrafts.forEach((draft) => {
        const orig = origIndustries.find((o) => o.id === draft.id);
        if (!orig) return;
        const nextShare = Number(draft.projectSharePercent);
        if (
          Number.isFinite(nextShare) &&
          nextShare >= 0 &&
          nextShare !== Number(orig.projectSharePercent)
        ) {
          pendingPayloads.push({
            section: 'industries',
            id: draft.id,
            body: { projectSharePercent: nextShare },
          });
        }
      });
    }

    if (pendingPayloads.length === 0) {
      setEditFeedback({
        type: 'error',
        text: 'No modified counts detected. Update at least one value before submitting for approval.',
      });
      return;
    }

    setSubmittingEdit(true);
    const results = await Promise.all(
      pendingPayloads.map((item) => updateAdminHomeSection(item.section, item.id, item.body, token))
    );
    setSubmittingEdit(false);

    const failed = results.find((r) => !r.ok);
    if (failed) {
      setEditFeedback({
        type: 'error',
        text: failed.message || `Could not submit ${activeTab} changes.`,
      });
      return;
    }

    const submittedMsg = `${results.length} ${activeTab} change request${results.length > 1 ? 's' : ''} submitted for Admin 2 approval.`;
    setEditFeedback({ type: 'success', text: submittedMsg });
    setEditorOpen(false);
    onShowToast?.({
      title: 'Changes Submitted Successfully',
      body: submittedMsg,
      variant: 'success',
    });
    await refreshChangesList();
    notificationProps?.onRefresh?.();
  };

  const handleApprove = async (changeId, targetModel) => {
    setActionBusyId(changeId);
    setReviewFeedback({ type: '', text: '' });
    const res = await approveAdminHomeChange(changeId, token);
    setActionBusyId('');

    if (!res.ok) {
      setReviewFeedback({ type: 'error', text: res.message || 'Failed to approve change request.' });
      return;
    }
    const approvedMsg = res.message || 'Home content changes approved successfully.';
    setReviewFeedback({
      type: 'success',
      text: approvedMsg,
    });
    onShowToast?.({
      title: 'Changes Approved',
      body: approvedMsg,
      variant: 'success',
    });
    if (focusChangeId === changeId) onClearFocusChange?.();
    await refreshChangesList();
    notificationProps?.onRefresh?.();
    if (onApprovedRefreshHome) {
      await onApprovedRefreshHome(res.data?.updatedRecord || null, targetModel || res.data?.request?.targetModel);
    }
  };

  const handleConfirmReject = async (changeId) => {
    const reason = rejectionReason.trim();
    if (!reason) {
      setReviewFeedback({ type: 'error', text: 'Please enter a rejection reason.' });
      return;
    }
    setActionBusyId(changeId);
    setReviewFeedback({ type: '', text: '' });
    const res = await rejectAdminHomeChange(changeId, reason, token);
    setActionBusyId('');

    if (!res.ok) {
      setReviewFeedback({ type: 'error', text: res.message || 'Failed to reject change request.' });
      return;
    }
    setRejectTargetId('');
    setRejectionReason('');
    setReviewFeedback({ type: 'success', text: 'Change request rejected.' });
    onShowToast?.({
      title: 'Change Request Rejected',
      body: reason,
      variant: 'info',
    });
    if (focusChangeId === changeId) onClearFocusChange?.();
    await refreshChangesList();
    notificationProps?.onRefresh?.();
  };

  const handleLogout = () => {
    const activeToken = token;
    if (onAdminLogout) onAdminLogout();
    if (activeToken) {
      unregisterCurrentFcmToken(activeToken)
        .catch(() => {})
        .finally(() => adminLogout(activeToken).catch(() => {}));
    }
  };

  return (
    <>
      {/* Top Floating Admin Mode Bar */}
      <div className="sticky top-0 z-[60] w-full bg-[#061124]/95 backdrop-blur-md border-b border-[#38BDF8]/30 px-4 sm:px-6 py-2.5 text-xs text-white shadow-lg">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[10px] font-mono font-bold uppercase ${
                isApprover
                  ? 'bg-amber-400/15 text-amber-300 border-amber-400/40'
                  : 'bg-[#38BDF8]/15 text-[#38BDF8] border-[#38BDF8]/40'
              }`}
            >
              <ShieldCheck className="w-3 h-3" />
              {admin.role}
            </span>
            <span className="font-semibold text-slate-200">{admin.email}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleJumpToSection('vision-mission')}
              className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 inline-flex items-center gap-1.5 transition-colors"
            >
              <Eye className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Vision &amp; Mission</span>
            </button>

            <button
              type="button"
              onClick={() => handleJumpToSection('success-stories')}
              className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 inline-flex items-center gap-1.5 transition-colors"
            >
              <BarChart3 className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Success Stories</span>
            </button>

            {isEditor && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    handleJumpToSection('vision-mission');
                    selectTab('vision-mission');
                    setEditorOpen(true);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#38C6F4] hover:bg-[#56D2FA] text-[#04101E] font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit Vision &amp; Mission</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleJumpToSection('success-stories');
                    selectTab('success-stories');
                    setEditorOpen(true);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#0E2444] hover:bg-[#153563] border border-[#38BDF8]/40 text-[#38BDF8] font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <Target className="w-3.5 h-3.5" />
                  <span>Edit Counts &amp; Charts</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => setMediaOpen(true)}
              className="px-3 py-1.5 rounded-lg bg-[#0E1B33] hover:bg-white/10 border border-white/15 text-slate-200 font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <ImageIcon className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Media Library</span>
            </button>

            <button
              type="button"
              onClick={() => setReviewOpen(true)}
              className={`px-3 py-1.5 rounded-lg border font-semibold inline-flex items-center gap-1.5 transition-colors ${
                isApprover && pendingList.length > 0
                  ? 'bg-amber-400 text-[#1A140B] border-amber-300 hover:bg-amber-300'
                  : 'bg-[#0E1B33] hover:bg-white/10 border-white/15 text-white'
              }`}
            >
              <ClipboardCheck className="w-3.5 h-3.5" />
              <span>
                {isApprover ? 'Pending Approvals' : 'Change Requests'} ({pendingList.length})
              </span>
            </button>

            <NotificationBell
              {...notificationProps}
              buttonClassName="relative p-2 rounded-lg bg-[#0E1B33] hover:bg-white/10 border border-white/15 text-slate-200 inline-flex items-center justify-center transition-colors"
            />

            <button
              type="button"
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/30 text-rose-200 inline-flex items-center gap-1.5 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* ADMIN 1 (EDITOR) HOME CONTENT & CHARTS EDIT MODAL */}
      {editorOpen && (
        <div
          onClick={() => setEditorOpen(false)}
          className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto overscroll-contain rounded-2xl bg-[#0B1325] border border-white/[0.12] p-6 sm:p-7 shadow-2xl space-y-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[10.5px] font-mono uppercase tracking-[0.2em] text-[#38BDF8]">
                  ADMIN 1 · EDITOR
                </span>
                <h2 className="text-xl font-extrabold text-white mt-0.5">
                  Edit Home Content &amp; Metrics
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Submitted edits go to Admin 2 (Approver) as a pending change request. Approved count changes update the Growth graph &amp; Sector piechart.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Section Selector Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-white/[0.08] pb-3">
              {[
                { key: 'vision-mission', label: 'Vision & Mission', icon: Eye },
                { key: 'success-stories', label: 'KPI Counts', icon: Target },
                { key: 'growth', label: 'Growth Graph', icon: BarChart3 },
                { key: 'industries', label: 'Sector Piechart', icon: PieChart },
              ].map((t) => {
                const Icon = t.icon;
                const active = activeTab === t.key;
                return (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => selectTab(t.key)}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-semibold inline-flex items-center gap-1.5 border transition-colors ${
                      active
                        ? 'bg-[#38BDF8]/15 border-[#38BDF8] text-[#38BDF8]'
                        : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>

            {editFeedback.text && (
              <div
                className={`px-4 py-2.5 rounded-xl border text-xs ${
                  editFeedback.type === 'success'
                    ? 'bg-emerald-500/10 border-emerald-400/40 text-emerald-300'
                    : 'bg-rose-500/10 border-rose-400/40 text-rose-300'
                }`}
              >
                {editFeedback.text}
              </div>
            )}

            {loadingSection ? (
              <div className="py-10 text-center text-xs text-slate-400">
                Loading current section data...
              </div>
            ) : (
              <form onSubmit={handleSubmitEdit} className="space-y-4">
                {activeTab === 'vision-mission' && (
                  <>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                        Section Headline
                      </label>
                      <textarea
                        rows={3}
                        value={formState.headline}
                        onChange={(e) => setFormState((p) => ({ ...p, headline: e.target.value }))}
                        className="w-full rounded-xl bg-[#070E1E] border border-white/10 focus:border-[#38BDF8] p-3 text-xs text-white outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2.5">
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                            Vision Title
                          </label>
                          <input
                            type="text"
                            value={formState.visionTitle}
                            onChange={(e) =>
                              setFormState((p) => ({ ...p, visionTitle: e.target.value }))
                            }
                            className="w-full rounded-xl bg-[#070E1E] border border-white/10 focus:border-[#38BDF8] px-3 py-2 text-xs text-white outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                            Vision Text
                          </label>
                          <textarea
                            rows={4}
                            value={formState.visionText}
                            onChange={(e) =>
                              setFormState((p) => ({ ...p, visionText: e.target.value }))
                            }
                            className="w-full rounded-xl bg-[#070E1E] border border-white/10 focus:border-[#38BDF8] p-3 text-xs text-white outline-none"
                          />
                        </div>
                      </div>

                      <div className="space-y-2.5">
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                            Mission Title
                          </label>
                          <input
                            type="text"
                            value={formState.missionTitle}
                            onChange={(e) =>
                              setFormState((p) => ({ ...p, missionTitle: e.target.value }))
                            }
                            className="w-full rounded-xl bg-[#070E1E] border border-white/10 focus:border-[#38BDF8] px-3 py-2 text-xs text-white outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                            Mission Text
                          </label>
                          <textarea
                            rows={4}
                            value={formState.missionText}
                            onChange={(e) =>
                              setFormState((p) => ({ ...p, missionText: e.target.value }))
                            }
                            className="w-full rounded-xl bg-[#070E1E] border border-white/10 focus:border-[#38BDF8] p-3 text-xs text-white outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                        Core Values (comma-separated)
                      </label>
                      <input
                        type="text"
                        value={formState.coreValuesText}
                        onChange={(e) =>
                          setFormState((p) => ({ ...p, coreValuesText: e.target.value }))
                        }
                        className="w-full rounded-xl bg-[#070E1E] border border-white/10 focus:border-[#38BDF8] px-3 py-2 text-xs text-white outline-none"
                      />
                    </div>
                  </>
                )}

                {activeTab === 'success-stories' && (
                  <div className="space-y-3">
                    <p className="text-[11px] text-slate-400">
                      Updating <strong className="text-slate-200">Projects delivered</strong> or{' '}
                      <strong className="text-slate-200">Active clients</strong> automatically syncs the latest year in the Growth graph and piechart center count upon approval.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {kpiDrafts.map((kpi) => (
                        <div
                          key={kpi.id}
                          className="rounded-xl bg-[#070E1E] border border-white/10 p-3.5 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-white">{kpi.label}</span>
                            <span className="text-[10px] font-mono text-slate-400">{kpi.key}</span>
                          </div>
                          <input
                            type="number"
                            min="0"
                            value={kpi.value}
                            onChange={(e) => {
                              const val = e.target.value;
                              setKpiDrafts((prev) =>
                                prev.map((row) => (row.id === kpi.id ? { ...row, value: val } : row))
                              );
                            }}
                            className="w-full rounded-lg bg-[#0D172B] border border-white/15 focus:border-[#38BDF8] px-3 py-2 text-sm font-bold text-white outline-none"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'growth' && (
                  <div className="space-y-3">
                    <p className="text-[11px] text-slate-400">
                      Edit yearly <strong className="text-slate-200">Projects Count</strong> and{' '}
                      <strong className="text-slate-200">Clients Count</strong>. Updating the latest active year also syncs KPI counts upon approval.
                    </p>
                    <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
                      {growthDrafts.map((row) => (
                        <div
                          key={row.id}
                          className="grid grid-cols-12 items-center gap-3 rounded-xl bg-[#070E1E] border border-white/10 p-3"
                        >
                          <div className="col-span-3 sm:col-span-2">
                            <span className="text-sm font-mono font-bold text-[#38BDF8]">
                              {row.year}
                            </span>
                          </div>
                          <div className="col-span-4 sm:col-span-5">
                            <label className="block text-[10px] text-slate-400 mb-1">
                              Projects
                            </label>
                            <input
                              type="number"
                              min="0"
                              value={row.projectsCount}
                              onChange={(e) => {
                                const val = e.target.value;
                                setGrowthDrafts((prev) =>
                                  prev.map((g) =>
                                    g.id === row.id ? { ...g, projectsCount: val } : g
                                  )
                                );
                              }}
                              className="w-full rounded-lg bg-[#0D172B] border border-white/15 focus:border-[#38BDF8] px-2.5 py-1.5 text-xs font-semibold text-white outline-none"
                            />
                          </div>
                          <div className="col-span-5">
                            <label className="block text-[10px] text-slate-400 mb-1">
                              Clients
                            </label>
                            <input
                              type="number"
                              min="0"
                              value={row.clientsCount}
                              onChange={(e) => {
                                const val = e.target.value;
                                setGrowthDrafts((prev) =>
                                  prev.map((g) =>
                                    g.id === row.id ? { ...g, clientsCount: val } : g
                                  )
                                );
                              }}
                              className="w-full rounded-lg bg-[#0D172B] border border-white/15 focus:border-[#FB923C] px-2.5 py-1.5 text-xs font-semibold text-white outline-none"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'industries' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400">
                      <span>Adjust sector project share percentages for the Piechart:</span>
                      <span className="font-mono font-semibold text-[#38BDF8]">
                        Total:{' '}
                        {industryDrafts.reduce(
                          (acc, sec) => acc + (Number(sec.projectSharePercent) || 0),
                          0
                        )}
                        %
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {industryDrafts.map((sec) => (
                        <div
                          key={sec.id}
                          className="rounded-xl bg-[#070E1E] border border-white/10 p-3.5 space-y-2"
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: sec.chartColor || '#38BDF8' }}
                            />
                            <span className="text-xs font-semibold text-white">{sec.name}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <input
                              type="number"
                              min="0"
                              max="100"
                              value={sec.projectSharePercent}
                              onChange={(e) => {
                                const val = e.target.value;
                                setIndustryDrafts((prev) =>
                                  prev.map((row) =>
                                    row.id === sec.id ? { ...row, projectSharePercent: val } : row
                                  )
                                );
                              }}
                              className="w-full rounded-lg bg-[#0D172B] border border-white/15 focus:border-[#38BDF8] px-3 py-2 text-sm font-bold text-white outline-none"
                            />
                            <span className="text-xs font-mono text-slate-400">%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditorOpen(false)}
                    className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-slate-300"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    disabled={submittingEdit}
                    className="px-5 py-2.5 rounded-xl bg-[#38C6F4] hover:bg-[#56D2FA] text-[#04101E] text-xs font-semibold transition-all disabled:opacity-60"
                  >
                    {submittingEdit ? 'Submitting...' : 'Submit Changes for Approval'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ADMIN 2 (APPROVER) & CHANGE REQUESTS REVIEW DRAWER */}
      {reviewOpen && (
        <div
          onClick={() => setReviewOpen(false)}
          className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex justify-end"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl h-full bg-[#081020] border-l border-white/[0.1] p-5 sm:p-6 overflow-y-auto overscroll-contain flex flex-col gap-5 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[10.5px] font-mono uppercase tracking-[0.2em] text-[#38BDF8]">
                  {isApprover ? 'ADMIN 2 · APPROVER INBOX' : 'CHANGE REQUEST TRACKER'}
                </span>
                <h2 className="text-xl font-extrabold text-white mt-0.5">
                  Home Change Requests
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={refreshChangesList}
                  title="Refresh"
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300"
                >
                  <RefreshCw className={`w-4 h-4 ${loadingChanges ? 'animate-spin' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() => setReviewOpen(false)}
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {['PENDING', 'APPROVED', 'REJECTED', 'ALL'].map((statusTab) => {
                const active = activeFilter === statusTab;
                return (
                  <button
                    key={statusTab}
                    type="button"
                    onClick={() => setActiveFilter(statusTab)}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-mono font-semibold border transition-colors ${
                      active
                        ? 'bg-[#38BDF8]/15 border-[#38BDF8] text-[#38BDF8]'
                        : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    {statusTab}
                  </button>
                );
              })}
            </div>

            {reviewFeedback.text && (
              <div
                className={`px-4 py-2.5 rounded-xl border text-xs ${
                  reviewFeedback.type === 'success'
                    ? 'bg-emerald-500/10 border-emerald-400/40 text-emerald-300'
                    : 'bg-rose-500/10 border-rose-400/40 text-rose-300'
                }`}
              >
                {reviewFeedback.text}
              </div>
            )}

            {/* Change Request Cards */}
            <div className="space-y-4">
              {filteredChanges.length === 0 ? (
                <div className="rounded-xl bg-[#0D172B] border border-white/[0.07] p-8 text-center text-xs text-slate-400">
                  No {activeFilter === 'ALL' ? '' : activeFilter.toLowerCase()} change requests found.
                </div>
              ) : (
                filteredChanges.map((item) => {
                  const changedKeys = Array.from(
                    new Set([
                      ...Object.keys(item.newValues || {}),
                      ...Object.keys(item.oldValues || {}),
                    ])
                  );
                  const busy = actionBusyId === item.id;
                  const isRejectingThis = rejectTargetId === item.id;
                  const isFocused = Boolean(focusChangeId && item.id === focusChangeId);
                  const galleryPreview = getGalleryPreviewFromChange(item);
                  return (
                    <div
                      key={item.id}
                      className={`rounded-xl bg-[#0D172B] border p-4 space-y-3 transition-all overflow-hidden ${
                        isFocused
                          ? 'border-[#38BDF8] ring-2 ring-[#38BDF8]/40 shadow-[0_0_24px_rgba(56,189,248,0.2)]'
                          : 'border-white/[0.1]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <StatusBadge status={item.status} />
                          <span className="text-[11px] font-mono text-slate-300 truncate">
                            {item.targetModel}
                          </span>
                        </div>
                        <span className="text-[10.5px] text-slate-500 flex items-center gap-1 shrink-0">
                          <Clock className="w-3 h-3" />
                          {new Date(item.createdAt).toLocaleString()}
                        </span>
                      </div>

                      <div className="text-[11px] text-slate-400">
                        Submitted by{' '}
                        <span className="text-slate-200 font-medium">
                          {item.submittedBy?.email || 'admin1@infytel.com'}
                        </span>
                      </div>

                      {/* Optional Gallery File / Image Preview */}
                      {galleryPreview && (
                        <div className="rounded-lg bg-[#070E1E] border border-white/[0.08] p-3 flex items-center gap-3">
                          {galleryPreview.isImage && galleryPreview.url ? (
                            <img
                              src={galleryPreview.url}
                              alt={galleryPreview.title || 'Gallery preview'}
                              className="w-16 h-12 rounded-md object-cover bg-black/40 shrink-0 border border-white/10"
                            />
                          ) : (
                            <div className="w-16 h-12 rounded-md bg-[#0E1B33] border border-[#38BDF8]/30 flex items-center justify-center text-[10px] font-mono font-bold text-[#38BDF8] shrink-0">
                              {galleryPreview.category}
                            </div>
                          )}
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-semibold text-white truncate">
                              {galleryPreview.title || 'Gallery Asset'}
                            </div>
                            <div className="text-[10.5px] text-slate-400 truncate mt-0.5">
                              {galleryPreview.category}
                              {galleryPreview.folder ? ` · ${galleryPreview.folder}` : ''}
                            </div>
                            {galleryPreview.url && (
                              <a
                                href={galleryPreview.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block mt-1 text-[10.5px] text-[#38BDF8] hover:underline font-medium"
                              >
                                Open file preview →
                              </a>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Old vs New Diff */}
                      <div className="space-y-2">
                        {changedKeys.map((key) => {
                          const hasOld =
                            item.oldValues &&
                            Object.prototype.hasOwnProperty.call(item.oldValues, key) &&
                            item.oldValues[key] !== null &&
                            item.oldValues[key] !== undefined &&
                            item.oldValues[key] !== '';
                          const hasNew =
                            item.newValues &&
                            Object.prototype.hasOwnProperty.call(item.newValues, key);
                          const oldFormatted = hasOld ? formatDiffValue(item.oldValues[key]) : '';
                          const newFormatted = hasNew ? formatDiffValue(item.newValues[key]) : 'Removed';
                          return (
                            <div
                              key={key}
                              className="rounded-lg bg-[#070E1E] border border-white/[0.06] p-3 text-xs space-y-1.5"
                            >
                              <div className="text-[10px] font-mono uppercase tracking-wider text-[#38BDF8]">
                                {key}
                              </div>
                              {hasOld && (
                                <div className="text-rose-300/80 line-through break-all whitespace-pre-wrap">
                                  {oldFormatted}
                                </div>
                              )}
                              <div className="text-emerald-300 font-medium break-all whitespace-pre-wrap">
                                {newFormatted}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {item.status === 'REJECTED' && item.rejectionReason && (
                        <div className="rounded-lg bg-rose-500/10 border border-rose-400/25 px-3 py-2 text-[11px] text-rose-200">
                          <strong>Reason:</strong> {item.rejectionReason}
                        </div>
                      )}

                      {item.status === 'APPROVED' && item.reviewedBy?.email && (
                        <div className="text-[11px] text-emerald-300/80">
                          Approved by {item.reviewedBy.email}
                        </div>
                      )}

                      {/* Admin 2 Approve / Reject Actions for PENDING items */}
                      {isApprover && item.status === 'PENDING' && (
                        <div className="pt-2 space-y-2.5 border-t border-white/[0.08]">
                          {!isRejectingThis ? (
                            <div className="flex items-center gap-2.5">
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => handleApprove(item.id, item.targetModel)}
                                className="flex-1 py-2 px-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#04140D] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors disabled:opacity-60"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>{busy ? 'Approving...' : 'Approve'}</span>
                              </button>
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => {
                                  setRejectTargetId(item.id);
                                  setRejectionReason('');
                                }}
                                className="flex-1 py-2 px-3 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/40 text-rose-200 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                              >
                                <XCircle className="w-3.5 h-3.5" />
                                <span>Reject</span>
                              </button>
                            </div>
                          ) : (
                            <div className="space-y-2">
                              <textarea
                                rows={2}
                                value={rejectionReason}
                                onChange={(e) => setRejectionReason(e.target.value)}
                                placeholder="Enter rejection reason (e.g. Please correct the headline content.)"
                                className="w-full rounded-lg bg-[#070E1E] border border-rose-400/40 px-3 py-2 text-xs text-white outline-none"
                              />
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  disabled={busy}
                                  onClick={() => handleConfirmReject(item.id)}
                                  className="px-3.5 py-1.5 rounded-lg bg-rose-500 hover:bg-rose-400 text-white text-xs font-semibold"
                                >
                                  {busy ? 'Rejecting...' : 'Confirm Reject'}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setRejectTargetId('');
                                    setRejectionReason('');
                                  }}
                                  className="px-3 py-1.5 rounded-lg bg-white/5 text-slate-300 text-xs"
                                >
                                  Cancel
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* ADMIN MEDIA LIBRARY MODAL */}
      {mediaOpen && (
        <div
          onClick={() => setMediaOpen(false)}
          className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl max-h-[90vh] overflow-y-auto overscroll-contain rounded-2xl bg-[#0B1325] border border-white/[0.12] p-5 sm:p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-[10.5px] font-mono uppercase tracking-[0.2em] text-[#38BDF8]">
                WORKSPACE MEDIA LIBRARY
              </span>
              <button
                type="button"
                onClick={() => setMediaOpen(false)}
                aria-label="Close media library"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <MediaLibraryPanel
              authToken={token}
              isAdmin={true}
              allowAllFileTypes={true}
              onAdminMutation={() => {
                refreshChangesList();
                notificationProps?.onRefresh?.();
              }}
              onShowToast={onShowToast}
            />
          </div>
        </div>
      )}
    </>
  );
}
