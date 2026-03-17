"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { signOut, useSession } from "@/lib/auth/client";
import { trpc } from "@/lib/trpc/provider";

export default function HomePage() {
  const { data: session } = useSession();
  const { data: posts, isLoading } = trpc.posts.list.useQuery();

  return (
    <div className="container mx-auto py-10">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">AI-First 模板</h1>
        <div className="flex items-center gap-4">
          {session?.user ? (
            <>
              <span className="text-sm text-muted-foreground">
                {session.user.name || session.user.email}
              </span>
              <Link href="/posts/new">
                <Button>创建文章</Button>
              </Link>
              <Button variant="outline" onClick={() => signOut()}>
                退出登录
              </Button>
            </>
          ) : (
            <>
              <Link href="/sign-in">
                <Button variant="outline">登录</Button>
              </Link>
              <Link href="/sign-up">
                <Button>注册</Button>
              </Link>
            </>
          )}
        </div>
      </header>

      <main>
        <h2 className="text-2xl font-semibold mb-4">文章列表</h2>
        {isLoading ? (
          <p className="text-muted-foreground">加载中...</p>
        ) : posts?.length === 0 ? (
          <p className="text-muted-foreground">暂无文章</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {posts?.map((post) => (
              <Card key={post.id}>
                <CardHeader>
                  <CardTitle className="line-clamp-1">{post.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    {post.content}
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    {post.createdAt
                      ? new Date(post.createdAt).toLocaleDateString("zh-CN")
                      : ""}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
