import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/admin/session';
import {
  dbGetContactMessages,
  dbUpdateContactMessage,
  dbDeleteContactMessage,
  dbGetUnreadMessageCount,
} from '@/lib/supabase/db';

function unauthorized() {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}

// GET — list messages + unread count
export async function GET(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return unauthorized();

  try {
    const url = new URL(req.url);
    const filter = url.searchParams.get('filter'); // 'unread' | 'archived' | null (all active)

    let filters: { is_read?: boolean; is_archived?: boolean } = { is_archived: false };
    if (filter === 'unread') filters = { is_read: false, is_archived: false };
    if (filter === 'archived') filters = { is_archived: true };

    const [messages, unreadCount] = await Promise.all([
      dbGetContactMessages(filters),
      dbGetUnreadMessageCount(),
    ]);

    return NextResponse.json({ messages, unreadCount });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

// PATCH — mark as read / archive
export async function PATCH(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return unauthorized();

  try {
    const body = (await req.json()) as { id?: string; is_read?: boolean; is_archived?: boolean };
    if (!body.id) {
      return NextResponse.json({ error: 'Message id is required.' }, { status: 400 });
    }

    const updates: { is_read?: boolean; is_archived?: boolean } = {};
    if (body.is_read !== undefined) updates.is_read = body.is_read;
    if (body.is_archived !== undefined) updates.is_archived = body.is_archived;

    const updated = await dbUpdateContactMessage(body.id, updates);
    return NextResponse.json({ message: updated });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

// DELETE — permanently delete a message
export async function DELETE(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return unauthorized();

  try {
    const body = (await req.json()) as { id?: string };
    if (!body.id) {
      return NextResponse.json({ error: 'Message id is required.' }, { status: 400 });
    }

    await dbDeleteContactMessage(body.id);
    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
