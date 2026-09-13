import type { UserProfile } from "@/templates/second/types/account";
import Avatar from "@/templates/second/components/ui/Avatar";

interface ProfileHeaderCardProps {
  profile: UserProfile;
  onEditClick?: () => void;
  /** Receives the chosen file when the shopper picks a new photo. */
  onAvatarChange?: (file: File) => void;
  verifiedLabel?: string;
  editLabel?: string;
}

export default function ProfileHeaderCard({
  profile,
  onEditClick,
  onAvatarChange,
  verifiedLabel = "Verified Member",
  editLabel = "Edit Profile",
}: ProfileHeaderCardProps) {
  return (
    <div className="rounded-xl border border-border bg-surface p-6 sm:p-8 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        {/* Left: Avatar & Info */}
        <div className="flex items-center gap-5">
          {/* Avatar Container with Edit Camera Badge */}
          <div className="relative h-20 w-20 shrink-0">
            <Avatar
              src={profile.avatarUrl}
              initials={profile.avatarInitials}
              name={profile.fullName}
              size={80}
              className="h-20 w-20 border-2 border-brand/20 text-2xl"
            />
            <label
              aria-label="Change profile photo"
              className="absolute -bottom-1 -right-1 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-brand text-white shadow-sm transition-colors hover:bg-brand-strong"
            >
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) onAvatarChange?.(file);
                }}
              />
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </label>
          </div>

          <div className="flex flex-col gap-1">
            <h2 className="text-xl sm:text-2xl font-bold text-ink tracking-tight">
              {profile.fullName}
            </h2>
            <p className="text-sm text-muted">{profile.email}</p>
            <div className="mt-1 flex items-center gap-3 text-xs font-medium text-subtle">
              {profile.isVerified && (
                <>
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    {verifiedLabel}
                  </span>
                  <span>•</span>
                </>
              )}
              <span>Joined {profile.memberSince}</span>
            </div>
          </div>
        </div>

        {/* Right Action: Edit Profile */}
        <div className="flex items-center gap-3 self-start sm:self-center">
          <button
            type="button"
            onClick={onEditClick}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-brand text-brand hover:bg-brand hover:text-white text-sm font-semibold transition-all duration-200 cursor-pointer"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
            <span>{editLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
