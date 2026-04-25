'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const defaultMessages = [
  'FREE DELIVERY ON ORDERS OVER £50',
];

export function AnnouncementBar() {
  const [messages, setMessages] = useState<string[]>(defaultMessages);

  useEffect(() => {
    async function loadMessages() {
      try {
        const res = await fetch('/api/content');
        const data = await res.json();
        if (data.messages && data.messages.length > 0) {
          setMessages(data.messages);
        }
      } catch {
        // keep defaults
      }
    }
    loadMessages();
  }, []);

  return (
    <div
      className="bg-primary text-white overflow-hidden relative z-50"
      role="marquee"
      aria-label="Announcements"
    >
      <div className="py-2.5 text-center">
        <span className="text-[11px] font-normal tracking-[0.15em] uppercase">
          {messages[0]}
        </span>
        {messages.length > 1 && (
          <Link
            href="/store"
            className="ml-4 text-[11px] font-normal tracking-[0.15em] uppercase underline underline-offset-2 hover:opacity-70 transition-opacity"
          >
            Shop Now
          </Link>
        )}
      </div>
    </div>
  );
}
