"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Loader2, Plus, Save, Send } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import {
  useCreatePostMutation,
  useGetPostQuery,
  useUpdatePostMutation,
} from "@/store/api/postsApi";
import {
  useGetCategoriesQuery,
  useGetTagsQuery,
  useCreateTagMutation,
} from "@/store/api/taxonomyApi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import RichTextEditor from "./RichTextEditor";
import ImageUpload from "./ImageUpload";
import { postSchema, type PostValues } from "@/lib/validations";
import { cn } from "@/lib/utils";

export default function PostEditor({ postId }: { postId?: string }) {
  const router = useRouter();
  const isEdit = Boolean(postId);

  const { data: post, isLoading: loadingPost } = useGetPostQuery(postId!, {
    skip: !postId,
  });
  const { data: categories } = useGetCategoriesQuery();
  const { data: tags } = useGetTagsQuery();
  const [createPost, { isLoading: creating }] = useCreatePostMutation();
  const [updatePost, { isLoading: updating }] = useUpdatePostMutation();
  const [createTag] = useCreateTagMutation();

  const [newTag, setNewTag] = useState("");

  const {
    register,
    handleSubmit,
    control,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<PostValues>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      title: "",
      slug: "",
      content: "",
      featured_image_url: "",
      status: "DRAFT",
      is_featured: false,
      seo_meta_title: "",
      seo_meta_description: "",
      category_ids: [],
      tag_ids: [],
    },
  });

  useEffect(() => {
    if (post) {
      reset({
        title: post.title,
        slug: post.slug,
        content: post.content,
        featured_image_url: post.featured_image_url ?? "",
        status: post.status,
        scheduled_at: post.scheduled_at ?? "",
        is_featured: post.is_featured,
        seo_meta_title: post.seo_meta_title ?? "",
        seo_meta_description: post.seo_meta_description ?? "",
        category_ids: post.categories?.map((c) => c.id) ?? [],
        tag_ids: post.tags?.map((t) => t.id) ?? [],
      });
    }
  }, [post, reset]);

  const status = watch("status");
  const selectedCategories = watch("category_ids") ?? [];
  const selectedTags = watch("tag_ids") ?? [];

  const toggleCategory = (id: string) => {
    const next = selectedCategories.includes(id)
      ? selectedCategories.filter((c) => c !== id)
      : [...selectedCategories, id];
    setValue("category_ids", next, { shouldDirty: true });
  };

  const toggleTag = (id: string) => {
    const next = selectedTags.includes(id)
      ? selectedTags.filter((t) => t !== id)
      : [...selectedTags, id];
    setValue("tag_ids", next, { shouldDirty: true });
  };

  const addTag = async () => {
    const name = newTag.trim();
    if (!name) return;
    try {
      const tag = await createTag({ name }).unwrap();
      setValue("tag_ids", [...selectedTags, tag.id], { shouldDirty: true });
      setNewTag("");
    } catch {
      toast.error("Could not create tag");
    }
  };

  const submit = async (values: PostValues, overrideStatus?: PostValues["status"]) => {
    const body = {
      title: values.title,
      slug: values.slug || undefined,
      content: values.content,
      featured_image_url: values.featured_image_url || undefined,
      status: overrideStatus ?? values.status,
      scheduled_at:
        (overrideStatus ?? values.status) === "SCHEDULED"
          ? values.scheduled_at || undefined
          : undefined,
      is_featured: values.is_featured,
      seo_meta_title: values.seo_meta_title || undefined,
      seo_meta_description: values.seo_meta_description || undefined,
      category_ids: values.category_ids,
      tag_ids: values.tag_ids,
    };
    try {
      if (isEdit && postId) {
        await updatePost({ id: postId, body }).unwrap();
        toast.success("Post updated");
      } else {
        await createPost(body).unwrap();
        toast.success("Post created");
      }
      router.push("/admin/posts");
    } catch (err) {
      const message =
        (err as { data?: { message?: string } })?.data?.message ||
        "Could not save post";
      toast.error(Array.isArray(message) ? message[0] : message);
    }
  };

  if (isEdit && loadingPost) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  const saving = creating || updating;

  return (
    <form onSubmit={handleSubmit((v) => submit(v))} className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" size="icon">
            <Link href="/admin/posts">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <h1 className="text-2xl font-bold">
            {isEdit ? "Edit post" : "New post"}
          </h1>
        </div>
        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={saving}
            onClick={handleSubmit((v) => submit(v, "DRAFT"))}
          >
            <Save className="mr-1 h-4 w-4" /> Save draft
          </Button>
          <Button
            type="button"
            disabled={saving}
            onClick={handleSubmit((v) => submit(v, "PUBLISHED"))}
          >
            {saving ? (
              <Loader2 className="mr-1 h-4 w-4 animate-spin" />
            ) : (
              <Send className="mr-1 h-4 w-4" />
            )}
            Publish
          </Button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Main column */}
        <div className="space-y-5 lg:col-span-2">
          <Card>
            <CardContent className="space-y-4 pt-6">
              <div className="space-y-1.5">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  placeholder="An attention-grabbing headline"
                  className="text-lg font-semibold"
                  {...register("title")}
                />
                {errors.title && (
                  <p className="text-xs text-destructive">{errors.title.message}</p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="slug">Slug (optional)</Label>
                <Input
                  id="slug"
                  placeholder="auto-generated-from-title"
                  {...register("slug")}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Content</CardTitle>
            </CardHeader>
            <CardContent>
              <Controller
                control={control}
                name="content"
                render={({ field }) => (
                  <RichTextEditor value={field.value} onChange={field.onChange} />
                )}
              />
              {errors.content && (
                <p className="mt-2 text-xs text-destructive">
                  {errors.content.message}
                </p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">SEO</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="seo_meta_title">Meta title</Label>
                <Input id="seo_meta_title" {...register("seo_meta_title")} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="seo_meta_description">Meta description</Label>
                <Textarea
                  id="seo_meta_description"
                  rows={2}
                  {...register("seo_meta_description")}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Publish settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label>Status</Label>
                <Controller
                  control={control}
                  name="status"
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="DRAFT">Draft</SelectItem>
                        <SelectItem value="PUBLISHED">Published</SelectItem>
                        <SelectItem value="SCHEDULED">Scheduled</SelectItem>
                        <SelectItem value="ARCHIVED">Archived</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>
              {status === "SCHEDULED" && (
                <div className="space-y-1.5">
                  <Label htmlFor="scheduled_at">Publish date</Label>
                  <Input
                    id="scheduled_at"
                    type="datetime-local"
                    {...register("scheduled_at")}
                  />
                </div>
              )}
              <div className="flex items-center justify-between">
                <Label htmlFor="is_featured">Feature on homepage</Label>
                <Controller
                  control={control}
                  name="is_featured"
                  render={({ field }) => (
                    <Switch
                      id="is_featured"
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  )}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Featured image</CardTitle>
            </CardHeader>
            <CardContent>
              <Controller
                control={control}
                name="featured_image_url"
                render={({ field }) => (
                  <ImageUpload
                    value={field.value}
                    onChange={field.onChange}
                    label=""
                  />
                )}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Categories</CardTitle>
            </CardHeader>
            <CardContent>
              {categories && categories.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {categories.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => toggleCategory(c.id)}
                      className={cn(
                        "rounded-full border px-3 py-1 text-sm transition-colors",
                        selectedCategories.includes(c.id)
                          ? "border-primary bg-primary text-primary-foreground"
                          : "hover:border-primary/40",
                      )}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No categories yet.{" "}
                  <Link href="/admin/categories" className="text-primary underline">
                    Create one
                  </Link>
                </p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Tags</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex gap-2">
                <Input
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addTag();
                    }
                  }}
                  placeholder="Add a tag…"
                />
                <Button type="button" variant="outline" size="icon" onClick={addTag}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {tags?.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => toggleTag(t.id)}
                    className={cn(
                      "rounded-full border px-3 py-1 text-sm transition-colors",
                      selectedTags.includes(t.id)
                        ? "border-primary bg-primary text-primary-foreground"
                        : "hover:border-primary/40",
                    )}
                  >
                    #{t.name}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </form>
  );
}
