"use client"

import { UserRound } from "lucide-react"

export function ProfileAvatar({ partner = false }: { partner?: boolean }) {
  return (
    <span className={partner ? "profile-avatar profile-avatar-partner" : "profile-avatar profile-avatar-self"} aria-hidden="true">
      <UserRound />
    </span>
  )
}

export function AvatarStack({ label }: { label?: string }) {
  return (
    <span className="avatar-stack" role={label ? "group" : undefined} aria-label={label}>
      <ProfileAvatar />
      <ProfileAvatar partner />
    </span>
  )
}
