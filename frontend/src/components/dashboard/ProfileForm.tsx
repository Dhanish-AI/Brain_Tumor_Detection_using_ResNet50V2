"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { User, Mail, Lock, Camera, Pencil } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function ProfileForm() {
  const { data: session, update } = useSession();
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({
    name: session?.user?.name || "",
    email: session?.user?.email || "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [profileImage, setProfileImage] = useState<string>(session?.user?.image || "");

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image must be less than 2MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => setProfileImage(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.newPassword && form.newPassword !== form.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    if (form.newPassword && form.newPassword.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    setIsLoading(true);
    try {
      await axios.patch("/api/user", {
        name: form.name,
        email: form.email,
        currentPassword: form.currentPassword || undefined,
        newPassword: form.newPassword || undefined,
        profileImage: profileImage || undefined,
      });
      await update({ name: form.name, email: form.email, image: profileImage });
      toast.success("Profile updated successfully");
      setForm((prev) => ({ ...prev, currentPassword: "", newPassword: "", confirmPassword: "" }));
      setIsEditing(false);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.error || "Failed to update profile");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 w-full max-w-3xl">
      {/* Header Card */}
      <Card variant="default" className="p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <div className="relative group">
              <div className="w-16 h-16 rounded-full overflow-hidden bg-blue-600 flex items-center justify-center text-white text-xl font-bold">
                {profileImage ? (
                  <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  session?.user?.name?.charAt(0)?.toUpperCase() || "U"
                )}
              </div>
              <label className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                <Camera size={18} className="text-white" />
                <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
              </label>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                {session?.user?.name}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {session?.user?.email}
              </p>
            </div>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setIsEditing(!isEditing)}
            className="w-full sm:w-auto"
          >
            <Pencil size={14} className="mr-2" />
            {isEditing ? "Cancel" : "Edit Profile"}
          </Button>
        </div>
      </Card>

      {/* Personal Info */}
      <Card variant="default" className="p-4 sm:p-6">
        <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-5">
          Personal Information
        </h3>
        <div className="space-y-5">
          <Input
            label="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            icon={<User size={18} />}
            placeholder="John Doe"
            disabled={!isEditing}
          />
          <Input
            label="Email Address"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            icon={<Mail size={18} />}
            placeholder="john@example.com"
            disabled={!isEditing}
          />
        </div>
      </Card>

      {/* Change Password */}
      {isEditing && (
        <Card variant="default" className="p-4 sm:p-6">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
            Change Password
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">
            Leave blank to keep your current password.
          </p>
          <div className="space-y-5">
            <Input
              label="Current Password"
              type="password"
              value={form.currentPassword}
              onChange={(e) => setForm({ ...form, currentPassword: e.target.value })}
              icon={<Lock size={18} />}
              placeholder="••••••••"
            />
            <Input
              label="New Password"
              type="password"
              value={form.newPassword}
              onChange={(e) => setForm({ ...form, newPassword: e.target.value })}
              icon={<Lock size={18} />}
              placeholder="••••••••"
            />
            <Input
              label="Confirm New Password"
              type="password"
              value={form.confirmPassword}
              onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
              icon={<Lock size={18} />}
              placeholder="••••••••"
            />
          </div>
        </Card>
      )}

      {isEditing && (
        <Button type="submit" size="lg" isLoading={isLoading} className="w-full">
          Save Changes
        </Button>
      )}
    </form>
  );
}
