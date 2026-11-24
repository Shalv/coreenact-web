import React, { useEffect, useState } from "react";
import {
  Check,
  ExternalLink,
  History,
  Image as ImageIcon,
  Layers,
  LayoutDashboard,
  Lock,
  LogOut,
  Palette,
  RefreshCw,
  Rocket,
  Save,
  Shield,
  LayoutGrid,
  Trash2,
  Upload,
  UserPlus,
  Users,
} from "lucide-react";
import {
  useSiteContent,
  type AdminUserItem,
  type SiteRevisionItem,
} from "../context/SiteContentContext";
import {
  PRESET_IMAGES,
  safeAssetUrl,
  type SiteCmsPayload,
} from "../data/siteDefaults";
import {
  PRIMARY_ADMIN_EMAIL,
  signInWithGoogle,
  signOutAdmin,
} from "../lib/firebase";

interface AdminPortalPageProps {
  onViewLiveSite: () => void;
}

type AdminSection =
  | "branding"
  | "hero"
  | "spotlights"
  | "capabilities"
  | "proof"
  | "catalog"
  | "contact"
  | "history";

async function compressImageToDataUrl(
  file: File,
  maxWidth = 1000,
  quality = 0.82
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read selected file."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Unsupported image format."));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas not supported."));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        const isPngOrSvg =
          file.type === "image/png" || file.type === "image/svg+xml";
        const mime = isPngOrSvg ? "image/png" : "image/webp";
        const dataUrl = canvas.toDataURL(mime, quality);
        if (dataUrl.length > 220_000) {
          // Re-encode tighter so Firestore stays well under 1MB document ceiling
          resolve(canvas.toDataURL("image/webp", 0.65));
        } else {
          resolve(dataUrl);
        }
      };
      img.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
  });
}

const FieldLabel: React.FC<{ label: string; hint?: string }> = ({
  label,
  hint,
}) => (
  <div className="mb-1.5 flex items-baseline justify-between gap-2">
    <label className="text-xs font-semibold text-slate-700">{label}</label>
    {hint ? <span className="text-[11px] text-slate-400">{hint}</span> : null}
  </div>
);

const TextInput: React.FC<{
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  type?: string;
}> = ({ value, onChange, placeholder, type = "text" }) => (
  <input
    type={type}
    value={value}
    onChange={(e) => onChange(e.target.value)}
    placeholder={placeholder}
    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#093c56] transition-colors"
  />
);

const TextArea: React.FC<{
  value: string;
  onChange: (val: string) => void;
  rows?: number;
}> = ({ value, onChange, rows = 3 }) => (
  <textarea
    rows={rows}
    value={value}
    onChange={(e) => onChange(e.target.value)}
    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#093c56] transition-colors leading-relaxed"
  />
);

const ImageField: React.FC<{
  label: string;
  value: string;
  onChange: (val: string) => void;
}> = ({ label, value, onChange }) => {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError(null);
    try {
      const dataUrl = await compressImageToDataUrl(file);
      onChange(dataUrl);
    } catch (err: unknown) {
      setUploadError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const previewUrl = safeAssetUrl(value, "");

  return (
    <div className="space-y-2 rounded-lg border border-slate-200/80 bg-slate-50/50 p-3">
      <FieldLabel label={label} hint="URL, preset, or file upload" />
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/coreenact-logo-transparent.png or https://..."
          className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-mono text-slate-800 outline-none focus:border-[#093c56]"
        />
        <label className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-[#093c56] hover:text-[#093c56] cursor-pointer whitespace-nowrap shrink-0">
          <Upload className="w-3.5 h-3.5" />
          <span>{uploading ? "Optimizing..." : "Upload"}</span>
          <input
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="hidden"
          />
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <select
          value=""
          onChange={(e) => {
            if (e.target.value) onChange(e.target.value);
          }}
          className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700 outline-none"
        >
          <option value="">Choose built-in asset...</option>
          {PRESET_IMAGES.map((preset) => (
            <option key={preset.label} value={preset.url}>
              {preset.label}
            </option>
          ))}
        </select>
        {previewUrl && (
          <img
            src={previewUrl}
            alt={label}
            className="h-9 w-16 rounded border border-slate-200 object-cover bg-white"
            referrerPolicy="no-referrer"
          />
        )}
      </div>
      {uploadError && (
        <p className="text-xs text-red-700 font-medium">{uploadError}</p>
      )}
    </div>
  );
};

export const AdminPortalPage: React.FC<AdminPortalPageProps> = ({
  onViewLiveSite,
}) => {
  const {
    draftCms,
    user,
    authReady,
    isAdmin,
    isPrimaryAdmin,
    hasUnpublishedChanges,
    publishMeta,
    draftMeta,
    saveDraft,
    publishLive,
    resetDraftToDefault,
    loadRevisions,
    restoreRevisionToDraft,
    loadAdmins,
    grantAdminAccess,
    revokeAdminAccess,
  } = useSiteContent();

  const [activeSection, setActiveSection] = useState<AdminSection>("branding");
  const [localDraft, setLocalDraft] = useState<SiteCmsPayload>(draftCms);
  const [releaseSummary, setReleaseSummary] = useState<string>(
    "Updated website branding and content"
  );
  const [busyAction, setBusyAction] = useState<"save" | "publish" | "reset" | null>(
    null
  );
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  const [revisions, setRevisions] = useState<SiteRevisionItem[]>([]);
  const [admins, setAdmins] = useState<AdminUserItem[]>([]);
  const [newAdminUid, setNewAdminUid] = useState("");
  const [newAdminEmail, setNewAdminEmail] = useState("");

  useEffect(() => {
    setLocalDraft(draftCms);
  }, [draftCms]);

  useEffect(() => {
    if (activeSection === "history" && isPrimaryAdmin) {
      void loadRevisions().then(setRevisions).catch(() => {});
      void loadAdmins().then(setAdmins).catch(() => {});
    }
  }, [activeSection, isPrimaryAdmin, loadRevisions, loadAdmins]);

  const handleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (err: unknown) {
      setAuthError(
        err instanceof Error
          ? err.message
          : "Google sign-in was cancelled or blocked by the browser."
      );
    }
  };

  const handleSaveDraft = async () => {
    setBusyAction("save");
    setStatusMessage(null);
    try {
      await saveDraft(localDraft, releaseSummary || "Saved website draft");
      setStatusMessage({
        type: "success",
        text: "Draft saved securely. Click 'Publish Live' when ready to push changes to visitors.",
      });
    } catch (err: unknown) {
      setStatusMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to save draft.",
      });
    } finally {
      setBusyAction(null);
    }
  };

  const handlePublishLive = async () => {
    setBusyAction("publish");
    setStatusMessage(null);
    try {
      await publishLive(localDraft, releaseSummary || "Published website update");
      setStatusMessage({
        type: "success",
        text: "Published live! All website visitors now see the updated branding and content.",
      });
      if (isPrimaryAdmin) {
        void loadRevisions().then(setRevisions).catch(() => {});
      }
    } catch (err: unknown) {
      setStatusMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to publish live.",
      });
    } finally {
      setBusyAction(null);
    }
  };

  const handleReset = async () => {
    setBusyAction("reset");
    setStatusMessage(null);
    try {
      await resetDraftToDefault();
      setStatusMessage({
        type: "success",
        text: "Draft reset to baseline Coreenact defaults. Click 'Publish Live' to apply to the live site.",
      });
    } catch (err: unknown) {
      setStatusMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to reset draft.",
      });
    } finally {
      setBusyAction(null);
    }
  };

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    try {
      await grantAdminAccess(newAdminUid, newAdminEmail);
      setNewAdminUid("");
      setNewAdminEmail("");
      setAdmins(await loadAdmins());
      setStatusMessage({
        type: "success",
        text: "Secondary administrator added.",
      });
    } catch (err: unknown) {
      setStatusMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to grant admin access.",
      });
    }
  };

  if (!authReady) {
    return (
      <section className="min-h-[75vh] bg-[#ffffff] pt-28 pb-20 px-4 flex items-center justify-center">
        <div className="text-sm font-mono text-slate-500">
          Verifying administrator session...
        </div>
      </section>
    );
  }

  // Gate 1: Signed out OR signed in without Admin permission
  if (!user || !isAdmin) {
    return (
      <section className="min-h-[80vh] bg-[#ffffff] pt-28 pb-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center text-left">
        <div className="max-w-md w-full rounded-xl border border-slate-200 bg-white p-8 space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#093c56]">
              <Lock className="w-4 h-4" />
              <span>Website CMS &amp; Publishing Backend</span>
            </div>
            <h1 className="font-heading text-2xl font-bold text-slate-900">
              Admin Sign In
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Sign in with your authorized administrator Google account to edit branding, theme colors, logos, copy, services, case studies, and publish live updates.
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-1 text-xs text-slate-600">
            <div className="font-semibold text-slate-900">
              Authorized Primary Admin Account
            </div>
            <div className="font-mono text-[#093c56]">{PRIMARY_ADMIN_EMAIL}</div>
            <div className="text-[11px] text-slate-500 pt-1">
              Portal URL path: <span className="font-mono">/admin</span>
            </div>
          </div>

          {user && !isAdmin ? (
            <div className="space-y-4">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700 space-y-1">
                <p className="font-semibold text-slate-900">
                  Signed in as {user.email}
                </p>
                <p>
                  This account does not have CMS administrator permissions. Sign in with{" "}
                  <span className="font-mono">{PRIMARY_ADMIN_EMAIL}</span> or ask the primary admin to add your UID (<span className="font-mono">{user.uid}</span>).
                </p>
              </div>
              <button
                type="button"
                onClick={() => void signOutAdmin()}
                className="w-full py-2.5 px-4 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Sign Out &amp; Switch Account
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleSignIn}
              className="w-full py-3 px-4 rounded-lg bg-[#093c56] hover:bg-[#073146] text-white font-semibold text-sm flex items-center justify-center gap-2.5 cursor-pointer transition-colors"
            >
              <Shield className="w-4 h-4" />
              <span>Sign in with Google ({PRIMARY_ADMIN_EMAIL})</span>
            </button>
          )}

          {authError && (
            <p className="text-xs text-red-700 bg-slate-50 border border-slate-200 rounded-lg p-3">
              {authError}
            </p>
          )}
        </div>
      </section>
    );
  }

  const navTabs: Array<{
    id: AdminSection;
    label: string;
    Icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: "branding", label: "Branding & Theme", Icon: Palette },
    { id: "hero", label: "Hero & Quick Strip", Icon: LayoutDashboard },
    { id: "spotlights", label: "Spotlights & Portfolio", Icon: LayoutGrid },
    { id: "capabilities", label: "Capabilities & Practices", Icon: Layers },
    { id: "proof", label: "Proof & Case Studies", Icon: Check },
    { id: "catalog", label: "About, Services & Solutions", Icon: ImageIcon },
    { id: "contact", label: "Contact, Offices & Footer", Icon: Users },
    { id: "history", label: "Publish History & Admins", Icon: History },
  ];

  const isDirtyLocal =
    JSON.stringify(localDraft) !== JSON.stringify(draftCms) || hasUnpublishedChanges;

  return (
    <section className="min-h-screen bg-[#ffffff] pt-24 pb-20 text-left">
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Control Bar */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="font-mono font-semibold text-[#093c56]">
                CMS STUDIO · /admin
              </span>
              <span className="text-slate-300">·</span>
              <span className="font-medium text-slate-700">
                {publishMeta.version > 0
                  ? `Live v${publishMeta.version}`
                  : "Using baseline defaults"}
              </span>
              <span className="text-slate-300">·</span>
              <span
                className={`font-semibold ${
                  isDirtyLocal ? "text-amber-700" : "text-emerald-700"
                }`}
              >
                {isDirtyLocal ? "Unpublished edits ready" : "Live & synced"}
              </span>
            </div>
            <h1 className="font-heading text-xl sm:text-2xl font-bold text-slate-900">
              Website Content &amp; Branding Manager
            </h1>
            <p className="text-xs text-slate-500">
              Signed in as <span className="font-mono text-slate-700">{user.email}</span>
              {draftMeta.updatedAt
                ? ` · Last saved ${new Date(draftMeta.updatedAt).toLocaleString()}`
                : ""}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <input
              type="text"
              value={releaseSummary}
              onChange={(e) => setReleaseSummary(e.target.value)}
              placeholder="Publish note..."
              className="w-full sm:w-52 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 outline-none focus:border-[#093c56]"
            />
            <button
              type="button"
              disabled={busyAction !== null}
              onClick={handleSaveDraft}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 cursor-pointer disabled:opacity-50"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{busyAction === "save" ? "Saving..." : "Save Draft"}</span>
            </button>
            <button
              type="button"
              disabled={busyAction !== null}
              onClick={handlePublishLive}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#093c56] hover:bg-[#073146] px-4 py-2 text-xs font-semibold text-white cursor-pointer disabled:opacity-50"
            >
              <Rocket className="w-3.5 h-3.5" />
              <span>{busyAction === "publish" ? "Publishing..." : "Publish Live"}</span>
            </button>
            <button
              type="button"
              onClick={onViewLiveSite}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:border-[#093c56] hover:text-[#093c56] cursor-pointer"
            >
              <span>View Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
              title="Sign out"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>

        {statusMessage && (
          <div
            className={`rounded-xl border px-4 py-3 text-xs font-medium ${
              statusMessage.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-slate-300 bg-slate-50 text-slate-900"
            }`}
          >
            {statusMessage.text}
          </div>
        )}

        {/* Main Workspace: Sidebar + Active Editor */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Section Selector */}
          <aside className="lg:col-span-3 rounded-xl border border-slate-200 bg-white p-2 space-y-1 lg:sticky lg:top-20">
            {navTabs.map((tab) => {
              const Icon = tab.Icon;
              const active = activeSection === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveSection(tab.id)}
                  className={`w-full flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-left text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-[#093c56] text-white"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </aside>

          {/* Right Form Canvas */}
          <div className="lg:col-span-9 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-8">
            {/* 1. BRANDING & THEME */}
            {activeSection === "branding" && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="font-heading text-lg font-bold text-slate-900">
                    Branding, Logos, Colors &amp; SEO
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Changes to Primary/Accent colors, logos, and SEO metadata propagate across the entire live website upon publishing.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <FieldLabel label="Company / Brand Name" />
                    <TextInput
                      value={localDraft.branding.companyName}
                      onChange={(val) =>
                        setLocalDraft({
                          ...localDraft,
                          branding: { ...localDraft.branding, companyName: val },
                        })
                      }
                    />
                  </div>
                  <div>
                    <FieldLabel label="Top Header CTA Button Label" />
                    <TextInput
                      value={localDraft.branding.headerCtaLabel}
                      onChange={(val) =>
                        setLocalDraft({
                          ...localDraft,
                          branding: { ...localDraft.branding, headerCtaLabel: val },
                        })
                      }
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <FieldLabel label="Primary Brand Color" hint="Buttons, links, active tabs" />
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={localDraft.branding.primaryColor}
                        onChange={(e) =>
                          setLocalDraft({
                            ...localDraft,
                            branding: {
                              ...localDraft.branding,
                              primaryColor: e.target.value,
                            },
                          })
                        }
                        className="h-9 w-12 rounded border border-slate-200 cursor-pointer"
                      />
                      <TextInput
                        value={localDraft.branding.primaryColor}
                        onChange={(val) =>
                          setLocalDraft({
                            ...localDraft,
                            branding: { ...localDraft.branding, primaryColor: val },
                          })
                        }
                      />
                    </div>
                  </div>
                  <div>
                    <FieldLabel label="Accent Color" hint="Hero primary CTA & highlights" />
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={localDraft.branding.accentColor}
                        onChange={(e) =>
                          setLocalDraft({
                            ...localDraft,
                            branding: {
                              ...localDraft.branding,
                              accentColor: e.target.value,
                            },
                          })
                        }
                        className="h-9 w-12 rounded border border-slate-200 cursor-pointer"
                      />
                      <TextInput
                        value={localDraft.branding.accentColor}
                        onChange={(val) =>
                          setLocalDraft({
                            ...localDraft,
                            branding: { ...localDraft.branding, accentColor: val },
                          })
                        }
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <ImageField
                    label="Primary Header & Footer Logo"
                    value={localDraft.branding.logoUrl}
                    onChange={(val) =>
                      setLocalDraft({
                        ...localDraft,
                        branding: { ...localDraft.branding, logoUrl: val },
                      })
                    }
                  />
                  <ImageField
                    label="Partner / Secondary Badge Logo"
                    value={localDraft.branding.partnerLogoUrl}
                    onChange={(val) =>
                      setLocalDraft({
                        ...localDraft,
                        branding: { ...localDraft.branding, partnerLogoUrl: val },
                      })
                    }
                  />
                </div>

                <div className="flex flex-wrap gap-6 pt-1">
                  <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={localDraft.branding.showPartnerLogo}
                      onChange={(e) =>
                        setLocalDraft({
                          ...localDraft,
                          branding: {
                            ...localDraft.branding,
                            showPartnerLogo: e.target.checked,
                          },
                        })
                      }
                      className="rounded border-slate-300"
                    />
                    <span>Show Partner Logo in Navbar</span>
                  </label>
                  <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={localDraft.branding.showAddonsFab}
                      onChange={(e) =>
                        setLocalDraft({
                          ...localDraft,
                          branding: {
                            ...localDraft.branding,
                            showAddonsFab: e.target.checked,
                          },
                        })
                      }
                      className="rounded border-slate-300"
                    />
                    <span>Show Floating BC Add-on Suite Button</span>
                  </label>
                </div>

                <div className="space-y-4 pt-2 border-t border-slate-100">
                  <div>
                    <FieldLabel label="Homepage SEO Title (<title>)" />
                    <TextInput
                      value={localDraft.branding.siteTitle}
                      onChange={(val) =>
                        setLocalDraft({
                          ...localDraft,
                          branding: { ...localDraft.branding, siteTitle: val },
                        })
                      }
                    />
                  </div>
                  <div>
                    <FieldLabel label="Homepage SEO Meta Description" />
                    <TextArea
                      rows={2}
                      value={localDraft.branding.siteDescription}
                      onChange={(val) =>
                        setLocalDraft({
                          ...localDraft,
                          branding: { ...localDraft.branding, siteDescription: val },
                        })
                      }
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 2. HERO & QUICK STRIP */}
            {activeSection === "hero" && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="font-heading text-lg font-bold text-slate-900">
                    Hero Banner &amp; Quick Task Strip
                  </h2>
                </div>

                <div>
                  <FieldLabel label="Hero Eyebrow" />
                  <TextInput
                    value={localDraft.hero.eyebrow}
                    onChange={(val) =>
                      setLocalDraft({
                        ...localDraft,
                        hero: { ...localDraft.hero, eyebrow: val },
                      })
                    }
                  />
                </div>
                <div>
                  <FieldLabel label="Main Headline (H1)" />
                  <TextInput
                    value={localDraft.hero.headline}
                    onChange={(val) =>
                      setLocalDraft({
                        ...localDraft,
                        hero: { ...localDraft.hero, headline: val },
                      })
                    }
                  />
                </div>
                <div>
                  <FieldLabel label="Subtitle" />
                  <TextArea
                    rows={3}
                    value={localDraft.hero.subtitle}
                    onChange={(val) =>
                      setLocalDraft({
                        ...localDraft,
                        hero: { ...localDraft.hero, subtitle: val },
                      })
                    }
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <FieldLabel label="Primary CTA Button" />
                    <TextInput
                      value={localDraft.hero.primaryCtaLabel}
                      onChange={(val) =>
                        setLocalDraft({
                          ...localDraft,
                          hero: { ...localDraft.hero, primaryCtaLabel: val },
                        })
                      }
                    />
                  </div>
                  <div>
                    <FieldLabel label="Secondary Link Label" />
                    <TextInput
                      value={localDraft.hero.secondaryCtaLabel}
                      onChange={(val) =>
                        setLocalDraft({
                          ...localDraft,
                          hero: { ...localDraft.hero, secondaryCtaLabel: val },
                        })
                      }
                    />
                  </div>
                </div>

                <ImageField
                  label="Hero Feature Visual"
                  value={localDraft.hero.heroImageUrl}
                  onChange={(val) =>
                    setLocalDraft({
                      ...localDraft,
                      hero: { ...localDraft.hero, heroImageUrl: val },
                    })
                  }
                />

                <div className="space-y-3 pt-2 border-t border-slate-100">
                  <FieldLabel label="Hero Proof Stats (3 Columns)" />
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {localDraft.hero.stats.map((stat, idx) => (
                      <div key={idx} className="rounded-lg border border-slate-200 p-3 space-y-2">
                        <TextInput
                          value={stat.value}
                          placeholder="Value"
                          onChange={(val) => {
                            const next = [...localDraft.hero.stats];
                            next[idx] = { ...stat, value: val };
                            setLocalDraft({
                              ...localDraft,
                              hero: { ...localDraft.hero, stats: next },
                            });
                          }}
                        />
                        <TextInput
                          value={stat.label}
                          placeholder="Label"
                          onChange={(val) => {
                            const next = [...localDraft.hero.stats];
                            next[idx] = { ...stat, label: val };
                            setLocalDraft({
                              ...localDraft,
                              hero: { ...localDraft.hero, stats: next },
                            });
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-slate-100">
                  <FieldLabel label="Quick Task Strip (6 Items Below Hero)" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {localDraft.hero.quickTasks.map((task, idx) => (
                      <div key={idx} className="rounded-lg border border-slate-200 p-3 space-y-2">
                        <TextInput
                          value={task.label}
                          onChange={(val) => {
                            const next = [...localDraft.hero.quickTasks];
                            next[idx] = { ...task, label: val };
                            setLocalDraft({
                              ...localDraft,
                              hero: { ...localDraft.hero, quickTasks: next },
                            });
                          }}
                        />
                        <TextInput
                          value={task.detail}
                          onChange={(val) => {
                            const next = [...localDraft.hero.quickTasks];
                            next[idx] = { ...task, detail: val };
                            setLocalDraft({
                              ...localDraft,
                              hero: { ...localDraft.hero, quickTasks: next },
                            });
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 3. SPOTLIGHTS & PORTFOLIO */}
            {activeSection === "spotlights" && (
              <div className="space-y-8">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="font-heading text-lg font-bold text-slate-900">
                    Latest Spotlights &amp; Technology Portfolio Tabs
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <FieldLabel label="Spotlights Eyebrow" />
                    <TextInput
                      value={localDraft.spotlights.sectionEyebrow}
                      onChange={(val) =>
                        setLocalDraft({
                          ...localDraft,
                          spotlights: { ...localDraft.spotlights, sectionEyebrow: val },
                        })
                      }
                    />
                  </div>
                  <div>
                    <FieldLabel label="Spotlights Section Title" />
                    <TextInput
                      value={localDraft.spotlights.sectionTitle}
                      onChange={(val) =>
                        setLocalDraft({
                          ...localDraft,
                          spotlights: { ...localDraft.spotlights, sectionTitle: val },
                        })
                      }
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-slate-900">
                    3 Editorial Spotlight Cards
                  </h3>
                  {localDraft.spotlights.items.map((item, idx) => (
                    <div key={idx} className="rounded-lg border border-slate-200 p-4 space-y-3">
                      <div className="text-xs font-mono font-semibold text-[#093c56]">
                        Spotlight #{idx + 1}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <FieldLabel label="Kicker" />
                          <TextInput
                            value={item.kicker}
                            onChange={(val) => {
                              const next = [...localDraft.spotlights.items];
                              next[idx] = { ...item, kicker: val };
                              setLocalDraft({
                                ...localDraft,
                                spotlights: { ...localDraft.spotlights, items: next },
                              });
                            }}
                          />
                        </div>
                        <div>
                          <FieldLabel label="CTA Link Label" />
                          <TextInput
                            value={item.ctaLabel}
                            onChange={(val) => {
                              const next = [...localDraft.spotlights.items];
                              next[idx] = { ...item, ctaLabel: val };
                              setLocalDraft({
                                ...localDraft,
                                spotlights: { ...localDraft.spotlights, items: next },
                              });
                            }}
                          />
                        </div>
                      </div>
                      <div>
                        <FieldLabel label="Card Headline" />
                        <TextInput
                          value={item.title}
                          onChange={(val) => {
                            const next = [...localDraft.spotlights.items];
                            next[idx] = { ...item, title: val };
                            setLocalDraft({
                              ...localDraft,
                              spotlights: { ...localDraft.spotlights, items: next },
                            });
                          }}
                        />
                      </div>
                      <div>
                        <FieldLabel label="Summary" />
                        <TextArea
                          rows={2}
                          value={item.summary}
                          onChange={(val) => {
                            const next = [...localDraft.spotlights.items];
                            next[idx] = { ...item, summary: val };
                            setLocalDraft({
                              ...localDraft,
                              spotlights: { ...localDraft.spotlights, items: next },
                            });
                          }}
                        />
                      </div>
                      <ImageField
                        label={`Spotlight #${idx + 1} Image`}
                        value={item.imageUrl}
                        onChange={(val) => {
                          const next = [...localDraft.spotlights.items];
                          next[idx] = { ...item, imageUrl: val };
                          setLocalDraft({
                            ...localDraft,
                            spotlights: { ...localDraft.spotlights, items: next },
                          });
                        }}
                      />
                    </div>
                  ))}
                </div>

                <div className="space-y-4 border-t border-slate-200 pt-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <FieldLabel label="Portfolio Eyebrow" />
                      <TextInput
                        value={localDraft.spotlights.portfolioEyebrow}
                        onChange={(val) =>
                          setLocalDraft({
                            ...localDraft,
                            spotlights: {
                              ...localDraft.spotlights,
                              portfolioEyebrow: val,
                            },
                          })
                        }
                      />
                    </div>
                    <div>
                      <FieldLabel label="Portfolio Title" />
                      <TextInput
                        value={localDraft.spotlights.portfolioTitle}
                        onChange={(val) =>
                          setLocalDraft({
                            ...localDraft,
                            spotlights: {
                              ...localDraft.spotlights,
                              portfolioTitle: val,
                            },
                          })
                        }
                      />
                    </div>
                  </div>

                  {localDraft.spotlights.domains.map((dom, idx) => (
                    <div key={dom.id} className="rounded-lg border border-slate-200 p-4 space-y-3">
                      <div className="text-xs font-mono font-semibold text-[#093c56]">
                        Portfolio Tab: {dom.tabLabel}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <FieldLabel label="Tab Label" />
                          <TextInput
                            value={dom.tabLabel}
                            onChange={(val) => {
                              const next = [...localDraft.spotlights.domains];
                              next[idx] = { ...dom, tabLabel: val };
                              setLocalDraft({
                                ...localDraft,
                                spotlights: { ...localDraft.spotlights, domains: next },
                              });
                            }}
                          />
                        </div>
                        <div>
                          <FieldLabel label="Eyebrow" />
                          <TextInput
                            value={dom.eyebrow}
                            onChange={(val) => {
                              const next = [...localDraft.spotlights.domains];
                              next[idx] = { ...dom, eyebrow: val };
                              setLocalDraft({
                                ...localDraft,
                                spotlights: { ...localDraft.spotlights, domains: next },
                              });
                            }}
                          />
                        </div>
                      </div>
                      <div>
                        <FieldLabel label="Headline" />
                        <TextInput
                          value={dom.headline}
                          onChange={(val) => {
                            const next = [...localDraft.spotlights.domains];
                            next[idx] = { ...dom, headline: val };
                            setLocalDraft({
                              ...localDraft,
                              spotlights: { ...localDraft.spotlights, domains: next },
                            });
                          }}
                        />
                      </div>
                      <div>
                        <FieldLabel label="Description" />
                        <TextArea
                          rows={2}
                          value={dom.description}
                          onChange={(val) => {
                            const next = [...localDraft.spotlights.domains];
                            next[idx] = { ...dom, description: val };
                            setLocalDraft({
                              ...localDraft,
                              spotlights: { ...localDraft.spotlights, domains: next },
                            });
                          }}
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <FieldLabel label="Metric Figure" />
                          <TextInput
                            value={dom.metricValue}
                            onChange={(val) => {
                              const next = [...localDraft.spotlights.domains];
                              next[idx] = { ...dom, metricValue: val };
                              setLocalDraft({
                                ...localDraft,
                                spotlights: { ...localDraft.spotlights, domains: next },
                              });
                            }}
                          />
                        </div>
                        <div>
                          <FieldLabel label="Metric Label" />
                          <TextInput
                            value={dom.metricLabel}
                            onChange={(val) => {
                              const next = [...localDraft.spotlights.domains];
                              next[idx] = { ...dom, metricLabel: val };
                              setLocalDraft({
                                ...localDraft,
                                spotlights: { ...localDraft.spotlights, domains: next },
                              });
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. CAPABILITIES & PRACTICES */}
            {activeSection === "capabilities" && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="font-heading text-lg font-bold text-slate-900">
                    Core Capabilities &amp; Specialist Practices
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <FieldLabel label="Section Eyebrow" />
                    <TextInput
                      value={localDraft.capabilities.sectionEyebrow}
                      onChange={(val) =>
                        setLocalDraft({
                          ...localDraft,
                          capabilities: {
                            ...localDraft.capabilities,
                            sectionEyebrow: val,
                          },
                        })
                      }
                    />
                  </div>
                  <div>
                    <FieldLabel label="Section Title" />
                    <TextInput
                      value={localDraft.capabilities.sectionTitle}
                      onChange={(val) =>
                        setLocalDraft({
                          ...localDraft,
                          capabilities: { ...localDraft.capabilities, sectionTitle: val },
                        })
                      }
                    />
                  </div>
                </div>
                <div>
                  <FieldLabel label="Section Subtitle" />
                  <TextArea
                    rows={2}
                    value={localDraft.capabilities.sectionSubtitle}
                    onChange={(val) =>
                      setLocalDraft({
                        ...localDraft,
                        capabilities: {
                          ...localDraft.capabilities,
                          sectionSubtitle: val,
                        },
                      })
                    }
                  />
                </div>

                <div className="space-y-4">
                  {localDraft.capabilities.pillars.map((pillar, idx) => (
                    <div key={pillar.serviceId} className="rounded-lg border border-slate-200 p-4 space-y-3">
                      <div className="text-xs font-mono font-semibold text-[#093c56]">
                        {pillar.number} · {pillar.title}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <FieldLabel label="Title" />
                          <TextInput
                            value={pillar.title}
                            onChange={(val) => {
                              const next = [...localDraft.capabilities.pillars];
                              next[idx] = { ...pillar, title: val };
                              setLocalDraft({
                                ...localDraft,
                                capabilities: { ...localDraft.capabilities, pillars: next },
                              });
                            }}
                          />
                        </div>
                        <div>
                          <FieldLabel label="Scope Subtitle" />
                          <TextInput
                            value={pillar.scope}
                            onChange={(val) => {
                              const next = [...localDraft.capabilities.pillars];
                              next[idx] = { ...pillar, scope: val };
                              setLocalDraft({
                                ...localDraft,
                                capabilities: { ...localDraft.capabilities, pillars: next },
                              });
                            }}
                          />
                        </div>
                      </div>
                      <div>
                        <FieldLabel label="Summary" />
                        <TextArea
                          rows={2}
                          value={pillar.summary}
                          onChange={(val) => {
                            const next = [...localDraft.capabilities.pillars];
                            next[idx] = { ...pillar, summary: val };
                            setLocalDraft({
                              ...localDraft,
                              capabilities: { ...localDraft.capabilities, pillars: next },
                            });
                          }}
                        />
                      </div>
                      <div>
                        <FieldLabel label="Outcome Line" />
                        <TextInput
                          value={pillar.outcome}
                          onChange={(val) => {
                            const next = [...localDraft.capabilities.pillars];
                            next[idx] = { ...pillar, outcome: val };
                            setLocalDraft({
                              ...localDraft,
                              capabilities: { ...localDraft.capabilities, pillars: next },
                            });
                          }}
                        />
                      </div>
                      <ImageField
                        label="Capability Card Image"
                        value={pillar.imageUrl}
                        onChange={(val) => {
                          const next = [...localDraft.capabilities.pillars];
                          next[idx] = { ...pillar, imageUrl: val };
                          setLocalDraft({
                            ...localDraft,
                            capabilities: { ...localDraft.capabilities, pillars: next },
                          });
                        }}
                      />
                    </div>
                  ))}
                </div>

                <div className="space-y-3 border-t border-slate-200 pt-5">
                  <FieldLabel label="Specialist Practices Strip (4 Columns)" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {localDraft.capabilities.focused.map((item, idx) => (
                      <div key={idx} className="rounded-lg border border-slate-200 p-3 space-y-2">
                        <TextInput
                          value={item.title}
                          onChange={(val) => {
                            const next = [...localDraft.capabilities.focused];
                            next[idx] = { ...item, title: val };
                            setLocalDraft({
                              ...localDraft,
                              capabilities: { ...localDraft.capabilities, focused: next },
                            });
                          }}
                        />
                        <TextArea
                          rows={2}
                          value={item.detail}
                          onChange={(val) => {
                            const next = [...localDraft.capabilities.focused];
                            next[idx] = { ...item, detail: val };
                            setLocalDraft({
                              ...localDraft,
                              capabilities: { ...localDraft.capabilities, focused: next },
                            });
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 5. PROOF & CASE STUDIES */}
            {activeSection === "proof" && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="font-heading text-lg font-bold text-slate-900">
                    Benchmarks, Customer Outcomes &amp; Technical Briefings
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <FieldLabel label="Proof Eyebrow" />
                    <TextInput
                      value={localDraft.proof.sectionEyebrow}
                      onChange={(val) =>
                        setLocalDraft({
                          ...localDraft,
                          proof: { ...localDraft.proof, sectionEyebrow: val },
                        })
                      }
                    />
                  </div>
                  <div>
                    <FieldLabel label="Proof Section Title" />
                    <TextInput
                      value={localDraft.proof.sectionTitle}
                      onChange={(val) =>
                        setLocalDraft({
                          ...localDraft,
                          proof: { ...localDraft.proof, sectionTitle: val },
                        })
                      }
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-slate-900">4 Key Benchmarks</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {localDraft.proof.benchmarks.map((b, idx) => (
                      <div key={idx} className="rounded-lg border border-slate-200 p-3 space-y-2">
                        <div className="grid grid-cols-2 gap-2">
                          <TextInput
                            value={b.value}
                            onChange={(val) => {
                              const next = [...localDraft.proof.benchmarks];
                              next[idx] = { ...b, value: val };
                              setLocalDraft({
                                ...localDraft,
                                proof: { ...localDraft.proof, benchmarks: next },
                              });
                            }}
                          />
                          <TextInput
                            value={b.label}
                            onChange={(val) => {
                              const next = [...localDraft.proof.benchmarks];
                              next[idx] = { ...b, label: val };
                              setLocalDraft({
                                ...localDraft,
                                proof: { ...localDraft.proof, benchmarks: next },
                              });
                            }}
                          />
                        </div>
                        <TextInput
                          value={b.detail}
                          onChange={(val) => {
                            const next = [...localDraft.proof.benchmarks];
                            next[idx] = { ...b, detail: val };
                            setLocalDraft({
                              ...localDraft,
                              proof: { ...localDraft.proof, benchmarks: next },
                            });
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 border-t border-slate-200 pt-5">
                  <h3 className="text-sm font-bold text-slate-900">Customer Case Studies</h3>
                  {localDraft.proof.caseStudies.map((cs, idx) => (
                    <div key={cs.id} className="rounded-lg border border-slate-200 p-4 space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <FieldLabel label="Client" />
                          <TextInput
                            value={cs.client}
                            onChange={(val) => {
                              const next = [...localDraft.proof.caseStudies];
                              next[idx] = { ...cs, client: val };
                              setLocalDraft({
                                ...localDraft,
                                proof: { ...localDraft.proof, caseStudies: next },
                              });
                            }}
                          />
                        </div>
                        <div>
                          <FieldLabel label="Industry" />
                          <TextInput
                            value={cs.industry}
                            onChange={(val) => {
                              const next = [...localDraft.proof.caseStudies];
                              next[idx] = { ...cs, industry: val };
                              setLocalDraft({
                                ...localDraft,
                                proof: { ...localDraft.proof, caseStudies: next },
                              });
                            }}
                          />
                        </div>
                      </div>
                      <div>
                        <FieldLabel label="Headline" />
                        <TextInput
                          value={cs.headline}
                          onChange={(val) => {
                            const next = [...localDraft.proof.caseStudies];
                            next[idx] = { ...cs, headline: val };
                            setLocalDraft({
                              ...localDraft,
                              proof: { ...localDraft.proof, caseStudies: next },
                            });
                          }}
                        />
                      </div>
                      <div>
                        <FieldLabel label="Outcome Summary" />
                        <TextArea
                          rows={2}
                          value={cs.outcome}
                          onChange={(val) => {
                            const next = [...localDraft.proof.caseStudies];
                            next[idx] = { ...cs, outcome: val };
                            setLocalDraft({
                              ...localDraft,
                              proof: { ...localDraft.proof, caseStudies: next },
                            });
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 6. ABOUT, SERVICES & SOLUTIONS */}
            {activeSection === "catalog" && (
              <div className="space-y-8">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="font-heading text-lg font-bold text-slate-900">
                    Why Coreenact (About), Services &amp; Solution Pillars
                  </h2>
                </div>

                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-slate-900">About &amp; Mission</h3>
                  <div>
                    <FieldLabel label="About Headline" />
                    <TextInput
                      value={localDraft.about.headline}
                      onChange={(val) =>
                        setLocalDraft({
                          ...localDraft,
                          about: { ...localDraft.about, headline: val },
                        })
                      }
                    />
                  </div>
                  <div>
                    <FieldLabel label="Mission Statement" />
                    <TextArea
                      rows={2}
                      value={localDraft.about.mission}
                      onChange={(val) =>
                        setLocalDraft({
                          ...localDraft,
                          about: { ...localDraft.about, mission: val },
                        })
                      }
                    />
                  </div>
                  <div>
                    <FieldLabel label="Company Story" />
                    <TextArea
                      rows={3}
                      value={localDraft.about.story}
                      onChange={(val) =>
                        setLocalDraft({
                          ...localDraft,
                          about: { ...localDraft.about, story: val },
                        })
                      }
                    />
                  </div>
                </div>

                <div className="space-y-3 border-t border-slate-200 pt-5">
                  <h3 className="text-sm font-bold text-slate-900">Solution Pillars (/solutions)</h3>
                  {localDraft.solutions.map((sol, idx) => (
                    <div key={sol.id} className="rounded-lg border border-slate-200 p-4 space-y-2.5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <TextInput
                          value={sol.title}
                          onChange={(val) => {
                            const next = [...localDraft.solutions];
                            next[idx] = { ...sol, title: val };
                            setLocalDraft({ ...localDraft, solutions: next });
                          }}
                        />
                        <TextInput
                          value={sol.subtitle}
                          onChange={(val) => {
                            const next = [...localDraft.solutions];
                            next[idx] = { ...sol, subtitle: val };
                            setLocalDraft({ ...localDraft, solutions: next });
                          }}
                        />
                      </div>
                      <TextArea
                        rows={2}
                        value={sol.description}
                        onChange={(val) => {
                          const next = [...localDraft.solutions];
                          next[idx] = { ...sol, description: val };
                          setLocalDraft({ ...localDraft, solutions: next });
                        }}
                      />
                    </div>
                  ))}
                </div>

                <div className="space-y-3 border-t border-slate-200 pt-5">
                  <h3 className="text-sm font-bold text-slate-900">Services Catalog (/services)</h3>
                  {localDraft.services.map((svc, idx) => (
                    <div key={svc.id} className="rounded-lg border border-slate-200 p-4 space-y-2.5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <TextInput
                          value={svc.title}
                          onChange={(val) => {
                            const next = [...localDraft.services];
                            next[idx] = { ...svc, title: val };
                            setLocalDraft({ ...localDraft, services: next });
                          }}
                        />
                        <TextInput
                          value={svc.badge}
                          onChange={(val) => {
                            const next = [...localDraft.services];
                            next[idx] = { ...svc, badge: val };
                            setLocalDraft({ ...localDraft, services: next });
                          }}
                        />
                      </div>
                      <TextArea
                        rows={2}
                        value={svc.description}
                        onChange={(val) => {
                          const next = [...localDraft.services];
                          next[idx] = { ...svc, description: val };
                          setLocalDraft({ ...localDraft, services: next });
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 7. CONTACT, OFFICES & FOOTER */}
            {activeSection === "contact" && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="font-heading text-lg font-bold text-slate-900">
                    Contact Details, Delivery Hubs &amp; Footer
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <FieldLabel label="Public Inbox Email" />
                    <TextInput
                      value={localDraft.contact.email}
                      onChange={(val) =>
                        setLocalDraft({
                          ...localDraft,
                          contact: { ...localDraft.contact, email: val },
                        })
                      }
                    />
                  </div>
                  <div>
                    <FieldLabel label="Display Phone" />
                    <TextInput
                      value={localDraft.contact.phone}
                      onChange={(val) =>
                        setLocalDraft({
                          ...localDraft,
                          contact: {
                            ...localDraft.contact,
                            phone: val,
                            phoneRaw: val.replace(/[^0-9]/g, "").slice(-10) || localDraft.contact.phoneRaw,
                          },
                        })
                      }
                    />
                  </div>
                  <div>
                    <FieldLabel label="WhatsApp URL" />
                    <TextInput
                      value={localDraft.contact.whatsappUrl}
                      onChange={(val) =>
                        setLocalDraft({
                          ...localDraft,
                          contact: { ...localDraft.contact, whatsappUrl: val },
                        })
                      }
                    />
                  </div>
                  <div>
                    <FieldLabel label="Brand Tagline" />
                    <TextInput
                      value={localDraft.contact.tagline}
                      onChange={(val) =>
                        setLocalDraft({
                          ...localDraft,
                          contact: { ...localDraft.contact, tagline: val },
                        })
                      }
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <FieldLabel label="India Engineering CoE Address" />
                    <TextArea
                      rows={2}
                      value={localDraft.contact.addressIndia}
                      onChange={(val) =>
                        setLocalDraft({
                          ...localDraft,
                          contact: { ...localDraft.contact, addressIndia: val },
                        })
                      }
                    />
                  </div>
                  <div>
                    <FieldLabel label="Canada Practice Hub Address" />
                    <TextArea
                      rows={2}
                      value={localDraft.contact.addressCanada}
                      onChange={(val) =>
                        setLocalDraft({
                          ...localDraft,
                          contact: { ...localDraft.contact, addressCanada: val },
                        })
                      }
                    />
                  </div>
                </div>

                <div className="space-y-4 border-t border-slate-200 pt-5">
                  <h3 className="text-sm font-bold text-slate-900">Footer Copy</h3>
                  <div>
                    <FieldLabel label="Footer Discovery Headline" />
                    <TextInput
                      value={localDraft.footer.headline}
                      onChange={(val) =>
                        setLocalDraft({
                          ...localDraft,
                          footer: { ...localDraft.footer, headline: val },
                        })
                      }
                    />
                  </div>
                  <div>
                    <FieldLabel label="Footer Discovery Description" />
                    <TextArea
                      rows={2}
                      value={localDraft.footer.description}
                      onChange={(val) =>
                        setLocalDraft({
                          ...localDraft,
                          footer: { ...localDraft.footer, description: val },
                        })
                      }
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <FieldLabel label="Footer CTA Button" />
                      <TextInput
                        value={localDraft.footer.ctaLabel}
                        onChange={(val) =>
                          setLocalDraft({
                            ...localDraft,
                            footer: { ...localDraft.footer, ctaLabel: val },
                          })
                        }
                      />
                    </div>
                    <div>
                      <FieldLabel label="Copyright Legal Name" />
                      <TextInput
                        value={localDraft.footer.copyrightName}
                        onChange={(val) =>
                          setLocalDraft({
                            ...localDraft,
                            footer: { ...localDraft.footer, copyrightName: val },
                          })
                        }
                      />
                    </div>
                    <div>
                      <FieldLabel label="Certifications Tagline" />
                      <TextInput
                        value={localDraft.footer.locationTag}
                        onChange={(val) =>
                          setLocalDraft({
                            ...localDraft,
                            footer: { ...localDraft.footer, locationTag: val },
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 8. PUBLISH HISTORY & ADMINS */}
            {activeSection === "history" && (
              <div className="space-y-8">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <h2 className="font-heading text-lg font-bold text-slate-900">
                      Publish History &amp; Administrator Access
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                      Every live publication creates an immutable snapshot you can restore to draft at any time.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    disabled={busyAction !== null}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Reset Draft to Defaults</span>
                  </button>
                </div>

                {/* Publish History List */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-slate-900">Recent Published Snapshots</h3>
                  {revisions.length === 0 ? (
                    <div className="rounded-lg border border-slate-200 p-4 text-xs text-slate-500">
                      No revisions published yet. Click &quot;Publish Live&quot; above to publish your first snapshot.
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-200 rounded-lg border border-slate-200">
                      {revisions.map((rev) => (
                        <div
                          key={rev.id}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 text-xs"
                        >
                          <div className="space-y-0.5">
                            <div className="font-semibold text-slate-900">
                              v{rev.version} — {rev.summary}
                            </div>
                            <div className="text-slate-500 font-mono">
                              {new Date(rev.publishedAt).toLocaleString()} · {rev.publishedByEmail}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={async () => {
                              await restoreRevisionToDraft(rev);
                              setStatusMessage({
                                type: "success",
                                text: `Loaded v${rev.version} into draft. Review and click 'Publish Live' to make it active.`,
                              });
                            }}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#093c56] hover:bg-slate-50 cursor-pointer shrink-0"
                          >
                            <span>Restore to Draft</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Secondary Admin Manager (Primary Admin Only) */}
                {isPrimaryAdmin && (
                  <div className="space-y-4 border-t border-slate-200 pt-6">
                    <h3 className="text-sm font-bold text-slate-900">
                      Authorized Administrators
                    </h3>
                    <div className="rounded-lg border border-slate-200 p-4 text-xs flex items-center justify-between">
                      <div>
                        <span className="font-semibold text-slate-900">
                          {PRIMARY_ADMIN_EMAIL}
                        </span>
                        <span className="ml-2 text-slate-500">(Primary Owner)</span>
                      </div>
                      <span className="font-mono text-emerald-700 font-semibold">
                        Active
                      </span>
                    </div>

                    {admins.map((adm) => (
                      <div
                        key={adm.uid}
                        className="rounded-lg border border-slate-200 p-3 text-xs flex items-center justify-between"
                      >
                        <div>
                          <div className="font-semibold text-slate-900">{adm.email}</div>
                          <div className="font-mono text-slate-500">UID: {adm.uid}</div>
                        </div>
                        <button
                          type="button"
                          onClick={async () => {
                            await revokeAdminAccess(adm.uid);
                            setAdmins(await loadAdmins());
                          }}
                          className="inline-flex items-center gap-1 text-slate-500 hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    ))}

                    <form
                      onSubmit={handleAddAdmin}
                      className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-3"
                    >
                      <div className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
                        <UserPlus className="w-3.5 h-3.5" />
                        <span>Grant Secondary Admin Access</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <TextInput
                          value={newAdminUid}
                          onChange={setNewAdminUid}
                          placeholder="Firebase User UID"
                        />
                        <TextInput
                          type="email"
                          value={newAdminEmail}
                          onChange={setNewAdminEmail}
                          placeholder="teammate@company.com"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-lg bg-[#093c56] text-white text-xs font-semibold hover:bg-[#073146] cursor-pointer"
                      >
                        Add Admin
                      </button>
                    </form>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
