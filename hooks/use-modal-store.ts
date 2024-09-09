import type { Channel, ChannelType, Server } from "@prisma/client";
import { CallData } from "@/types/call";
import { MemberWithProfile } from "@/types/server";
import { create } from "zustand";

export type ModalType =
  | "createChannel"
  | "createServer"
  | "customizeServer"
  | "deleteMessage"
  | "deleteChannel"
  | "deleteServer"
  | "editChannel"
  | "editServer"
  | "invite"
  | "leaveServer"
  | "members"
  | "messageFile"
  | "incomingCall"
  | "outgoingCall"
  | "joinServer";

type ModalData = {
  server?: Server;
  channel?: Channel;
  channelType?: ChannelType;
  apiUrl?: string;
  query?: Record<string, any>;
  callData?: CallData;
  callee?: MemberWithProfile;
};

type ModalStore = {
  type: ModalType | null;
  data: ModalData;
  isOpen: boolean;
  onOpen: (type: ModalType, data?: ModalData) => void;
  onClose: () => void;
};

export const useModal = create<ModalStore>((set) => ({
  type: null,
  data: {},
  isOpen: false,
  onOpen: (type, data = {}) => set({ isOpen: true, type, data }),
  onClose: () => set({ isOpen: false, type: null, data: {} }),
}));
