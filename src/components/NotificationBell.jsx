import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Bell, BellRing, Check, CheckCheck, ExternalLink, RefreshCw, X } from 'lucide-react';

function formatRelativeTime(iso) {
  if (!iso) return '';
  const ts = new Date(iso).getTime();
  if (Number.isNaN(ts)) return '';
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 60) return 'Just now';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  return new Date(iso).toLocaleDateString();
}

/**
 * Reusable header notification bell with solid themed popover rendered via portal,
 * highest z-index stacking, background scroll lock, and click-outside dismissal.
 */
export default function NotificationBell({
  notifications = [],
  unreadCount = 0,
  loading = false,
  pushPermission = 'default',
  onEnablePush,
  onRefresh,
  onMarkAsRead,
  onMarkAllAsRead,
  onClickNotification,
  borderColor,
  buttonClassName = '',
}) {
  const [open, setOpen] = useState(false);
  const [panelPos, setPanelPos] = useState({ top: 64, right: 16 });
  const buttonRef = useRef(null);
  const panelRef = useRef(null);

  const updatePosition = () => {
    if (!buttonRef.current || typeof window === 'undefined') return;
    const rect = buttonRef.current.getBoundingClientRect();
    setPanelPos({
      top: Math.min(rect.bottom + 10, window.innerHeight - 120),
      right: Math.max(12, window.innerWidth - rect.right),
    });
  };

  useEffect(() => {
    if (!open) return undefined;

    updatePosition();

    // Prevent background scrolling while notification modal is open
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const handleOutsidePointerDown = (e) => {
      const clickedButton = buttonRef.current && buttonRef.current.contains(e.target);
      const clickedPanel = panelRef.current && panelRef.current.contains(e.target);
      if (!clickedButton && !clickedPanel) {
        setOpen(false);
      }
    };

    const handleEscape = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };

    const handleResize = () => updatePosition();

    document.addEventListener('pointerdown', handleOutsidePointerDown, true);
    document.addEventListener('keydown', handleEscape);
    window.addEventListener('resize', handleResize);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.removeEventListener('pointerdown', handleOutsidePointerDown, true);
      document.removeEventListener('keydown', handleEscape);
      window.removeEventListener('resize', handleResize);
    };
  }, [open]);

  const handleToggle = () => {
    const next = !open;
    if (next) updatePosition();
    setOpen(next);
    if (next && onRefresh) onRefresh();
  };

  const modalPortal =
    open && typeof document !== 'undefined'
      ? createPortal(
          <>
            {/* Transparent-dimmed click catcher that also blocks background scroll */}
            <div
              onClick={() => setOpen(false)}
              onWheel={(e) => e.preventDefault()}
              onTouchMove={(e) => e.preventDefault()}
              className="fixed inset-0 z-[9998] bg-[#020612]/60 backdrop-blur-[2px]"
              aria-hidden="true"
            />

            {/* Solid, high-contrast Notification Panel in front of all headers/layers */}
            <div
              ref={panelRef}
              role="dialog"
              aria-label="Notifications"
              style={{ top: `${panelPos.top}px`, right: `${panelPos.right}px` }}
              className="fixed z-[9999] w-[min(24rem,calc(100vw-24px))] rounded-2xl bg-[#0A152B] border border-[#38BDF8]/35 shadow-[0_24px_60px_rgba(0,0,0,0.85)] overflow-hidden text-left"
            >
              {/* Solid Gradient Header */}
              <div className="px-4 py-3 bg-gradient-to-r from-[#102244] via-[#0D1B36] to-[#112446] border-b border-[#38BDF8]/20 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-white">Notifications</span>
                  {unreadCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-[#0369A1] text-white text-[10px] font-mono font-semibold">
                      {unreadCount} unread
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  {unreadCount > 0 && onMarkAllAsRead && (
                    <button
                      type="button"
                      onClick={onMarkAllAsRead}
                      className="px-2 py-1 rounded-lg bg-[#162C54] hover:bg-[#1D396B] border border-[#38BDF8]/25 text-slate-100 text-[10px] font-medium inline-flex items-center gap-1 transition-colors"
                    >
                      <CheckCheck className="w-3 h-3 text-[#38BDF8]" />
                      <span>Mark all read</span>
                    </button>
                  )}
                  {pushPermission === 'default' && onEnablePush && (
                    <button
                      type="button"
                      onClick={onEnablePush}
                      className="px-2 py-1 rounded-lg bg-[#0C4A6E] hover:bg-[#075985] border border-[#38BDF8]/45 text-[#E0F2FE] text-[10px] font-semibold inline-flex items-center gap-1 transition-colors"
                    >
                      <BellRing className="w-3 h-3 text-[#38BDF8]" />
                      <span>Enable Push</span>
                    </button>
                  )}
                  {onRefresh && (
                    <button
                      type="button"
                      onClick={onRefresh}
                      title="Refresh notifications"
                      className="p-1.5 rounded-lg bg-[#162C54] hover:bg-[#1D396B] text-slate-200 transition-colors"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close notifications"
                    className="p-1.5 rounded-lg bg-[#162C54] hover:bg-[#1D396B] text-slate-300 hover:text-white transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Notification List Body */}
              <div className="max-h-[min(24rem,calc(100vh-140px))] overflow-y-auto overscroll-contain divide-y divide-[#1E335A] bg-[#0A152B]">
                {notifications.length === 0 ? (
                  <div className="px-4 py-10 text-center text-xs text-slate-300 bg-[#0A152B]">
                    No notifications yet.
                  </div>
                ) : (
                  notifications.map((item) => {
                    const unread = !item.isRead;
                    const hasActionLink = Boolean(
                      item.redirectUrl || item.data?.redirectUrl || item.data?.requestId
                    );
                    return (
                      <div
                        key={item.id}
                        onClick={() => {
                          if (onClickNotification) {
                            onClickNotification(item);
                            if (hasActionLink) setOpen(false);
                          } else if (unread && onMarkAsRead) {
                            onMarkAsRead(item.id);
                          }
                        }}
                        className={`px-4 py-3.5 transition-colors cursor-pointer ${
                          unread
                            ? 'bg-[#12264B] hover:bg-[#183363]'
                            : 'bg-[#0B1730] hover:bg-[#112244]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            {unread && (
                              <span className="w-2 h-2 rounded-full bg-[#38BDF8] shrink-0 shadow-[0_0_8px_#38BDF8]" />
                            )}
                            <p className="text-xs font-semibold text-white truncate">
                              {item.title || 'Notification'}
                            </p>
                          </div>
                          {item.category && (
                            <span className="px-1.5 py-0.5 rounded bg-[#1A335E] border border-[#38BDF8]/25 text-[9px] font-mono uppercase text-[#BAE6FD] shrink-0">
                              {item.category}
                            </span>
                          )}
                        </div>

                        {item.body && (
                          <p className="text-[11px] text-slate-200 mt-1 leading-relaxed">
                            {item.body}
                          </p>
                        )}

                        <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400">
                          <span>{formatRelativeTime(item.createdAt)}</span>
                          <div className="flex items-center gap-2.5">
                            {hasActionLink && (
                              <span className="text-[#38BDF8] inline-flex items-center gap-1 font-semibold">
                                <span>View</span>
                                <ExternalLink className="w-2.5 h-2.5" />
                              </span>
                            )}
                            {unread ? (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (onMarkAsRead) onMarkAsRead(item.id);
                                }}
                                className="text-slate-200 hover:text-white inline-flex items-center gap-1 font-medium"
                              >
                                <Check className="w-3 h-3 text-[#38BDF8]" />
                                <span>Mark read</span>
                              </button>
                            ) : (
                              <span className="text-slate-400">Read</span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </>,
          document.body
        )
      : null;

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={handleToggle}
        aria-label="Notifications"
        aria-expanded={open}
        className={
          buttonClassName ||
          'relative w-8 h-8 rounded-lg border flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/5 transition-colors'
        }
        style={borderColor ? { borderColor } : undefined}
      >
        <Bell className="w-3.5 h-3.5" />
        {unreadCount > 0 && (
          <span className="absolute -top-1.5 -right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#E12C2C] text-white text-[9.5px] font-bold flex items-center justify-center shadow-[0_0_8px_rgba(225,44,44,0.75)]">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {modalPortal}
    </div>
  );
}
