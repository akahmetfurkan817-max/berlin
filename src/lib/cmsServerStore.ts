import fs from "fs/promises";
import path from "path";
import {
  doc,
  getDoc,
  setDoc,
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { getFirebaseDb, isFirebaseConfigured } from "./firebase";
import {
  DEFAULT_CMS_CONTENT,
  slugify,
  type CmsContent,
  type FormSubmission,
} from "./cmsTypes";

const DATA_DIR = path.join(process.cwd(), "data");
const CMS_FILE = path.join(DATA_DIR, "cms.json");
const SUBMISSIONS_FILE = path.join(DATA_DIR, "submissions.json");

async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

function normalizeCms(raw: Partial<CmsContent>): CmsContent {
  const products = (raw.products?.length ? raw.products : DEFAULT_CMS_CONTENT.products).map(
    (p) => ({
      ...p,
      slug: p.slug || slugify(p.name),
      showPrice: p.showPrice ?? false,
    })
  );

  return {
    hero: raw.hero ?? DEFAULT_CMS_CONTENT.hero,
    about: raw.about?.blocks?.length ? raw.about : DEFAULT_CMS_CONTENT.about,
    contact: raw.contact ?? DEFAULT_CMS_CONTENT.contact,
    franchise: raw.franchise?.pillars?.length
      ? raw.franchise
      : DEFAULT_CMS_CONTENT.franchise,
    products,
    branches: raw.branches?.length ? raw.branches : DEFAULT_CMS_CONTENT.branches,
    updatedAt: raw.updatedAt || new Date().toISOString(),
  };
}

export async function readCmsContent(): Promise<{
  content: CmsContent;
  backend: "firebase" | "local";
}> {
  const db = getFirebaseDb();
  if (db) {
    try {
      const snap = await getDoc(doc(db, "site_content", "main"));
      if (snap.exists()) {
        return {
          content: normalizeCms(snap.data() as Partial<CmsContent>),
          backend: "firebase",
        };
      }
      await setDoc(doc(db, "site_content", "main"), DEFAULT_CMS_CONTENT);
      return { content: DEFAULT_CMS_CONTENT, backend: "firebase" };
    } catch {
      // Fallback to local file if Firestore rules or network unavailable
    }
  }

  await ensureDir();
  try {
    const raw = await fs.readFile(CMS_FILE, "utf-8");
    return {
      content: normalizeCms(JSON.parse(raw) as Partial<CmsContent>),
      backend: "local",
    };
  } catch {
    await fs.writeFile(
      CMS_FILE,
      JSON.stringify(DEFAULT_CMS_CONTENT, null, 2),
      "utf-8"
    );
    return { content: DEFAULT_CMS_CONTENT, backend: "local" };
  }
}

export async function writeCmsContent(content: CmsContent): Promise<{
  content: CmsContent;
  backend: "firebase" | "local";
}> {
  const updated = normalizeCms({
    ...content,
    updatedAt: new Date().toISOString(),
  });

  const db = getFirebaseDb();
  if (db) {
    try {
      await setDoc(doc(db, "site_content", "main"), updated);
      return { content: updated, backend: "firebase" };
    } catch {
      // Fallback to local
    }
  }

  await ensureDir();
  await fs.writeFile(CMS_FILE, JSON.stringify(updated, null, 2), "utf-8");
  return {
    content: updated,
    backend: isFirebaseConfigured ? "firebase" : "local",
  };
}

export async function readSubmissions(): Promise<FormSubmission[]> {
  const db = getFirebaseDb();
  if (db) {
    try {
      const snaps = await getDocs(collection(db, "submissions"));
      return snaps.docs
        .map((d) => ({ id: d.id, ...(d.data() as Omit<FormSubmission, "id">) }))
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    } catch {
      // Fallback to local
    }
  }

  await ensureDir();
  try {
    const raw = await fs.readFile(SUBMISSIONS_FILE, "utf-8");
    return JSON.parse(raw) as FormSubmission[];
  } catch {
    return [];
  }
}

export async function appendSubmission(
  payload: Omit<FormSubmission, "id" | "status" | "createdAt">
): Promise<FormSubmission> {
  const entry: FormSubmission = {
    ...payload,
    id: `sub_${Date.now()}`,
    status: "yeni",
    createdAt: new Date().toISOString(),
  };

  const db = getFirebaseDb();
  if (db) {
    try {
      const { id: _ignored, ...rest } = entry;
      const ref = await addDoc(collection(db, "submissions"), rest);
      return { ...entry, id: ref.id };
    } catch {
      // Fallback to local
    }
  }

  const list = await readSubmissions();
  const next = [entry, ...list];
  await ensureDir();
  await fs.writeFile(SUBMISSIONS_FILE, JSON.stringify(next, null, 2), "utf-8");
  return entry;
}

export async function markSubmissionReviewed(id: string): Promise<void> {
  const db = getFirebaseDb();
  if (db) {
    try {
      await updateDoc(doc(db, "submissions", id), { status: "incelendi" });
      return;
    } catch {
      // Fallback to local
    }
  }

  const list = await readSubmissions();
  const next = list.map((s) =>
    s.id === id ? { ...s, status: "incelendi" as const } : s
  );
  await ensureDir();
  await fs.writeFile(SUBMISSIONS_FILE, JSON.stringify(next, null, 2), "utf-8");
}

export async function deleteSubmission(id: string): Promise<void> {
  const db = getFirebaseDb();
  if (db) {
    try {
      await deleteDoc(doc(db, "submissions", id));
      return;
    } catch {
      // Fallback to local
    }
  }

  const list = await readSubmissions();
  const next = list.filter((s) => s.id !== id);
  await ensureDir();
  await fs.writeFile(SUBMISSIONS_FILE, JSON.stringify(next, null, 2), "utf-8");
}
