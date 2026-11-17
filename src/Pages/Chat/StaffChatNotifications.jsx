import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { connectChatSocket, releaseChatSocket, getCurrentUser, nameOf } from "./ChatApi";

const PREF = "pms_staff_chat_alerts";
const PROMPT_DISMISSED = "pms_staff_chat_permission_prompt_dismissed";

export default function StaffChatNotifications() {
  const [alerts, setAlerts] = useState([]);
  const [enabled, setEnabled] = useState(() => localStorage.getItem(PREF) === "true");
  const [permission, setPermission] = useState(() => typeof Notification === "undefined" ? "unsupported" : Notification.permission);
  const [showPermissionPrompt, setShowPermissionPrompt] = useState(() =>
    typeof Notification !== "undefined" &&
    Notification.permission === "default" &&
    localStorage.getItem(PROMPT_DISMISSED) !== "true"
  );
  const seen = useRef(new Set());
  const timers = useRef(new Map());
  const audio = useRef(null);
  const route = useLocation();
  const routeRef = useRef(route.pathname);
  const enabledRef = useRef(enabled);
  const navigate = useNavigate();
  routeRef.current = route.pathname;
  enabledRef.current = enabled;
  const meId = getCurrentUser().id;

  const sound = () => {
    try {
      const Context = window.AudioContext || window.webkitAudioContext;
      if (!Context) return;
      if (!audio.current) audio.current = new Context();
      const ctx = audio.current;
      if (ctx.state !== "running") { ctx.resume().catch(() => {}); return; }
      [784, 1046].forEach((hz, i) => {
        const osc = ctx.createOscillator();
        const volume = ctx.createGain();
        const at = ctx.currentTime + i * 0.15;
        osc.frequency.value = hz;
        volume.gain.setValueAtTime(0.0001, at);
        volume.gain.exponentialRampToValueAtTime(0.10, at + 0.02);
        volume.gain.exponentialRampToValueAtTime(0.0001, at + 0.22);
        osc.connect(volume); volume.connect(ctx.destination);
        osc.start(at); osc.stop(at + 0.23);
      });
    } catch (err) { console.debug("Chat sound unavailable", err); }
  };

  const enable = async () => {
    try {
      const Context = window.AudioContext || window.webkitAudioContext;
      if (Context) {
        if (!audio.current) audio.current = new Context();
        await audio.current.resume();
      }
      if (typeof Notification === "undefined") {
        setPermission("unsupported");
        setShowPermissionPrompt(false);
        return;
      }
      const status = await Notification.requestPermission();
      setPermission(status);
      setShowPermissionPrompt(false);
      localStorage.setItem(PROMPT_DISMISSED, "true");
      const ok = status === "granted";
      setEnabled(ok);
      localStorage.setItem(PREF, String(ok));
      if (ok) sound();
    } catch (err) { console.warn("Desktop notifications unavailable", err); }
  };

  useEffect(() => {
    const socket = connectChatSocket();
    if (!socket) return;
    const currentTimers = timers.current;
    const onMessage = (msg) => {
      if (!msg?._id || !msg?.chat) return;
      if (String(msg.sender?._id || msg.sender) === String(meId)) return;
      if (routeRef.current === "/chats" && !document.hidden) return;
      const id = String(msg._id);
      if (seen.current.has(id)) return;
      seen.current.add(id);
      if (seen.current.size > 500) seen.current.clear();
      const sender = nameOf(msg.senderInfo || msg.senderDetails || (typeof msg.sender === "object" ? msg.sender : null));
      const content = typeof msg.content === "string" && msg.content ? msg.content : "New message or attachment";
      const chatId = String(msg.chat);
      setAlerts((prev) => [...prev.filter((a) => a.id !== id), { id, sender, content, chatId }].slice(-4));
      sound();
      if (enabledRef.current && typeof Notification !== "undefined" && Notification.permission === "granted") {
        try {
          const notification = new Notification(`New message from ${sender}`, { body: content.slice(0, 150), tag: `staff-chat-${id}`, icon: "/pms_logo.png" });
          notification.onclick = () => { window.focus(); navigate("/chats", { state: { chatId } }); notification.close(); };
          setTimeout(() => notification.close(), 10000);
        } catch (err) { console.debug("OS notification unavailable", err); }
      }
      currentTimers.set(id, setTimeout(() => {
        setAlerts((prev) => prev.filter((a) => a.id !== id));
        currentTimers.delete(id);
      }, 7000));
    };
    socket.on("chat:message", onMessage);
    return () => {
      socket.off("chat:message", onMessage);
      currentTimers.forEach(clearTimeout);
      currentTimers.clear();
      releaseChatSocket(socket);
    };
  }, [meId, navigate]);

  useEffect(() => () => { if (audio.current) audio.current.close().catch(() => {}); }, []);
  const dismiss = (id) => {
    clearTimeout(timers.current.get(id));
    timers.current.delete(id);
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  return <>
    {showPermissionPrompt && <div role="dialog" aria-label="Chat notification permission" className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-900/50 px-4 py-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl sm:p-6">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-teal-100 text-2xl" aria-hidden="true">🔔</div>
        <h2 className="text-lg font-bold text-slate-900">Enable chat notifications?</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">Allow browser desktop popups and a notification sound when a new staff chat message arrives, even when you're viewing another tab. Your browser will ask for permission.</p>
        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button type="button" onClick={() => { setShowPermissionPrompt(false); localStorage.setItem(PROMPT_DISMISSED, "true"); }} className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">Not now</button>
          <button type="button" onClick={enable} className="rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800">Allow notifications &amp; sound</button>
        </div>
      </div>
    </div>}
    {!showPermissionPrompt && !enabled && permission !== "unsupported" && <button type="button" onClick={enable} className="fixed bottom-3 left-3 z-[110] rounded-lg border border-teal-200 bg-white px-3 py-2 text-xs font-semibold text-teal-800 shadow-lg hover:bg-teal-50">🔔 Enable desktop chat alerts & sound</button>}
    {/* <div aria-live="polite" className="pointer-events-none fixed bottom-4 left-3 right-3 sm:left-auto sm:right-5 sm:w-96 z-[110] flex flex-col gap-2">
      {alerts.map((alert) => <div key={alert.id} className="pointer-events-auto flex items-start gap-3 rounded-xl border border-teal-100 bg-white p-3 shadow-xl">
        <button type="button" className="flex min-w-0 flex-1 items-start gap-3 text-left" onClick={() => { dismiss(alert.id); navigate("/chats", { state: { chatId: alert.chatId } }); }}>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-100 font-bold text-teal-800">{alert.sender.charAt(0).toUpperCase()}</span>
          <span className="min-w-0 flex-1"><span className="block truncate text-sm font-bold text-slate-900">{alert.sender}</span><span className="block line-clamp-2 break-words text-sm text-slate-600">{alert.content}</span><span className="text-xs text-slate-400">Just now</span></span>
        </button>
        <button type="button" aria-label="Dismiss notification" onClick={() => dismiss(alert.id)} className="rounded p-1 text-slate-500 hover:bg-slate-100">✕</button>
      </div>)}
    </div> */}
  </>;
}
