'use client';

import { useState, useEffect, useCallback } from 'react';
import { Loader2, Mail, MailOpen, Archive, Trash2, ArrowLeft, RefreshCw } from 'lucide-react';

interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  is_archived: boolean;
  created_at: string;
}

type Filter = 'inbox' | 'unread' | 'archived';

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<Filter>('inbox');
  const [selected, setSelected] = useState<Message | null>(null);
  const [unreadCount, setUnreadCount] = useState(0);

  const fetchMessages = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const param = filter === 'inbox' ? '' : `?filter=${filter}`;
      const res = await fetch(`/api/admin/messages${param}`);
      const data = (await res.json().catch(() => null)) as
        | { messages?: Message[]; unreadCount?: number; error?: string }
        | null;

      if (!res.ok) {
        setError(data?.error || 'Failed to load messages.');
        return;
      }

      setMessages(data?.messages ?? []);
      setUnreadCount(data?.unreadCount ?? 0);
    } catch {
      setError('Failed to load messages.');
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  const markRead = async (msg: Message) => {
    if (msg.is_read) return;
    try {
      await fetch('/api/admin/messages', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: msg.id, is_read: true }),
      });
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, is_read: true } : m))
      );
      setUnreadCount((c) => Math.max(0, c - 1));
      if (selected?.id === msg.id) setSelected({ ...msg, is_read: true });
    } catch { /* silent */ }
  };

  const toggleArchive = async (msg: Message) => {
    try {
      await fetch('/api/admin/messages', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: msg.id, is_archived: !msg.is_archived }),
      });
      setMessages((prev) => prev.filter((m) => m.id !== msg.id));
      if (selected?.id === msg.id) setSelected(null);
    } catch { /* silent */ }
  };

  const deleteMessage = async (msg: Message) => {
    if (!confirm('Permanently delete this message?')) return;
    try {
      await fetch('/api/admin/messages', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: msg.id }),
      });
      setMessages((prev) => prev.filter((m) => m.id !== msg.id));
      if (selected?.id === msg.id) setSelected(null);
    } catch { /* silent */ }
  };

  const openMessage = (msg: Message) => {
    setSelected(msg);
    markRead(msg);
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - d.getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}d ago`;
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  // ── DETAIL VIEW ──
  if (selected) {
    return (
      <div className="space-y-6">
        <button
          onClick={() => setSelected(null)}
          className="flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Inbox
        </button>

        <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6 pb-6 border-b border-border-light">
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-1">{selected.subject}</h2>
              <p className="text-sm text-muted">
                From <span className="font-medium text-foreground">{selected.name}</span> &lt;{selected.email}&gt;
              </p>
              <p className="text-xs text-muted mt-1">{formatDate(selected.created_at)}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => toggleArchive(selected)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-surface-alt transition-colors"
              >
                <Archive className="w-3.5 h-3.5" />
                {selected.is_archived ? 'Unarchive' : 'Archive'}
              </button>
              <button
                onClick={() => deleteMessage(selected)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-100 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </div>
          </div>

          {/* Message body */}
          <div className="prose prose-sm max-w-none text-foreground whitespace-pre-wrap leading-relaxed">
            {selected.message}
          </div>

          {/* Quick reply link */}
          <div className="mt-8 pt-6 border-t border-border-light">
            <a
              href={`mailto:${selected.email}?subject=Re: ${encodeURIComponent(selected.subject)}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-white font-semibold text-sm rounded-xl hover:bg-accent-dark transition-colors"
            >
              <Mail className="w-4 h-4" /> Reply via Email
            </a>
          </div>
        </div>
      </div>
    );
  }

  // ── LIST VIEW ──
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-[var(--font-heading)] text-2xl font-bold text-primary uppercase">
          Messages
          {unreadCount > 0 && (
            <span className="ml-2 inline-flex items-center justify-center w-6 h-6 bg-accent text-white text-xs font-bold rounded-full">
              {unreadCount}
            </span>
          )}
        </h1>
        <p className="text-sm text-muted">Customer enquiries from the contact form</p>
      </div>

      {/* Filter tabs + refresh */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex gap-1 bg-surface-alt p-1 rounded-xl">
          {([
            { key: 'inbox', label: 'Inbox' },
            { key: 'unread', label: 'Unread' },
            { key: 'archived', label: 'Archived' },
          ] as const).map((t) => (
            <button
              key={t.key}
              onClick={() => { setFilter(t.key); setSelected(null); }}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                filter === t.key ? 'bg-white text-primary shadow-sm' : 'text-muted hover:text-foreground'
              }`}
            >
              {t.label}
              {t.key === 'unread' && unreadCount > 0 && (
                <span className="ml-1.5 inline-flex items-center justify-center w-5 h-5 bg-accent text-white text-[10px] font-bold rounded-full">
                  {unreadCount}
                </span>
              )}
            </button>
          ))}
        </div>
        <button
          onClick={fetchMessages}
          className="p-2 rounded-lg border border-border hover:bg-surface-alt text-muted hover:text-foreground transition-colors"
          title="Refresh"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
      )}

      {/* Messages list */}
      <div className="rounded-2xl border border-border bg-surface overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-accent" />
          </div>
        ) : messages.length === 0 ? (
          <div className="px-5 py-20 text-center text-sm text-muted">
            {filter === 'archived' ? 'No archived messages.' : 'No messages yet.'}
          </div>
        ) : (
          <div className="divide-y divide-border-light">
            {messages.map((msg) => (
              <button
                key={msg.id}
                onClick={() => openMessage(msg)}
                className={`w-full text-left px-5 py-4 hover:bg-surface-alt/50 transition-colors flex items-start gap-4 ${
                  !msg.is_read ? 'bg-accent/[0.03]' : ''
                }`}
              >
                <div className="mt-1 flex-shrink-0">
                  {msg.is_read ? (
                    <MailOpen className="w-4 h-4 text-muted" />
                  ) : (
                    <Mail className="w-4 h-4 text-accent" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <p className={`text-sm truncate ${!msg.is_read ? 'font-semibold text-foreground' : 'text-foreground'}`}>
                      {msg.name}
                    </p>
                    <span className="text-xs text-muted whitespace-nowrap flex-shrink-0">{formatDate(msg.created_at)}</span>
                  </div>
                  <p className={`text-sm truncate ${!msg.is_read ? 'font-medium text-foreground' : 'text-muted'}`}>
                    {msg.subject}
                  </p>
                  <p className="text-xs text-muted truncate mt-0.5">{msg.message}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
