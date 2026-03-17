"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { signOut, useSession } from "@/lib/auth/client";

export function UserButton() {
  const { data: session } = useSession();

  if (!session?.user) return null;

  return (
    <div className="flex items-center gap-4">
      <span className="text-sm text-muted-foreground">
        {session.user.name || session.user.email}
      </span>
      <Button variant="outline" size="sm" onClick={() => signOut()}>
        退出登录
      </Button>
    </div>
  );
}

export function AuthButton() {
  const { data: session } = useSession();

  if (session?.user) {
    return <UserButton />;
  }

  return (
    <div className="flex gap-2">
      <Link href="/sign-in">
        <Button variant="outline">登录</Button>
      </Link>
      <Link href="/sign-up">
        <Button>注册</Button>
      </Link>
    </div>
  );
}
