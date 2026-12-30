import type { ChatMessage, ChatStore } from '@/lib/chat-storage';

export const LOGIN_REQUIRED_CODE = 'LOGIN_REQUIRED';

export function countAssistantMessages(messages: ChatMessage[]): number {
  return messages.filter((m) => m.role === 'assistant').length;
}

/** Guest has already received at least one assistant reply (any chat). */
export function guestHasUsedFreeReplyInStore(store: ChatStore): boolean {
  return store.chats.some((chat) => countAssistantMessages(chat.messages) > 0);
}

/** Guests may only request a reply for their first user message (no prior assistant in payload). */
export function canGuestPostChatMessages(messages: ChatMessage[]): boolean {
  const userCount = messages.filter((m) => m.role === 'user').length;
  const assistantCount = countAssistantMessages(messages);
  return userCount === 1 && assistantCount === 0;
}

export function guestLoginRequired(
  store: ChatStore | null,
  isAuthenticated: boolean,
): boolean {
  if (isAuthenticated) return false;
  if (!store) return false;
  return guestHasUsedFreeReplyInStore(store);
}