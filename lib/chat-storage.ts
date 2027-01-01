export type ChatMessage = { role: 'user' | 'assistant'; content: string };

export type ChatSession = {
  id: string;
  name: string;
  messages: ChatMessage[];
  createdAt: number;
  updatedAt: number;
};

export type ChatStore = {
  activeChatId: string;
  chats: ChatSession[];
};

export const CHAT_STORE_KEY = 'travelright:chats';
export const LEGACY_MESSAGES_KEY = 'messages';
const LEGACY_ACTIVE_CHAT_KEY = 'travelright:active-chat';
export const DEFAULT_CHAT_NAME = 'New chat';

export function deriveChatTitle(text: string, maxLen = 48): string {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return DEFAULT_CHAT_NAME;
  if (cleaned.length <= maxLen) return cleaned;
  return `${cleaned.slice(0, maxLen).trim()}…`;
}

export function createEmptyStore(): ChatStore {
  return { activeChatId: '', chats: [] };
}

export function clearLocalChatStorage(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(CHAT_STORE_KEY);
    localStorage.removeItem(LEGACY_MESSAGES_KEY);
    localStorage.removeItem(LEGACY_ACTIVE_CHAT_KEY);
  } catch {
    // storage unavailable
  }
}

export function getActiveChat(store: ChatStore): ChatSession | null {
  if (store.chats.length === 0) return null;
  return (
    store.chats.find((c) => c.id === store.activeChatId) ?? store.chats[0]
  );
}

export function updateChatInStore(
  store: ChatStore,
  chatId: string,
  patch: Partial<Pick<ChatSession, 'name' | 'messages'>>,
): ChatStore {
  const now = Date.now();
  const chats = store.chats.map((c) =>
    c.id === chatId
      ? {
          ...c,
          ...patch,
          updatedAt: patch.messages || patch.name ? now : c.updatedAt,
        }
      : c,
  );
  if (patch.messages || patch.name) {
    chats.sort((a, b) => b.updatedAt - a.updatedAt);
  }
  return { ...store, chats };
}

export function addChatToStore(store: ChatStore, chat: ChatSession): ChatStore {
  return {
    activeChatId: chat.id,
    chats: [chat, ...store.chats.filter((existing) => existing.id !== chat.id)],
  };
}

export function setActiveChat(store: ChatStore, chatId: string): ChatStore {
  if (!store.chats.some((c) => c.id === chatId)) return store;
  return { ...store, activeChatId: chatId };
}

export function replaceChatInStore(
  store: ChatStore,
  chat: ChatSession,
): ChatStore {
  const exists = store.chats.some((c) => c.id === chat.id);
  const chats = exists
    ? store.chats.map((c) => (c.id === chat.id ? chat : c))
    : [chat, ...store.chats];
  chats.sort((a, b) => b.updatedAt - a.updatedAt);
  return { ...store, chats };
}

export function deleteChatFromStore(store: ChatStore, chatId: string): ChatStore {
  if (!store.chats.some((c) => c.id === chatId)) return store;

  const remaining = store.chats.filter((c) => c.id !== chatId);
  if (remaining.length === 0) return createEmptyStore();

  return {
    activeChatId:
      store.activeChatId === chatId ? remaining[0].id : store.activeChatId,
    chats: remaining,
  };
}
