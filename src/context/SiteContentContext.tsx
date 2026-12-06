import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from "react";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  writeBatch,
} from "firebase/firestore";
import { onAuthStateChanged, type User } from "firebase/auth";
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
  PRIMARY_ADMIN_EMAIL,
} from "../lib/firebase";
import {
  DEFAULT_SITE_CMS,
  safeAssetUrl,
  safeHexColor,
  type SiteCmsPayload,
} from "../data/siteDefaults";

export interface SiteRevisionItem {
  id: string;
  version: number;
  summary: string;
  publishedAt: string;
  publishedByEmail: string;
  payload: SiteCmsPayload;
}

export interface AdminUserItem {
  uid: string;
  email: string;
  role: "admin";
  addedAt: string;
}

export interface PublishMeta {
  version: number;
  updatedAt: string | null;
  updatedByEmail: string | null;
  summary: string | null;
}

interface SiteContentContextValue {
  cms: SiteCmsPayload;
  draftCms: SiteCmsPayload;
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  isPrimaryAdmin: boolean;
  hasUnpublishedChanges: boolean;
  publishMeta: PublishMeta;
  draftMeta: PublishMeta;
  saveDraft: (nextPayload: SiteCmsPayload, summary?: string) => Promise<void>;
  publishLive: (nextPayload: SiteCmsPayload, summary?: string) => Promise<void>;
  resetDraftToDefault: () => Promise<void>;
  loadRevisions: () => Promise<SiteRevisionItem[]>;
  restoreRevisionToDraft: (revision: SiteRevisionItem) => Promise<void>;
  loadAdmins: () => Promise<AdminUserItem[]>;
  grantAdminAccess: (uid: string, email: string) => Promise<void>;
  revokeAdminAccess: (uid: string) => Promise<void>;
}

const SiteContentContext = createContext<SiteContentContextValue | null>(null);

function isPlainObject(val: unknown): val is Record<string, unknown> {
  return Boolean(val) && typeof val === "object" && !Array.isArray(val);
}

function mergePayload(raw: unknown): SiteCmsPayload {
  if (!isPlainObject(raw)) return DEFAULT_SITE_CMS;
  const src = raw as Partial<SiteCmsPayload>;

  return {
    branding: {
      ...DEFAULT_SITE_CMS.branding,
      ...(isPlainObject(src.branding) ? src.branding : {}),
      logoUrl: safeAssetUrl(src.branding?.logoUrl, DEFAULT_SITE_CMS.branding.logoUrl),
      partnerLogoUrl: safeAssetUrl(
        src.branding?.partnerLogoUrl,
        DEFAULT_SITE_CMS.branding.partnerLogoUrl
      ),
      primaryColor: safeHexColor(
        src.branding?.primaryColor,
        DEFAULT_SITE_CMS.branding.primaryColor
      ),
      accentColor: safeHexColor(
        src.branding?.accentColor,
        DEFAULT_SITE_CMS.branding.accentColor
      ),
    },
    hero: {
      ...DEFAULT_SITE_CMS.hero,
      ...(isPlainObject(src.hero) ? src.hero : {}),
      heroImageUrl: safeAssetUrl(
        src.hero?.heroImageUrl,
        DEFAULT_SITE_CMS.hero.heroImageUrl
      ),
      stats:
        Array.isArray(src.hero?.stats) && src.hero.stats.length > 0
          ? src.hero.stats
          : DEFAULT_SITE_CMS.hero.stats,
      quickTasks:
        Array.isArray(src.hero?.quickTasks) && src.hero.quickTasks.length > 0
          ? src.hero.quickTasks
          : DEFAULT_SITE_CMS.hero.quickTasks,
    },
    spotlights: (() => {
      const incoming = isPlainObject(src.spotlights) ? src.spotlights : null;
      const isLegacyUnmodified =
        incoming &&
        incoming.sectionEyebrow === "Latest from Coreenact" &&
        incoming.sectionTitle === "Business Central & cloud architectures built for scale";
      if (!incoming || isLegacyUnmodified) {
        return DEFAULT_SITE_CMS.spotlights;
      }
      return {
        ...DEFAULT_SITE_CMS.spotlights,
        ...incoming,
        items:
          Array.isArray(incoming.items) && incoming.items.length > 0
            ? incoming.items.map((item, idx) => ({
                ...DEFAULT_SITE_CMS.spotlights.items[
                  idx % DEFAULT_SITE_CMS.spotlights.items.length
                ],
                ...item,
                imageUrl: safeAssetUrl(
                  item.imageUrl,
                  DEFAULT_SITE_CMS.spotlights.items[
                    idx % DEFAULT_SITE_CMS.spotlights.items.length
                  ].imageUrl
                ),
              }))
            : DEFAULT_SITE_CMS.spotlights.items,
        domains:
          Array.isArray(incoming.domains) && incoming.domains.length > 0
            ? incoming.domains.map((dom, idx) => ({
                ...DEFAULT_SITE_CMS.spotlights.domains[
                  idx % DEFAULT_SITE_CMS.spotlights.domains.length
                ],
                ...dom,
                imageUrl: safeAssetUrl(
                  dom.imageUrl,
                  DEFAULT_SITE_CMS.spotlights.domains[
                    idx % DEFAULT_SITE_CMS.spotlights.domains.length
                  ].imageUrl
                ),
              }))
            : DEFAULT_SITE_CMS.spotlights.domains,
      };
    })(),
    capabilities: {
      ...DEFAULT_SITE_CMS.capabilities,
      ...(isPlainObject(src.capabilities) ? src.capabilities : {}),
      pillars:
        Array.isArray(src.capabilities?.pillars) && src.capabilities.pillars.length > 0
          ? src.capabilities.pillars.map((pil, idx) => ({
              ...DEFAULT_SITE_CMS.capabilities.pillars[
                idx % DEFAULT_SITE_CMS.capabilities.pillars.length
              ],
              ...pil,
              imageUrl: safeAssetUrl(
                pil.imageUrl,
                DEFAULT_SITE_CMS.capabilities.pillars[
                  idx % DEFAULT_SITE_CMS.capabilities.pillars.length
                ].imageUrl
              ),
            }))
          : DEFAULT_SITE_CMS.capabilities.pillars,
      focused:
        Array.isArray(src.capabilities?.focused) && src.capabilities.focused.length > 0
          ? src.capabilities.focused
          : DEFAULT_SITE_CMS.capabilities.focused,
    },
    proof: {
      ...DEFAULT_SITE_CMS.proof,
      ...(isPlainObject(src.proof) ? src.proof : {}),
      benchmarks:
        Array.isArray(src.proof?.benchmarks) && src.proof.benchmarks.length > 0
          ? src.proof.benchmarks
          : DEFAULT_SITE_CMS.proof.benchmarks,
      caseStudies:
        Array.isArray(src.proof?.caseStudies) && src.proof.caseStudies.length > 0
          ? src.proof.caseStudies
          : DEFAULT_SITE_CMS.proof.caseStudies,
      briefings:
        Array.isArray(src.proof?.briefings) && src.proof.briefings.length > 0
          ? src.proof.briefings
          : DEFAULT_SITE_CMS.proof.briefings,
    },
    about: {
      ...DEFAULT_SITE_CMS.about,
      ...(isPlainObject(src.about) ? src.about : {}),
      pillars:
        Array.isArray(src.about?.pillars) && src.about.pillars.length > 0
          ? src.about.pillars
          : DEFAULT_SITE_CMS.about.pillars,
    },
    services:
      Array.isArray(src.services) && src.services.length > 0
        ? src.services
        : DEFAULT_SITE_CMS.services,
    solutions:
      Array.isArray(src.solutions) && src.solutions.length > 0
        ? src.solutions
        : DEFAULT_SITE_CMS.solutions,
    contact: {
      ...DEFAULT_SITE_CMS.contact,
      ...(isPlainObject(src.contact) ? src.contact : {}),
      socials: {
        ...DEFAULT_SITE_CMS.contact.socials,
        ...(isPlainObject(src.contact?.socials) ? src.contact.socials : {}),
      },
    },
    footer: {
      ...DEFAULT_SITE_CMS.footer,
      ...(isPlainObject(src.footer) ? src.footer : {}),
    },
  };
}

function formatFirestoreTime(val: unknown): string | null {
  if (!val) return null;
  if (typeof val === "object" && val !== null && "toDate" in val && typeof (val as { toDate: () => Date }).toDate === "function") {
    return (val as { toDate: () => Date }).toDate().toISOString();
  }
  if (typeof val === "string") return val;
  return null;
}

export const SiteContentProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [cms, setCms] = useState<SiteCmsPayload>(DEFAULT_SITE_CMS);
  const [draftCms, setDraftCms] = useState<SiteCmsPayload>(DEFAULT_SITE_CMS);
  const [publishMeta, setPublishMeta] = useState<PublishMeta>({
    version: 0,
    updatedAt: null,
    updatedByEmail: null,
    summary: null,
  });
  const [draftMeta, setDraftMeta] = useState<PublishMeta>({
    version: 0,
    updatedAt: null,
    updatedByEmail: null,
    summary: null,
  });

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [secondaryAdmin, setSecondaryAdmin] = useState(false);

  const isPrimaryAdmin = Boolean(
    user && user.emailVerified && user.email?.toLowerCase() === PRIMARY_ADMIN_EMAIL.toLowerCase()
  );
  const isAdmin = isPrimaryAdmin || secondaryAdmin;

  // Listen to Firebase Auth state
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser || !nextUser.emailVerified) {
        setSecondaryAdmin(false);
        setAuthReady(true);
        return;
      }
      if (nextUser.email?.toLowerCase() === PRIMARY_ADMIN_EMAIL.toLowerCase()) {
        setSecondaryAdmin(false);
        setAuthReady(true);
        return;
      }
      try {
        const snap = await getDoc(doc(db, "admins", nextUser.uid));
        setSecondaryAdmin(snap.exists() && snap.data()?.role === "admin");
      } catch {
        setSecondaryAdmin(false);
      } finally {
        setAuthReady(true);
      }
    });
    return () => unsub();
  }, []);

  // Real-time listener on public published config
  useEffect(() => {
    const pubPath = "site_settings/published";
    const unsub = onSnapshot(
      doc(db, "site_settings", "published"),
      (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          const merged = mergePayload(data.payload);
          setCms(merged);
          setPublishMeta({
            version: typeof data.version === "number" ? data.version : 1,
            updatedAt: formatFirestoreTime(data.updatedAt),
            updatedByEmail: typeof data.updatedByEmail === "string" ? data.updatedByEmail : null,
            summary: typeof data.summary === "string" ? data.summary : null,
          });
        }
      },
      (error) => {
        // Public read on non-existent document is allowed, only unexpected failures log structured error
        handleFirestoreError(error, OperationType.GET, pubPath);
      }
    );
    return () => unsub();
  }, []);

  // Admin listener on editable draft config
  useEffect(() => {
    if (!authReady || !isAdmin) {
      setDraftCms(cms);
      return;
    }
    const draftPath = "site_settings/draft";
    const unsub = onSnapshot(
      doc(db, "site_settings", "draft"),
      (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          setDraftCms(mergePayload(data.payload));
          setDraftMeta({
            version: typeof data.version === "number" ? data.version : 1,
            updatedAt: formatFirestoreTime(data.updatedAt),
            updatedByEmail: typeof data.updatedByEmail === "string" ? data.updatedByEmail : null,
            summary: typeof data.summary === "string" ? data.summary : null,
          });
        } else {
          setDraftCms(cms);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, draftPath);
      }
    );
    return () => unsub();
  }, [authReady, isAdmin, cms]);

  // Sync dynamic brand colors into root CSS tokens when live config changes
  useEffect(() => {
    const root = document.documentElement;
    const brand = safeHexColor(cms.branding.primaryColor, DEFAULT_SITE_CMS.branding.primaryColor);
    const accent = safeHexColor(cms.branding.accentColor, DEFAULT_SITE_CMS.branding.accentColor);
    root.style.setProperty("--color-brand", brand);
    root.style.setProperty("--color-blue-600", brand);
    root.style.setProperty("--color-indigo-600", brand);
    root.style.setProperty("--color-accent", accent);
    root.style.setProperty("--color-emerald-500", accent);
  }, [cms.branding.primaryColor, cms.branding.accentColor]);

  const hasUnpublishedChanges = useMemo(
    () => JSON.stringify(draftCms) !== JSON.stringify(cms),
    [draftCms, cms]
  );

  const saveDraft = useCallback(
    async (nextPayload: SiteCmsPayload, summary = "Updated website draft") => {
      if (!user || !isAdmin) throw new Error("Admin authentication required.");
      const cleaned = mergePayload(nextPayload);
      const nextVersion = (draftMeta.version || publishMeta.version || 0) + 1;
      const path = "site_settings/draft";
      try {
        await setDoc(doc(db, "site_settings", "draft"), {
          status: "draft",
          version: nextVersion,
          updatedAt: serverTimestamp(),
          updatedBy: user.uid,
          updatedByEmail: user.email || PRIMARY_ADMIN_EMAIL,
          summary: summary.slice(0, 240),
          payload: cleaned,
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
      }
    },
    [user, isAdmin, draftMeta.version, publishMeta.version]
  );

  const publishLive = useCallback(
    async (nextPayload: SiteCmsPayload, summary = "Published website updates") => {
      if (!user || !isAdmin) throw new Error("Admin authentication required.");
      const cleaned = mergePayload(nextPayload);
      const nextVersion = Math.max(publishMeta.version, draftMeta.version, 0) + 1;
      const revId = `rev_${Date.now()}_v${nextVersion}`;
      const cleanSummary = (summary || `Published v${nextVersion}`).slice(0, 240);

      try {
        const batch = writeBatch(db);
        const commonMeta = {
          version: nextVersion,
          updatedAt: serverTimestamp(),
          updatedBy: user.uid,
          updatedByEmail: user.email || PRIMARY_ADMIN_EMAIL,
          summary: cleanSummary,
          payload: cleaned,
        };
        batch.set(doc(db, "site_settings", "draft"), {
          status: "draft",
          ...commonMeta,
        });
        batch.set(doc(db, "site_settings", "published"), {
          status: "published",
          ...commonMeta,
        });
        batch.set(doc(db, "site_revisions", revId), {
          version: nextVersion,
          summary: cleanSummary,
          publishedAt: serverTimestamp(),
          publishedBy: user.uid,
          publishedByEmail: user.email || PRIMARY_ADMIN_EMAIL,
          payload: cleaned,
        });
        await batch.commit();
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, "site_settings/published");
      }
    },
    [user, isAdmin, publishMeta.version, draftMeta.version]
  );

  const resetDraftToDefault = useCallback(async () => {
    await saveDraft(DEFAULT_SITE_CMS, "Reset draft to baseline defaults");
  }, [saveDraft]);

  const loadRevisions = useCallback(async (): Promise<SiteRevisionItem[]> => {
    if (!isPrimaryAdmin) return [];
    const revPath = "site_revisions";
    try {
      const q = query(collection(db, "site_revisions"), orderBy("publishedAt", "desc"), limit(15));
      const snap = await getDocs(q);
      return snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          version: typeof data.version === "number" ? data.version : 1,
          summary: typeof data.summary === "string" ? data.summary : "Published update",
          publishedAt: formatFirestoreTime(data.publishedAt) || new Date().toISOString(),
          publishedByEmail: typeof data.publishedByEmail === "string" ? data.publishedByEmail : "",
          payload: mergePayload(data.payload),
        };
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, revPath);
    }
  }, [isPrimaryAdmin]);

  const restoreRevisionToDraft = useCallback(
    async (revision: SiteRevisionItem) => {
      await saveDraft(revision.payload, `Restored draft from v${revision.version}`);
    },
    [saveDraft]
  );

  const loadAdmins = useCallback(async (): Promise<AdminUserItem[]> => {
    if (!isPrimaryAdmin) return [];
    try {
      const snap = await getDocs(collection(db, "admins"));
      return snap.docs.map((d) => {
        const data = d.data();
        return {
          uid: String(data.uid || d.id),
          email: String(data.email || ""),
          role: "admin",
          addedAt: formatFirestoreTime(data.addedAt) || "",
        };
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, "admins");
    }
  }, [isPrimaryAdmin]);

  const grantAdminAccess = useCallback(
    async (uid: string, email: string) => {
      if (!user || !isPrimaryAdmin) throw new Error("Primary admin required.");
      const cleanUid = uid.trim();
      const cleanEmail = email.trim().toLowerCase();
      if (!/^[a-zA-Z0-9_-]{1,128}$/.test(cleanUid)) {
        throw new Error("Enter a valid Firebase UID (letters, numbers, _ or -).");
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
        throw new Error("Enter a valid Google email address.");
      }
      try {
        await setDoc(doc(db, "admins", cleanUid), {
          uid: cleanUid,
          email: cleanEmail,
          role: "admin",
          addedAt: serverTimestamp(),
          addedBy: user.uid,
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `admins/${cleanUid}`);
      }
    },
    [user, isPrimaryAdmin]
  );

  const revokeAdminAccess = useCallback(
    async (uid: string) => {
      if (!user || !isPrimaryAdmin) throw new Error("Primary admin required.");
      try {
        await deleteDoc(doc(db, "admins", uid));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `admins/${uid}`);
      }
    },
    [user, isPrimaryAdmin]
  );

  return (
    <SiteContentContext.Provider
      value={{
        cms,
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
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
};

export function useSiteContent(): SiteContentContextValue {
  const ctx = useContext(SiteContentContext);
  if (!ctx) {
    throw new Error("useSiteContent must be used inside SiteContentProvider");
  }
  return ctx;
}
