
"use client";

import { useState } from "react";
import {
  UserRound,
  ShieldCheck,
  LockKeyhole,
  Bell,
  Palette,
  History,
  Save,
  Eye,
  EyeOff,
  Camera,
  Mail,
  Phone,
  Globe,
  Clock,
  Check,
  ChevronRight,
  Monitor,
  Sun,
  Moon,
  KeyRound,
  Activity,
  Settings2,
} from "lucide-react";

type Section =
  | "profile"
  | "security"
  | "permissions"
  | "notifications"
  | "appearance"
  | "activity";

const sections = [
  {
    id: "profile",
    label: "Profile Information",
    description: "Manage your administrator details",
    icon: UserRound,
  },
  {
    id: "security",
    label: "Security",
    description: "Password and account protection",
    icon: LockKeyhole,
  },
  {
    id: "permissions",
    label: "Permissions",
    description: "Manage access to system modules",
    icon: ShieldCheck,
  },
  {
    id: "notifications",
    label: "Notifications",
    description: "Manage alerts and updates",
    icon: Bell,
  },
  {
    id: "appearance",
    label: "Appearance",
    description: "Customize your dashboard",
    icon: Palette,
  },
  {
    id: "activity",
    label: "Activity Logs",
    description: "Review recent account activities",
    icon: History,
  },
] as const;

function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      aria-pressed={checked}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
        checked ? "bg-[#FF8A35]" : "bg-[#CBD5E1]"
      }`}
    >
      <span
        className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-all ${
          checked ? "left-6" : "left-1"
        }`}
      />
    </button>
  );
}

function Card({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-[#E5EAF0] bg-white p-5 md:p-6">
      <div className="mb-6">
        <h3 className="text-base font-bold text-[#102A43]">
          {title}
        </h3>
        {description && (
          <p className="mt-1 text-sm text-[#627D98]">
            {description}
          </p>
        )}
      </div>
      {children}
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-[#102A43]">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-[#E5EAF0] bg-white px-4 py-3 text-sm text-[#102A43] outline-none transition focus:border-[#FF8A35] focus:ring-2 focus:ring-[#FF8A35]/10"
      />
    </div>
  );
}

function ToggleRow({
  title,
  description,
  checked,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[#E5EAF0] py-4 last:border-0 last:pb-0">
      <div>
        <p className="text-sm font-semibold text-[#102A43]">
          {title}
        </p>
        <p className="mt-1 text-xs text-[#627D98]">
          {description}
        </p>
      </div>
      <Toggle checked={checked} onChange={onChange} />
    </div>
  );
}

export default function SettingsPage() {
  const [activeSection, setActiveSection] =
    useState<Section>("profile");

  const [saved, setSaved] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [profile, setProfile] = useState({
    name: "Admin User",
    email: "admin@swiftride.ch",
    phone: "+41 44 555 0100",
    role: "Super Administrator",
    language: "English",
    timezone: "Europe/Zurich",
  });

  const [password, setPassword] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const [notifications, setNotifications] = useState({
    bookings: true,
    payments: true,
    cancellations: true,
    system: true,
    email: true,
    browser: false,
  });

  const [permissions, setPermissions] = useState({
    dashboard: true,
    buses: true,
    routes: true,
    locations: true,
    schedules: true,
    bookings: true,
    customers: true,
    payments: true,
    reports: true,
    settings: true,
  });

  const [appearance, setAppearance] = useState({
    theme: "light",
    compact: false,
    animations: true,
  });

  const activeItem = sections.find(
    (section) => section.id === activeSection
  );

  const updateProfile = (
    key: keyof typeof profile,
    value: string
  ) => {
    setProfile((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const updateNotification = (
    key: keyof typeof notifications,
    value: boolean
  ) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const updatePermission = (
    key: keyof typeof permissions,
    value: boolean
  ) => {
    setPermissions((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSave = () => {
    // Connect this handler to your Spring Boot API.
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  };

  const renderProfile = () => (
    <div className="space-y-6">
      <Card
        title="Personal Information"
        description="Manage the information associated with your administrator account."
      >
        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-[#F4F7FA] text-2xl font-bold text-[#102A43]">
            {profile.name
              .split(" ")
              .map((word) => word[0])
              .join("")
              .slice(0, 2)}

            <button
              type="button"
              title="Change profile photo"
              className="absolute -bottom-2 -right-2 rounded-lg border-2 border-white bg-[#FF8A35] p-2 text-white hover:bg-[#BF410D]"
            >
              <Camera size={14} />
            </button>
          </div>

          <div>
            <h4 className="font-bold text-[#102A43]">
              {profile.name}
            </h4>
            <p className="mt-1 text-sm text-[#627D98]">
              {profile.role}
            </p>
            <p className="mt-1 text-xs text-[#627D98]">
              Administrator Account
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Field
            label="Full Name"
            value={profile.name}
            onChange={(v) => updateProfile("name", v)}
            placeholder="Enter full name"
          />

          <Field
            label="Email Address"
            type="email"
            value={profile.email}
            onChange={(v) => updateProfile("email", v)}
            placeholder="Enter email"
          />

          <Field
            label="Phone Number"
            value={profile.phone}
            onChange={(v) => updateProfile("phone", v)}
            placeholder="Enter phone number"
          />

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#102A43]">
              Administrator Role
            </label>
            <input
              disabled
              value={profile.role}
              className="w-full rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] px-4 py-3 text-sm text-[#627D98]"
            />
          </div>
        </div>
      </Card>

      <Card
        title="Regional Preferences"
        description="Configure language and timezone settings."
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#102A43]">
              Language
            </label>
            <select
              value={profile.language}
              onChange={(e) =>
                updateProfile("language", e.target.value)
              }
              className="w-full rounded-xl border border-[#E5EAF0] bg-white px-4 py-3 text-sm outline-none focus:border-[#FF8A35]"
            >
              <option>English</option>
              <option>German</option>
              <option>French</option>
              <option>Italian</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#102A43]">
              Timezone
            </label>
            <select
              value={profile.timezone}
              onChange={(e) =>
                updateProfile("timezone", e.target.value)
              }
              className="w-full rounded-xl border border-[#E5EAF0] bg-white px-4 py-3 text-sm outline-none focus:border-[#FF8A35]"
            >
              <option value="Europe/Zurich">Europe/Zurich</option>
              <option value="Europe/London">Europe/London</option>
              <option value="Europe/Paris">Europe/Paris</option>
            </select>
          </div>
        </div>
      </Card>
    </div>
  );

  const renderSecurity = () => (
    <div className="space-y-6">
      <Card
        title="Change Password"
        description="Update your password to keep your account secure."
      >
        <div className="space-y-5">
          {[
            { key: "current" as const, label: "Current Password" },
            { key: "new" as const, label: "New Password" },
            { key: "confirm" as const, label: "Confirm New Password" },
          ].map((item) => (
            <div key={item.key}>
              <label className="mb-2 block text-sm font-semibold text-[#102A43]">
                {item.label}
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password[item.key]}
                  onChange={(e) =>
                    setPassword((prev) => ({
                      ...prev,
                      [item.key]: e.target.value,
                    }))
                  }
                  placeholder="Enter password"
                  className="w-full rounded-xl border border-[#E5EAF0] px-4 py-3 pr-12 text-sm outline-none focus:border-[#FF8A35]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#627D98]"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] p-4">
          <div className="flex gap-3">
            <ShieldCheck className="shrink-0 text-[#FF8A35]" size={20} />
            <div>
              <p className="text-sm font-semibold text-[#102A43]">
                Password Requirements
              </p>
              <p className="mt-1 text-xs leading-5 text-[#627D98]">
                Use at least 8 characters with uppercase,
                lowercase, numbers and special characters.
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            if (
              !password.current ||
              password.new.length < 8 ||
              password.new !== password.confirm
            ) {
              return;
            }

            handleSave();
            setPassword({
              current: "",
              new: "",
              confirm: "",
            });
          }}
          className="mt-5 rounded-xl bg-[#FF8A35] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#BF410D]"
        >
          Update Password
        </button>
      </Card>

      <Card
        title="Account Security"
        description="Review your account protection status."
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#F4F7FA] p-3 text-[#102A43]">
              <ShieldCheck size={21} />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#102A43]">
                Account Status
              </p>
              <p className="text-xs text-[#627D98]">
                Administrator account
              </p>
            </div>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
            Active
          </span>
        </div>
      </Card>
    </div>
  );

  const renderPermissions = () => (
    <div className="space-y-6">
      <Card
        title="System Access"
        description="Manage the modules available to this administrator."
      >
        <div className="mb-5 rounded-xl bg-[#F4F7FA] p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#102A43] p-3 text-white">
              <ShieldCheck size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-[#102A43]">
                {profile.role}
              </p>
              <p className="text-xs text-[#627D98]">
                Module access configuration
              </p>
            </div>
          </div>
        </div>

        {(
          [
            ["dashboard", "Dashboard", "Access dashboard overview"],
            ["buses", "Buses", "Manage buses and vehicles"],
            ["routes", "Routes", "Manage bus routes"],
            ["locations", "Locations", "Manage pickup and destination locations"],
            ["schedules", "Schedules", "Manage trip schedules"],
            ["bookings", "Bookings", "Manage customer bookings"],
            ["customers", "Customers", "Manage customer accounts"],
            ["payments", "Payments", "View payment transactions"],
            ["reports", "Reports", "View operational reports"],
            ["settings", "Settings", "Manage system settings"],
          ] as const
        ).map(([key, title, description]) => (
          <ToggleRow
            key={key}
            title={title}
            description={description}
            checked={permissions[key]}
            onChange={(v) => updatePermission(key, v)}
          />
        ))}
      </Card>

      <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5">
        <div className="flex gap-3">
          <ShieldCheck size={20} className="shrink-0 text-[#FF8A35]" />
          <div>
            <p className="text-sm font-bold text-[#102A43]">
              Security Notice
            </p>
            <p className="mt-1 text-xs leading-5 text-[#627D98]">
              Permissions must also be validated by Spring Boot
              backend security rules. Frontend menu visibility
              alone does not protect system data.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderNotifications = () => (
    <div className="space-y-6">
      <Card
        title="Operational Notifications"
        description="Choose which SwiftRide activities trigger notifications."
      >
        <ToggleRow
          title="New Bookings"
          description="When a customer creates a new reservation."
          checked={notifications.bookings}
          onChange={(v) => updateNotification("bookings", v)}
        />

        <ToggleRow
          title="Payment Updates"
          description="When a payment is completed or fails."
          checked={notifications.payments}
          onChange={(v) => updateNotification("payments", v)}
        />

        <ToggleRow
          title="Booking Cancellations"
          description="When an existing booking is cancelled."
          checked={notifications.cancellations}
          onChange={(v) => updateNotification("cancellations", v)}
        />

        <ToggleRow
          title="System Alerts"
          description="Important system and operational alerts."
          checked={notifications.system}
          onChange={(v) => updateNotification("system", v)}
        />
      </Card>

      <Card
        title="Notification Channels"
        description="Choose how you want to receive notifications."
      >
        <ToggleRow
          title="Email Notifications"
          description="Receive updates through your registered email."
          checked={notifications.email}
          onChange={(v) => updateNotification("email", v)}
        />

        <ToggleRow
          title="Browser Notifications"
          description="Receive notifications in your browser."
          checked={notifications.browser}
          onChange={(v) => updateNotification("browser", v)}
        />
      </Card>
    </div>
  );

  const renderAppearance = () => (
    <div className="space-y-6">
      <Card
        title="Dashboard Theme"
        description="Choose your preferred interface appearance."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[
            {
              id: "light",
              label: "Light Mode",
              icon: Sun,
              bg: "bg-[#F4F7FA]",
            },
            {
              id: "dark",
              label: "Dark Mode",
              icon: Moon,
              bg: "bg-[#102A43]",
            },
          ].map((item) => {
            const Icon = item.icon;
            const selected = appearance.theme === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  setAppearance((prev) => ({
                    ...prev,
                    theme: item.id,
                  }))
                }
                className={`rounded-xl border-2 p-4 text-left transition ${
                  selected
                    ? "border-[#FF8A35]"
                    : "border-[#E5EAF0] hover:border-[#627D98]"
                }`}
              >
                <div
                  className={`mb-4 flex h-24 items-center justify-center rounded-xl ${item.bg}`}
                >
                  <Icon
                    size={32}
                    className={
                      item.id === "dark"
                        ? "text-white"
                        : "text-[#FF8A35]"
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#102A43]">
                    {item.label}
                  </span>
                  {selected && (
                    <Check size={18} className="text-[#FF8A35]" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </Card>

      <Card
        title="Interface Preferences"
        description="Adjust your dashboard experience."
      >
        <ToggleRow
          title="Compact Layout"
          description="Reduce spacing between dashboard elements."
          checked={appearance.compact}
          onChange={(v) =>
            setAppearance((prev) => ({
              ...prev,
              compact: v,
            }))
          }
        />

        <ToggleRow
          title="Animations"
          description="Enable smooth interface transitions."
          checked={appearance.animations}
          onChange={(v) =>
            setAppearance((prev) => ({
              ...prev,
              animations: v,
            }))
          }
        />
      </Card>
    </div>
  );

  const renderActivity = () => {
    const logs = [
      {
        title: "Logged into Admin Dashboard",
        detail: "Successful administrator login",
        time: "Today, 09:42 AM",
      },
      {
        title: "Updated Booking Information",
        detail: "Booking #BK-10482",
        time: "Today, 09:15 AM",
      },
      {
        title: "Updated Bus Information",
        detail: "Vehicle SR-1842",
        time: "Yesterday, 04:30 PM",
      },
      {
        title: "Updated Administrator Profile",
        detail: "Profile information",
        time: "Yesterday, 02:18 PM",
      },
    ];

    return (
      <div className="space-y-6">
        <Card
          title="Recent Activities"
          description="Review actions performed by your administrator account."
        >
          <div className="space-y-0">
            {logs.map((log, index) => (
              <div
                key={index}
                className="flex gap-4 border-b border-[#E5EAF0] py-5 last:border-0"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4F7FA] text-[#102A43]">
                  <Activity size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-[#102A43]">
                    {log.title}
                  </p>
                  <p className="mt-1 text-xs text-[#627D98]">
                    {log.detail}
                  </p>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-[#627D98]">
                    <Clock size={13} />
                    {log.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card
          title="Account Information"
          description="Your administrator account details."
        >
          <div className="space-y-4">
            {[
              ["Account Name", profile.name],
              ["Email Address", profile.email],
              ["Account Role", profile.role],
              ["Account Status", "Active"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex flex-col justify-between gap-1 border-b border-[#E5EAF0] pb-3 last:border-0 sm:flex-row"
              >
                <span className="text-sm text-[#627D98]">
                  {label}
                </span>
                <span className="text-sm font-semibold text-[#102A43]">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    );
  };

  const renderContent = () => {
    switch (activeSection) {
      case "profile":
        return renderProfile();
      case "security":
        return renderSecurity();
      case "permissions":
        return renderPermissions();
      case "notifications":
        return renderNotifications();
      case "appearance":
        return renderAppearance();
      case "activity":
        return renderActivity();
      default:
        return renderProfile();
    }
  };

  return (
    <div className="mx-auto max-w-[1500px] space-y-7">

      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-[#BF410D]">
            System Configuration
          </p>

          <h1 className="text-3xl font-extrabold tracking-tight text-[#102A43]">
            Settings
          </h1>

          <p className="mt-2 text-sm text-[#627D98]">
            Manage your administrator account and system preferences.
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-[#627D98]">
          <Settings2 size={17} />
          <span>Administrator Settings</span>
        </div>
      </div>

      {/* Settings Content */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">

        {/* Settings Navigation */}
        <div className="overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white">
          <div className="border-b border-[#E5EAF0] p-5">
            <h2 className="font-bold text-[#102A43]">
              Preferences
            </h2>
            <p className="mt-1 text-xs text-[#627D98]">
              Manage your account settings
            </p>
          </div>

          <div className="space-y-1 p-3">
            {sections.map((item) => {
              const Icon = item.icon;
              const selected = activeSection === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    setActiveSection(item.id as Section)
                  }
                  className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition ${
                    selected
                      ? "bg-[#FFF3E9] text-[#102A43]"
                      : "text-[#627D98] hover:bg-[#F4F7FA] hover:text-[#102A43]"
                  }`}
                >
                  <div
                    className={`rounded-lg p-2 ${
                      selected
                        ? "bg-[#FF8A35] text-white"
                        : "bg-[#F4F7FA] text-[#627D98]"
                    }`}
                  >
                    <Icon size={18} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold">
                      {item.label}
                    </p>
                    <p className="mt-1 text-[11px] text-[#627D98]">
                      {item.description}
                    </p>
                  </div>

                  {selected && (
                    <ChevronRight
                      size={17}
                      className="text-[#BF410D]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="border-t border-[#E5EAF0] p-4">
            <div className="rounded-xl bg-[#F4F7FA] p-4">
              <div className="flex items-center gap-2">
                <ShieldCheck size={17} className="text-[#FF8A35]" />
                <span className="text-xs font-bold text-[#102A43]">
                  Account Protection
                </span>
              </div>
              <p className="mt-2 text-xs leading-5 text-[#627D98]">
                Keep your account information and security
                settings up to date.
              </p>
            </div>
          </div>
        </div>

        {/* Main Settings Panel */}
        <div className="min-w-0 space-y-6">

          {/* Section Header */}
          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E5EAF0] bg-white p-5 md:flex-row md:items-center md:p-6">
            <div>
              <h2 className="text-lg font-bold text-[#102A43]">
                {activeItem?.label}
              </h2>
              <p className="mt-1 text-sm text-[#627D98]">
                {activeItem?.description}
              </p>
            </div>

            {saved && (
              <span className="flex items-center gap-2 text-sm font-semibold text-emerald-600">
                <Check size={17} />
                Changes saved
              </span>
            )}
          </div>

          {/* Dynamic Section */}
          {renderContent()}

          {/* Save Button */}
          {activeSection !== "activity" && (
            <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E5EAF0] bg-white p-5 sm:flex-row sm:items-center">
              <p className="text-xs text-[#627D98]">
                Review your changes before saving.
              </p>

              <button
                type="button"
                onClick={handleSave}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#FF8A35] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#BF410D]"
              >
                <Save size={17} />
                Save Changes
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
