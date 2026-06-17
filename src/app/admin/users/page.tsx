"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2, Loader2, Search } from "lucide-react";
import { toast } from "sonner";
import {
  useGetUsersQuery,
  useCreateUserMutation,
  useDeleteUserMutation,
} from "@/store/api/usersApi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { userSchema, type UserValues } from "@/lib/validations";
import { authorName } from "@/lib/format";
import { useAuthUser } from "@/hooks/useAuthUser";

const ROLE_LABELS: Record<string, string> = {
  STUDENT: "Student",
  ADMIN: "Admin",
  SUPER_ADMIN: "Super Admin",
};

export default function AdminUsersPage() {
  const { isSuperAdmin } = useAuthUser();
  const [search, setSearch] = useState("");
  const [term, setTerm] = useState("");
  const [open, setOpen] = useState(false);

  const { data, isLoading } = useGetUsersQuery({ search: term || undefined, limit: 50 });
  const [createUser, { isLoading: creating }] = useCreateUserMutation();
  const [deleteUser] = useDeleteUserMutation();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<UserValues>({
    resolver: zodResolver(userSchema),
    defaultValues: { roleId: 1 },
  });

  const users = data?.data ?? [];

  const onCreate = async (values: UserValues) => {
    try {
      await createUser({
        ...values,
        phoneNumber: values.phoneNumber || undefined,
        country: values.country || undefined,
      }).unwrap();
      toast.success("User created");
      reset({ roleId: 1 });
      setOpen(false);
    } catch (err) {
      const m = (err as { data?: { message?: string } })?.data?.message;
      toast.error(Array.isArray(m) ? m[0] : m || "Could not create user");
    }
  };

  const onDelete = async (id: string) => {
    try {
      await deleteUser(id).unwrap();
      toast.success("User removed");
    } catch {
      toast.error("Could not remove user");
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Users</h1>
          <p className="text-sm text-muted-foreground">
            Manage students, admins and their access.
          </p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-1 h-4 w-4" /> Add user
            </Button>
          </DialogTrigger>
          <DialogContent>
            <form onSubmit={handleSubmit(onCreate)}>
              <DialogHeader>
                <DialogTitle>Create a new user</DialogTitle>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4 py-4">
                <Field label="First name" error={errors.firstName?.message}>
                  <Input {...register("firstName")} />
                </Field>
                <Field label="Last name" error={errors.lastName?.message}>
                  <Input {...register("lastName")} />
                </Field>
                <div className="col-span-2">
                  <Field label="Email" error={errors.email?.message}>
                    <Input type="email" {...register("email")} />
                  </Field>
                </div>
                <div className="col-span-2">
                  <Field label="Password" error={errors.password?.message}>
                    <Input type="text" {...register("password")} placeholder="Min 8 chars, mixed case + number" />
                  </Field>
                </div>
                <Field label="Role" error={errors.roleId?.message}>
                  <Select
                    defaultValue="1"
                    onValueChange={(v) => setValue("roleId", Number(v))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Student</SelectItem>
                      <SelectItem value="2">Admin</SelectItem>
                      {isSuperAdmin && (
                        <SelectItem value="3">Super Admin</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </Field>
                <Field label="Country">
                  <Input {...register("country")} />
                </Field>
              </div>
              <DialogFooter>
                <Button type="submit" disabled={creating}>
                  {creating && <Loader2 className="mr-1 h-4 w-4 animate-spin" />}
                  Create user
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setTerm(search);
        }}
        className="relative max-w-sm"
      >
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search users…"
          className="pl-9"
        />
      </form>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead className="w-28">Role</TableHead>
              <TableHead className="w-24">Status</TableHead>
              <TableHead className="w-16 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell colSpan={5}>
                    <Skeleton className="h-6 w-full" />
                  </TableCell>
                </TableRow>
              ))
            ) : users.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="py-10 text-center text-muted-foreground">
                  No users found.
                </TableCell>
              </TableRow>
            ) : (
              users.map((u) => (
                <TableRow key={u.id}>
                  <TableCell className="font-medium">{authorName(u)}</TableCell>
                  <TableCell className="text-muted-foreground">{u.email}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">
                      {ROLE_LABELS[u.role?.name ?? ""] ?? u.role?.name ?? "—"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {u.isActive ? (
                      <span className="text-sm text-green-600">Active</span>
                    ) : (
                      <span className="text-sm text-muted-foreground">Inactive</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button size="icon" variant="ghost" className="text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Remove {authorName(u)}?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This deactivates the account. They will no longer be able to
                            sign in.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => onDelete(u.id)}
                            className="bg-destructive text-white hover:bg-destructive/90"
                          >
                            Remove
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
