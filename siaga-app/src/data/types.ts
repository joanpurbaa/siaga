import type { CategoryKey, StatusKey } from '@/constants/theme';

export interface PointItem {
  id: string;
  cat: CategoryKey;
  name: string;
  short: string;
  addr: string;
  lngLat: [number, number];
  distanceMeters: number;
  distanceLabel: string;
  walkMinutes?: number;
  bearingDeg: number;
  compassLabel: string;
  status: StatusKey;
  statusLabel?: string;
  cap?: [number, number];
  hours?: string;
  services?: string[];
  note?: string;
  phone?: string;
  radius?: number;
  updatedAt: string;
  updatedAgo: string;
}

export type AnnouncementLevel = 'darurat' | 'peringatan' | 'info';

export interface AnnouncementItem {
  id: string;
  level: AnnouncementLevel;
  at: string;
  text: string;
  short: string;
}

export interface PackageMeta {
  id: number;
  issuedAt: string;
  issuedBy: string;
  pointCount: number;
  sizeLabel: string;
  qrParts: number;
  fingerprint: string;
}

export type FamilyMemberState = 'aman' | 'bantuan' | 'kabar' | 'belum';

export interface FamilyMember {
  id: string;
  name: string;
  isSelf?: boolean;
  state: FamilyMemberState;
  lastSeen: string;
  note?: string;
}

export interface FamilyMessage {
  id: string;
  senderName: string;
  text: string;
  time: string;
  deliveryLabel: 'Tersimpan di HP ini' | 'Dititipkan lewat HP lain' | 'Terkirim';
}

export interface FamilyGroup {
  name: string;
  joinCode: string;
  addCode: string;
  members: FamilyMember[];
  messages: FamilyMessage[];
}

export interface OfficerProfile {
  name: string;
  postId: string;
  postName: string;
  deviceCode: string;
  validUntil: string;
  expired?: boolean;
}

export interface OfficerSubmission {
  id: string;
  time: string;
  title: string;
  summary: string;
  delivery: 'sudah' | 'tunggu';
  deliveryLabel: string;
}
