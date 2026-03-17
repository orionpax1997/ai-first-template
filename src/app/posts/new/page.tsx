"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc/provider";

const postSchema = z.object({
  title: z.string().min(1, "请输入标题").max(200, "标题不能超过200个字符"),
  content: z.string().min(1, "请输入内容"),
});

type PostForm = z.infer<typeof postSchema>;

export default function NewPostPage() {
  const router = useRouter();
  const utils = trpc.useUtils();
  const { mutate, isPending } = trpc.posts.create.useMutation({
    onSuccess: () => {
      utils.posts.list.invalidate();
      router.push("/");
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PostForm>({
    resolver: zodResolver(postSchema),
  });

  const onSubmit = (data: PostForm) => {
    mutate(data);
  };

  return (
    <div className="container mx-auto max-w-2xl py-10">
      <div className="mb-6">
        <Link
          href="/"
          className="text-sm text-muted-foreground hover:underline"
        >
          ← 返回
        </Link>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>创建新文章</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Input {...register("title")} placeholder="文章标题" />
              {errors.title && (
                <p className="text-sm text-red-500">{errors.title.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Textarea
                {...register("content")}
                placeholder="文章内容"
                rows={10}
              />
              {errors.content && (
                <p className="text-sm text-red-500">{errors.content.message}</p>
              )}
            </div>
            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? "发布中..." : "发布文章"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
