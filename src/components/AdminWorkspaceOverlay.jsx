import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Edit3,
  Eye,
  LogOut,
  RefreshCw,
  ShieldCheck,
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
  reviewOpen,
  setReviewOpen,
  changes,
  onChangesUpdated,
  onApprovedRefreshHome,
  onAdminLogout,
}) {
  const admin = adminSession?.admin;
  const token = adminSession?.token;
  const isEditor = admin?.role === 'EDITOR';
  const isApprover = admin?.role === 'APPROVER';

  // Editor State (Admin 1)
  const [sectionRecord, setSectionRecord] = useState(DEFAULT_ADMIN_VISION_MISSION);
  const [formState, setFormState] = useState({
    headline: DEFAULT_ADMIN_VISION_MISSION.headline,
    visionTitle: DEFAULT_ADMIN_VISION_MISSION.visionTitle,
    visionText: DEFAULT_ADMIN_VISION_MISSION.visionText,
    missionTitle: DEFAULT_ADMIN_VISION_MISSION.missionTitle,
    missionText: DEFAULT_ADMIN_VISION_MISSION.missionText,
    coreValuesText: DEFAULT_ADMIN_VISION_MISSION.coreValues.join(', '),
  });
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

  const loadSectionData = async () => {
    if (!token) return;
    setLoadingSection(true);
    const res = await getAdminHomeSection('vision-mission', token);
    setLoadingSection(false);
    const rec = Array.isArray(res.data) ? res.data[0] : res.data;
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

  if (!adminSession || !admin) return null;

  const pendingList = (changes || []).filter((c) => c.status === 'PENDING');
  const filteredChanges =
    activeFilter === 'ALL'
      ? changes || []
      : (changes || []).filter((c) => c.status === activeFilter);

  const handleJumpToVisionMission = () => {
    const el = document.getElementById('vision-mission');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmitEdit = async (e) => {
    e.preventDefault();
    setEditFeedback({ type: '', text: '' });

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

    // Only send modified fields cleanly matching API PATCH spec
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

    setEditFeedback({
      type: 'success',
      text: res.message || 'vision-mission changes submitted for approval (Admin 2).',
    });
    await refreshChangesList();
  };

  const handleApprove = async (changeId) => {
    setActionBusyId(changeId);
    setReviewFeedback({ type: '', text: '' });
    const res = await approveAdminHomeChange(changeId, token);
    setActionBusyId('');

    if (!res.ok) {
      setReviewFeedback({ type: 'error', text: res.message || 'Failed to approve change request.' });
      return;
    }
    setReviewFeedback({
      type: 'success',
      text: res.message || 'Home content changes approved successfully.',
    });
    await refreshChangesList();
    if (onApprovedRefreshHome) {
      await onApprovedRefreshHome(res.data?.updatedRecord || null);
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
    await refreshChangesList();
  };

  const handleLogout = async () => {
    await adminLogout(token);
    if (onAdminLogout) onAdminLogout();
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
              onClick={handleJumpToVisionMission}
              className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 inline-flex items-center gap-1.5 transition-colors"
            >
              <Eye className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Vision &amp; Mission</span>
            </button>

            {isEditor && (
              <button
                type="button"
                onClick={() => {
                  handleJumpToVisionMission();
                  setEditorOpen(true);
                }}
                className="px-3 py-1.5 rounded-lg bg-[#38C6F4] hover:bg-[#56D2FA] text-[#04101E] font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit Vision &amp; Mission</span>
              </button>
            )}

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

      {/* ADMIN 1 (EDITOR) VISION & MISSION EDIT MODAL */}
      {editorOpen && (
        <div className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-2xl rounded-2xl bg-[#0B1325] border border-white/[0.12] p-6 sm:p-7 shadow-2xl space-y-5 my-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[10.5px] font-mono uppercase tracking-[0.2em] text-[#38BDF8]">
                  ADMIN 1 · EDITOR
                </span>
                <h2 className="text-xl font-extrabold text-white mt-0.5">
                  Edit Home Vision &amp; Mission
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Submitted edits will go to Admin 2 (Approver) as a pending change request before going live.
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
                Loading current Vision &amp; Mission content...
              </div>
            ) : (
              <form onSubmit={handleSubmitEdit} className="space-y-4">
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
        <div className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-xl h-full bg-[#081020] border-l border-white/[0.1] p-5 sm:p-6 overflow-y-auto flex flex-col gap-5 shadow-2xl">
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
                  const changedKeys = Object.keys(item.newValues || {});
                  const busy = actionBusyId === item.id;
                  const isRejectingThis = rejectTargetId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="rounded-xl bg-[#0D172B] border border-white/[0.1] p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <StatusBadge status={item.status} />
                          <span className="text-[11px] font-mono text-slate-300">
                            {item.targetModel}
                          </span>
                        </div>
                        <span className="text-[10.5px] text-slate-500 flex items-center gap-1">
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

                      {/* Old vs New Diff */}
                      <div className="space-y-2">
                        {changedKeys.map((key) => {
                          const oldVal = item.oldValues?.[key];
                          const newVal = item.newValues?.[key];
                          const fmt = (v) => (Array.isArray(v) ? v.join(', ') : String(v ?? '—'));
                          return (
                            <div
                              key={key}
                              className="rounded-lg bg-[#070E1E] border border-white/[0.06] p-3 text-xs space-y-1.5"
                            >
                              <div className="text-[10px] font-mono uppercase tracking-wider text-[#38BDF8]">
                                {key}
                              </div>
                              <div className="text-rose-300/80 line-through break-words">
                                {fmt(oldVal)}
                              </div>
                              <div className="text-emerald-300 font-medium break-words">
                                {fmt(newVal)}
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
                                onClick={() => handleApprove(item.id)}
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
    </>
  );
}
