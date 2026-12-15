
"use client";

import { useEffect, useState, type FormEvent } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import {
  updateUserProfile,
  changeUserPassword,
} from "../../lib/api";
import { API_BASE_URL } from "../../lib/api-config";

import {
  UserRound,
  BriefcaseBusiness,
  Bell,
  ShieldCheck,
} from "lucide-react";

const SETTINGS_STORAGE_KEY = "flowpilot_user_settings";

type UserProfile = {
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  role: string;
  department: string;
  phone: string;
  gender: string;
};

type UserPreferences = {
  workspace: string;
  emailNotifications: boolean;
  approvalAlerts: boolean;
  weeklyReport: boolean;
};

const DEFAULT_PREFERENCES: UserPreferences = {
  workspace: "SUNDEVO Workspace",
  emailNotifications: true,
  approvalAlerts: true,
  weeklyReport: false,
};

export default function SettingsPage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("");

  const [workspace, setWorkspace] = useState(
    DEFAULT_PREFERENCES.workspace
  );

  const [emailNotifications, setEmailNotifications] = useState(
    DEFAULT_PREFERENCES.emailNotifications
  );

  const [approvalAlerts, setApprovalAlerts] = useState(
    DEFAULT_PREFERENCES.approvalAlerts
  );

  const [weeklyReport, setWeeklyReport] = useState(
    DEFAULT_PREFERENCES.weeklyReport
  );

  const [preferencesLoaded, setPreferencesLoaded] = useState(false);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      const storedPreferences = localStorage.getItem(
        SETTINGS_STORAGE_KEY
      );

      if (storedPreferences) {
        const parsed: Partial<UserPreferences> = JSON.parse(
          storedPreferences
        );

        setWorkspace(
          typeof parsed.workspace === "string"
            ? parsed.workspace
            : DEFAULT_PREFERENCES.workspace
        );

        setEmailNotifications(
          typeof parsed.emailNotifications === "boolean"
            ? parsed.emailNotifications
            : DEFAULT_PREFERENCES.emailNotifications
        );

        setApprovalAlerts(
          typeof parsed.approvalAlerts === "boolean"
            ? parsed.approvalAlerts
            : DEFAULT_PREFERENCES.approvalAlerts
        );

        setWeeklyReport(
          typeof parsed.weeklyReport === "boolean"
            ? parsed.weeklyReport
            : DEFAULT_PREFERENCES.weeklyReport
        );
      }
    } catch {
      console.error("Unable to load saved preferences.");
    } finally {
      setPreferencesLoaded(true);
    }
  }, []);

  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!preferencesLoaded) return;

    const preferences: UserPreferences = {
      workspace,
      emailNotifications,
      approvalAlerts,
      weeklyReport,
    };

    try {
      localStorage.setItem(
        SETTINGS_STORAGE_KEY,
        JSON.stringify(preferences)
      );
    } catch {
      console.error("Unable to save browser preferences.");
    }
  }, [
    preferencesLoaded,
    workspace,
    emailNotifications,
    approvalAlerts,
    weeklyReport,
  ]);

  useEffect(() => {
    async function fetchProfile() {
      const accessToken = localStorage.getItem("access_token");

      if (!accessToken) {
        setError("Please login again.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `${API_BASE_URL}/accounts/profile/`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.detail || "Unable to load profile."
          );
        }

        const userData: UserProfile = data;

        setProfile(userData);
        setFirstName(userData.first_name || "");
        setLastName(userData.last_name || "");
        setEmail(userData.email || "");
        setDepartment(userData.department || "");
        setPhone(userData.phone || "");
        setGender(userData.gender || "");
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, []);

  async function handleSave() {
    setError("");
    setSaved(false);

    if (!firstName.trim()) {
      setError("First name cannot be empty.");
      return;
    }

    if (!lastName.trim()) {
      setError("Last name cannot be empty.");
      return;
    }

    setSaving(true);

    try {
      const updatedProfile = await updateUserProfile({
        first_name: firstName.trim(),
        last_name: lastName.trim(),
        department: department.trim(),
        phone: phone.trim(),
        gender: gender,
      });

      setProfile(updatedProfile);

      setFirstName(updatedProfile.first_name || "");
      setLastName(updatedProfile.last_name || "");
      setEmail(updatedProfile.email || email);
      setDepartment(updatedProfile.department || "");
      setPhone(updatedProfile.phone || "");
      setGender(updatedProfile.gender || "");

      setSaved(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Profile update failed."
      );
    } finally {
      setSaving(false);
    }
  }

  async function handlePasswordChange(
    e: FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setPasswordError("");
    setPasswordMessage("");

    if (newPassword.length < 8) {
      setPasswordError(
        "New password must contain at least 8 characters."
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }

    if (currentPassword === newPassword) {
      setPasswordError(
        "New password must be different from current password."
      );
      return;
    }

    setPasswordSaving(true);

    try {
      const response = await changeUserPassword({
        current_password: currentPassword,
        new_password: newPassword,
        confirm_password: confirmPassword,
      });

      setPasswordMessage(
        response.message || "Password changed successfully."
      );

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setShowPasswordForm(false);
    } catch (err) {
      setPasswordError(
        err instanceof Error
          ? err.message
          : "Password change failed."
      );
    } finally {
      setPasswordSaving(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-white/[0.09] bg-[#0b1220]/80 px-4 py-3 text-sm text-white outline-none transition-all duration-200 placeholder:text-slate-600 focus:border-blue-400/50 focus:bg-[#101c30] focus:ring-2 focus:ring-blue-500/10";

  const labelClass =
    "mb-2 block text-sm font-medium text-slate-300";

  const sectionClass =
    "rounded-2xl border border-white/[0.07] bg-[#111827]/80 p-5 shadow-[0_8px_32px_rgba(0,0,0,0.18)] backdrop-blur-xl transition-all duration-300 hover:border-white/[0.11] sm:p-6";

  function PreferenceToggle({
    checked,
    onChange,
  }: {
    checked: boolean;
    onChange: (value: boolean) => void;
  }) {
    return (
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-7 w-12 shrink-0 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400/30 active:scale-95 ${
          checked ? "bg-blue-500" : "bg-slate-700"
        }`}
      >
        <span
          className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow-md transition-all duration-300 ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    );
  }

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-[1100px] space-y-7">

        {/* HEADER */}
        <section>
          <p className="text-xs font-semibold tracking-[0.2em] text-blue-400">
            ACCOUNT CONTROL CENTER
          </p>

          <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Settings
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Manage your profile, workspace and account preferences.
          </p>
        </section>

        {loading ? (
          <div className="flex min-h-[300px] items-center justify-center rounded-2xl border border-white/[0.07] bg-[#111827]/80">
            <div className="text-center">
              <div className="mx-auto h-9 w-9 animate-spin rounded-full border-2 border-blue-400/20 border-t-blue-400" />
              <p className="mt-4 text-sm text-slate-400">
                Loading profile...
              </p>
            </div>
          </div>
        ) : (
          <>
            {error && (
              <div className="whitespace-pre-line rounded-xl border border-rose-400/20 bg-rose-500/[0.08] p-4 text-sm text-rose-300">
                {error}
              </div>
            )}

            {/* PROFILE SETTINGS */}
            <section className={sectionClass}>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
                  <UserRound size={20} strokeWidth={1.8} />
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-white">
                    Profile Settings
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Update your personal information.
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>First Name</label>
                  <input
                    value={firstName}
                    onChange={(e) => {
                      setFirstName(e.target.value);
                      setSaved(false);
                    }}
                    className={inputClass}
                    placeholder="Enter first name"
                  />
                </div>

                <div>
                  <label className={labelClass}>Last Name</label>
                  <input
                    value={lastName}
                    onChange={(e) => {
                      setLastName(e.target.value);
                      setSaved(false);
                    }}
                    className={inputClass}
                    placeholder="Enter last name"
                  />
                </div>

                <div>
                  <label className={labelClass}>Email Address</label>
                  <input
                    type="email"
                    value={email}
                    readOnly
                    className={`${inputClass} cursor-not-allowed bg-white/[0.03] text-slate-500`}
                  />
                  <p className="mt-2 text-xs text-slate-500">
                    Email cannot be changed currently.
                  </p>
                </div>

                <div>
                  <label className={labelClass}>Department</label>
                  <input
                    value={department}
                    onChange={(e) => {
                      setDepartment(e.target.value);
                      setSaved(false);
                    }}
                    className={inputClass}
                    placeholder="Enter department"
                  />
                </div>

                <div>
                  <label className={labelClass}>Phone</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setSaved(false);
                    }}
                    maxLength={15}
                    className={inputClass}
                    placeholder="Enter phone number"
                  />
                </div>

                <div>
                  <label className={labelClass}>Gender</label>
                  <select
                    value={gender}
                    onChange={(e) => {
                      setGender(e.target.value);
                      setSaved(false);
                    }}
                    className={inputClass}
                  >
                    <option value="" className="bg-[#111827]">
                      Not specified
                    </option>
                    <option value="MALE" className="bg-[#111827]">
                      Male
                    </option>
                    <option value="FEMALE" className="bg-[#111827]">
                      Female
                    </option>
                    <option
                      value="PREFER_NOT_TO_SAY"
                      className="bg-[#111827]"
                    >
                      Prefer not to say
                    </option>
                  </select>
                </div>
              </div>

              {profile && (
                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-5">
                  <span className="text-xs text-slate-500">
                    Account Role
                  </span>
                  <span className="rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-300">
                    {profile.role}
                  </span>
                </div>
              )}
            </section>

            {/* WORKSPACE PREFERENCES */}
            <section className={sectionClass}>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
                  <BriefcaseBusiness size={20} strokeWidth={1.8} />
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-white">
                    Workspace Preferences
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Configure your workspace details.
                  </p>
                </div>
              </div>

              <div className="mt-6 max-w-md">
                <label className={labelClass}>Workspace Name</label>

                <input
                  value={workspace}
                  onChange={(e) => setWorkspace(e.target.value)}
                  className={inputClass}
                  maxLength={100}
                />

                <p className="mt-2 text-xs text-slate-500">
                  Saved in this browser only. This preference is not synced across devices.
                </p>
              </div>
            </section>

            {/* NOTIFICATION SETTINGS */}
            <section className={sectionClass}>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-500/10 text-cyan-300">
                  <Bell size={20} strokeWidth={1.8} />
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-white">
                    Notification Settings
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Choose which notifications you want to receive.
                  </p>
                </div>
              </div>

              <div className="mt-6 divide-y divide-white/[0.06]">
                {[
                  {
                    title: "Email Notifications",
                    description: "Receive important updates through email.",
                    checked: emailNotifications,
                    onChange: setEmailNotifications,
                  },
                  {
                    title: "Approval Alerts",
                    description: "Get notified when an approval requires your attention.",
                    checked: approvalAlerts,
                    onChange: setApprovalAlerts,
                  },
                  {
                    title: "Weekly Reports",
                    description: "Receive a weekly workflow activity summary.",
                    checked: weeklyReport,
                    onChange: setWeeklyReport,
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-center justify-between gap-4 py-5 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-200">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-500">
                        {item.description}
                      </p>
                    </div>

                    <PreferenceToggle
                      checked={item.checked}
                      onChange={item.onChange}
                    />
                  </div>
                ))}
              </div>

              <p className="mt-6 rounded-xl border border-white/[0.05] bg-[#0b1220]/70 p-3 text-xs leading-relaxed text-slate-500">
                Preferences are saved in this browser. Actual email notifications require a separate notification service.
              </p>
            </section>

            {/* SECURITY SETTINGS */}
            <section className={sectionClass}>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-500/10 text-emerald-300">
                  <ShieldCheck size={20} strokeWidth={1.8} />
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-white">
                    Security Settings
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Manage your account security.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-white/[0.06] bg-[#0b1220]/70 p-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm font-medium text-slate-200">
                    Password
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Keep your account secure with a strong password.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setShowPasswordForm(!showPasswordForm);
                    setPasswordError("");
                    setPasswordMessage("");
                  }}
                  className="rounded-xl border border-blue-400/20 bg-blue-500/10 px-4 py-2.5 text-sm font-semibold text-blue-300 transition-all duration-200 hover:border-blue-400/40 hover:bg-blue-500/20 active:scale-[0.97]"
                >
                  {showPasswordForm ? "Cancel" : "Change Password"}
                </button>
              </div>

              {passwordMessage && (
                <div className="mt-4 rounded-xl border border-emerald-400/20 bg-emerald-500/[0.08] p-3 text-sm text-emerald-300">
                  {passwordMessage}
                </div>
              )}

              {passwordError && (
                <div className="mt-4 whitespace-pre-line rounded-xl border border-rose-400/20 bg-rose-500/[0.08] p-3 text-sm text-rose-300">
                  {passwordError}
                </div>
              )}

              {showPasswordForm && (
                <form
                  onSubmit={handlePasswordChange}
                  className="mt-6 max-w-md space-y-4 rounded-xl border border-white/[0.06] bg-[#0b1220]/70 p-4 sm:p-5"
                >
                  <div>
                    <label className={labelClass}>
                      Current Password
                    </label>
                    <input
                      type="password"
                      required
                      autoComplete="current-password"
                      value={currentPassword}
                      onChange={(e) =>
                        setCurrentPassword(e.target.value)
                      }
                      className={inputClass}
                      placeholder="Enter current password"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      New Password
                    </label>
                    <input
                      type="password"
                      required
                      minLength={8}
                      autoComplete="new-password"
                      value={newPassword}
                      onChange={(e) =>
                        setNewPassword(e.target.value)
                      }
                      className={inputClass}
                      placeholder="Minimum 8 characters"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      required
                      minLength={8}
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) =>
                        setConfirmPassword(e.target.value)
                      }
                      className={inputClass}
                      placeholder="Confirm new password"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={passwordSaving}
                    className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/10 transition-all duration-200 hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                  >
                    {passwordSaving
                      ? "Updating Password..."
                      : "Update Password"}
                  </button>
                </form>
              )}
            </section>

            {/* SAVE PROFILE */}
            <div className="flex flex-col-reverse items-stretch justify-end gap-4 border-t border-white/[0.06] pt-5 sm:flex-row sm:items-center">
              {saved && (
                <p className="text-center text-sm font-medium text-emerald-400 sm:text-left">
                  Profile updated successfully!
                </p>
              )}

              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/15 transition-all duration-200 hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
