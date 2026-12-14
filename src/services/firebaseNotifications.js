import { getApp, getApps, initializeApp } from 'firebase/app';
import { deleteToken, getMessaging, getToken, isSupported, onMessage } from 'firebase/messaging';
import { registerFcmToken, unregisterFcmToken } from './api.js';

const FCM_TOKEN_STORAGE_KEY = 'infytel_fcm_token';
const FCM_REGISTERED_FOR_AUTH_KEY = 'infytel_fcm_registered_auth';

export const firebaseConfig = {
  apiKey: 'AIzaSyBuirJehF2Wn4BI6oakYpbsdoatPAN4Fmw',
  authDomain: 'infytel-2846d.firebaseapp.com',
  projectId: 'infytel-2846d',
  storageBucket: 'infytel-2846d.firebasestorage.app',
  messagingSenderId: '915426919574',
  appId: '1:915426919574:web:a4c95bdd998e244a966eb7',
};

const firebaseApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

let messagingInstancePromise = null;

async function getMessagingInstance() {
  if (typeof window === 'undefined') return null;
  if (!messagingInstancePromise) {
    messagingInstancePromise = isSupported()
      .then((supported) => (supported ? getMessaging(firebaseApp) : null))
      .catch(() => null);
  }
  return messagingInstancePromise;
}

export function getStoredFcmToken() {
  if (typeof window === 'undefined') return '';
  try {
    return window.localStorage.getItem(FCM_TOKEN_STORAGE_KEY) || '';
  } catch (_) {
    return '';
  }
}

export function getNotificationPermissionState() {
  if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported';
  return window.Notification.permission;
}

/**
 * Requests notification permission (if permitted), retrieves the browser's FCM token,
 * and registers it against the active backend user/admin session.
 */
export async function requestAndRegisterFcmToken(
  authToken,
  { requestPermissionIfDefault = true, forceRefresh = false } = {}
) {
  if (!authToken || typeof window === 'undefined' || !('Notification' in window)) {
    return { ok: false, reason: 'unavailable' };
  }

  const messaging = await getMessagingInstance();
  if (!messaging) {
    return { ok: false, reason: 'unsupported' };
  }

  let permission = window.Notification.permission;
  if (permission === 'default' && requestPermissionIfDefault) {
    try {
      permission = await window.Notification.requestPermission();
    } catch (_) {
      return { ok: false, reason: 'permission-error' };
    }
  }
  if (permission !== 'granted') {
    return { ok: false, reason: permission };
  }

  let swReg = null;
  if ('serviceWorker' in navigator) {
    try {
      swReg = await navigator.serviceWorker.register('/firebase-messaging-sw.js');
    } catch (err) {
      console.info('[Infytel FCM] Service worker registration skipped:', err.message);
    }
  }

  const vapidKey = import.meta.env.VITE_FIREBASE_VAPID_KEY || undefined;
  let fcmToken = '';
  try {
    fcmToken = await getToken(messaging, {
      ...(vapidKey ? { vapidKey } : {}),
      ...(swReg ? { serviceWorkerRegistration: swReg } : {}),
    });
  } catch (err) {
    console.info('[Infytel FCM] Unable to obtain FCM token:', err.message);
    return { ok: false, reason: 'token-error', error: err.message };
  }

  if (!fcmToken) {
    return { ok: false, reason: 'empty-token' };
  }

  const prevToken = getStoredFcmToken();
  const prevAuth = window.localStorage.getItem(FCM_REGISTERED_FOR_AUTH_KEY) || '';
  if (!forceRefresh && prevToken === fcmToken && prevAuth === authToken) {
    return { ok: true, token: fcmToken, cached: true };
  }

  const registerRes = await registerFcmToken(fcmToken, authToken);
  if (registerRes.ok) {
    try {
      window.localStorage.setItem(FCM_TOKEN_STORAGE_KEY, fcmToken);
      window.localStorage.setItem(FCM_REGISTERED_FOR_AUTH_KEY, authToken);
    } catch (_) {
      // Ignore storage errors cleanly
    }
  }
  return { ok: registerRes.ok, token: fcmToken, registerRes };
}

/**
 * Subscribes to foreground FCM messages while the app tab is active.
 */
export async function subscribeForegroundMessages(handler) {
  const messaging = await getMessagingInstance();
  if (!messaging || typeof handler !== 'function') return () => {};
  return onMessage(messaging, handler);
}

/**
 * Unregisters the current FCM token from the backend and clears local storage on logout.
 */
export async function unregisterCurrentFcmToken(authToken) {
  const fcmToken = getStoredFcmToken();
  if (authToken) {
    await unregisterFcmToken(fcmToken, authToken);
  }
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(FCM_TOKEN_STORAGE_KEY);
      window.localStorage.removeItem(FCM_REGISTERED_FOR_AUTH_KEY);
    } catch (_) {
      // Ignore storage errors cleanly
    }
  }
  try {
    const messaging = await getMessagingInstance();
    if (messaging && fcmToken) {
      await deleteToken(messaging);
    }
  } catch (_) {
    // Safe fallback if browser already revoked token
  }
}
