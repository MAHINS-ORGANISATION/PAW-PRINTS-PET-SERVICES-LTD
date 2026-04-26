export type UserProfile = {
  displayName: string;
  email: string;
  phone: string;
  company: string;
  /** Single emoji as avatar */
  avatarEmoji: string;
  addressLine: string;
};

export const EMOJI_AVATAR_OPTIONS = ['🧑', '👤', '👨', '👩', '🧔', '👴', '👵', '🙂', '👨‍💼', '👩‍💼'] as const;

export const emptyProfile = (): UserProfile => ({
  displayName: '',
  email: '',
  phone: '',
  company: '',
  avatarEmoji: '🧑',
  addressLine: '',
});

export const isProfileComplete = (p: UserProfile | null): boolean => {
  if (!p) return false;
  const n = p.displayName.trim();
  const e = p.email.trim();
  return n.length > 0 && e.length > 0;
};
