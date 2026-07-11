import { Suspense } from "react";
import { getCurrentUser } from "@/lib/session";

import type { PublicUser } from "@/types/auth";
import FriendProfileClient from "@/components/profile/FriendProfileClient";

interface PageProps {
  params: { userId: string };
}

export default async function FriendProfilePage({ params }: PageProps) {
  const viewer = await getCurrentUser();

  return (
    <Suspense
      fallback={
        <div className="flex flex-1 flex-col items-center justify-center p-6 text-gray-400">
          Loading profile…
        </div>
      }
    >
      <FriendProfileClient viewer={viewer as PublicUser} targetUserId={params.userId} />
    </Suspense>
  );
}

