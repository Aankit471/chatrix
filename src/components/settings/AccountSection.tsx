"use client";

import Link from "next/link";
import type { PublicUser } from "@/types/auth";
import { SectionTitle, InfoRow } from "@/components/settings/SettingsUI";


interface Props { user: PublicUser; }

export default function AccountSection({ user }: Props) {
  return (
    <div className="space-y-6">
      <SectionTitle>Account</SectionTitle>
      <div className="rounded-2xl border border-white/10 bg-white/5 divide-y divide-white/10">
        <InfoRow label="Display Name" value={user.name} />
        <InfoRow label="Username" value={`@${user.username}`} />
        <InfoRow label="Email" value={user.email} />
        <InfoRow
          label="Account Created"
          value={new Date(user.createdAt).toLocaleDateString("en-US", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        />
        <InfoRow label="Role" value={user.role} />
      </div>
      <p className="text-xs text-gray-600">
        To change your name, username, or bio — visit the{" "}
        <Link
          href="/profile"
          className="text-cyan-400 hover:underline"
        >
          Profile
        </Link>{" "}

        page.
      </p>
    </div>
  );
}
