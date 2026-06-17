"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLoginMutation } from "@/store/api/authApi";
import { useAppDispatch } from "@/store/hooks";
import { setCredentials } from "@/store/slices/authSlice";
import { useAuthUser } from "@/hooks/useAuthUser";
import { loginSchema, type LoginValues } from "@/lib/validations";

export default function AdminLoginPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [login, { isLoading }] = useLoginMutation();
  const { isAuthenticated, isAdmin } = useAuthUser();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });

  useEffect(() => {
    if (isAuthenticated && isAdmin) router.replace("/admin");
  }, [isAuthenticated, isAdmin, router]);

  const onSubmit = async (values: LoginValues) => {
    try {
      const result = await login(values).unwrap();
      const role = result.user.role?.name;
      if (role !== "ADMIN" && role !== "SUPER_ADMIN") {
        toast.error("This account does not have admin access");
        return;
      }
      dispatch(setCredentials(result));
      toast.success(`Welcome back, ${result.user.firstName}`);
      router.replace("/admin");
    } catch (err) {
      const message =
        (err as { data?: { message?: string } })?.data?.message ||
        "Invalid email or password";
      toast.error(message);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary to-primary/70 p-4">
      <div className="w-full max-w-md rounded-2xl bg-background p-8 shadow-2xl">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
            <ShieldCheck className="h-6 w-6 text-primary" />
          </div>
          <h1 className="text-2xl font-bold">OCEANED Admin</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Sign in to manage the platform
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="admin@oceaned.com"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-xs text-destructive">{errors.email.message}</p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              {...register("password")}
            />
            {errors.password && (
              <p className="text-xs text-destructive">{errors.password.message}</p>
            )}
          </div>
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Sign in
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Default seeded admin: admin@oceaned.com · Password123!
        </p>
      </div>
    </div>
  );
}
