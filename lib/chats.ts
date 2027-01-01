import { sql } from '@/lib/db';
import {
  cacheDel,
  cacheGet,
  cacheSet,
  chatCacheKey,
  chatListCacheKey,
} from '@/lib/cache';
import {
  DEFAULT_CHAT_NAME,
  type ChatMessage,
  type ChatSession,
} from '@/lib/chat-storage';

type ChatRow = {
  id: string;
  name: string;
  created_at: string | Date;
  updated_at: string | Date;
};

type MessageRow = {
  role: 'user' | 'assistant';
  content: string;
};

function toMillis(value: string | Date): number {
  return value instanceof Date ? value.getTime() : new Date(value).getTime();
}

function mapChat(row: ChatRow, messages: ChatMessage[] = []): ChatSession {
  return {
    id: row.id,
    name: row.name,
    messages,
    createdAt: toMillis(row.created_at),
    updatedAt: toMillis(row.updated_at),
  };
}

export async function invalidateChatCache(userId: string, chatId?: string) {
  const keys = [chatListCacheKey(userId)];
  if (chatId) keys.push(chatCacheKey(userId, chatId));
  await cacheDel(...keys);
}

export async function listChatsForUser(userId: string): Promise<ChatSession[]> {
  const cached = await cacheGet<ChatSession[]>(chatListCacheKey(userId));
  if (cached) return cached;

  const rows = (await sql`
    SELECT id, name, created_at, updated_at
    FROM chats
    WHERE user_id = ${userId}
    ORDER BY updated_at DESC
  `) as ChatRow[];

  const chats = rows.map((row) => mapChat(row));
  await cacheSet(chatListCacheKey(userId), chats);
  return chats;
}

export async function getChatForUser(
  userId: string,
  chatId: string,
): Promise<ChatSession | null> {
  const cached = await cacheGet<ChatSession>(chatCacheKey(userId, chatId));
  if (cached) return cached;

  const chatRows = (await sql`
    SELECT id, name, created_at, updated_at
    FROM chats
    WHERE id = ${chatId} AND user_id = ${userId}
    LIMIT 1
  `) as ChatRow[];

  if (!chatRows[0]) return null;

  const messageRows = (await sql`
    SELECT role, content
    FROM chat_messages
    WHERE chat_id = ${chatId}
    ORDER BY created_at ASC
  `) as MessageRow[];

  const chat = mapChat(
    chatRows[0],
    messageRows.map((message) => ({
      role: message.role,
      content: message.content,
    })),
  );
  await cacheSet(chatCacheKey(userId, chatId), chat);
  return chat;
}

export async function createChatForUser(
  userId: string,
  name = DEFAULT_CHAT_NAME,
): Promise<ChatSession> {
  const rows = (await sql`
    INSERT INTO chats (user_id, name)
    VALUES (${userId}, ${name})
    RETURNING id, name, created_at, updated_at
  `) as ChatRow[];

  const chat = mapChat(rows[0]);
  await invalidateChatCache(userId, chat.id);
  await cacheSet(chatCacheKey(userId, chat.id), chat);
  return chat;
}

export async function ensureUserHasChat(userId: string): Promise<ChatSession[]> {
  const chats = await listChatsForUser(userId);
  if (chats.length > 0) return chats;
  const chat = await createChatForUser(userId);
  return [chat];
}

export async function deleteChatForUser(
  userId: string,
  chatId: string,
): Promise<boolean> {
  const rows = (await sql`
    DELETE FROM chats
    WHERE id = ${chatId} AND user_id = ${userId}
    RETURNING id
  `) as { id: string }[];

  if (!rows[0]) return false;

  await invalidateChatCache(userId, chatId);
  return true;
}

export async function renameChatForUser(
  userId: string,
  chatId: string,
  name: string,
): Promise<ChatSession | null> {
  const rows = (await sql`
    UPDATE chats
    SET name = ${name}, updated_at = now()
    WHERE id = ${chatId} AND user_id = ${userId}
    RETURNING id, name, created_at, updated_at
  `) as ChatRow[];

  if (!rows[0]) return null;

  await invalidateChatCache(userId, chatId);
  return getChatForUser(userId, chatId);
}

export async function appendChatMessage(
  userId: string,
  chatId: string,
  message: ChatMessage,
  name?: string,
): Promise<ChatSession | null> {
  const owned = (await sql`
    SELECT id
    FROM chats
    WHERE id = ${chatId} AND user_id = ${userId}
    LIMIT 1
  `) as { id: string }[];

  if (!owned[0]) return null;

  await sql`
    INSERT INTO chat_messages (chat_id, role, content)
    VALUES (${chatId}, ${message.role}, ${message.content})
  `;

  if (name) {
    await sql`
      UPDATE chats
      SET name = ${name}, updated_at = now()
      WHERE id = ${chatId} AND user_id = ${userId}
    `;
  } else {
    await sql`
      UPDATE chats
      SET updated_at = now()
      WHERE id = ${chatId} AND user_id = ${userId}
    `;
  }

  await invalidateChatCache(userId, chatId);
  return getChatForUser(userId, chatId);
}
