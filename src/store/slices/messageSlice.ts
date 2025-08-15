import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  isRead: boolean;
}

export interface Conversation {
  id: string;
  participants: {
    id: string;
    name: string;
    avatar?: string;
    userType: 'supplier' | 'vendor';
  }[];
  lastMessage: Message;
  unreadCount: number;
}

interface MessageState {
  conversations: Conversation[];
  messages: { [conversationId: string]: Message[] };
  activeConversation: string | null;
  isLoading: boolean;
}

const initialState: MessageState = {
  conversations: [],
  messages: {},
  activeConversation: null,
  isLoading: false,
};

const messageSlice = createSlice({
  name: 'messages',
  initialState,
  reducers: {
    setConversations: (state, action: PayloadAction<Conversation[]>) => {
      state.conversations = action.payload;
    },
    setMessages: (state, action: PayloadAction<{ conversationId: string; messages: Message[] }>) => {
      state.messages[action.payload.conversationId] = action.payload.messages;
    },
    addMessage: (state, action: PayloadAction<{ conversationId: string; message: Message }>) => {
      const { conversationId, message } = action.payload;
      if (!state.messages[conversationId]) {
        state.messages[conversationId] = [];
      }
      state.messages[conversationId].push(message);
      
      // Update conversation last message
      const conversation = state.conversations.find(c => c.id === conversationId);
      if (conversation) {
        conversation.lastMessage = message;
        if (message.senderId !== conversation.participants[0].id) {
          conversation.unreadCount += 1;
        }
      }
    },
    setActiveConversation: (state, action: PayloadAction<string | null>) => {
      state.activeConversation = action.payload;
      if (action.payload) {
        const conversation = state.conversations.find(c => c.id === action.payload);
        if (conversation) {
          conversation.unreadCount = 0;
        }
      }
    },
    markMessagesAsRead: (state, action: PayloadAction<string>) => {
      const messages = state.messages[action.payload];
      if (messages) {
        messages.forEach(message => {
          message.isRead = true;
        });
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
  },
});

export const {
  setConversations,
  setMessages,
  addMessage,
  setActiveConversation,
  markMessagesAsRead,
  setLoading,
} = messageSlice.actions;
export default messageSlice.reducer;