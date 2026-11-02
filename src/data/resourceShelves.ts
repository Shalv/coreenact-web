/**
 * The resource shelves, named once.
 *
 * The navigation's Resources menu and the resources page both read from here.
 * Two reasons: a shelf cannot be renamed on one side and left stale on the
 * other, and the menu must not drag the page's own 24 KB catalogue into the
 * first paint just to draw a dropdown - that catalogue stays in the lazy chunk
 * where the router put it.
 *
 * ResourceCategory.id is typed against this list, so adding a shelf to the
 * catalogue without naming it here is a build error rather than a menu that
 * silently lost an entry.
 */
export const RESOURCE_SHELVES = [
  { id: "documentation", title: "Product Documentation & Microsoft Learn" },
  { id: "localization", title: "India Statutory Localization & GST Hub" },
  { id: "training", title: "Training, Learning Paths & Certifications" },
  { id: "developer", title: "Developer Architecture & AL Extensions" },
  { id: "community-appsource", title: "AppSource Ecosystem & Community Forums" },
  { id: "migration-whitepapers", title: "Migration Playbooks & Analyst Reports" },
] as const;

export type ResourceShelfId = (typeof RESOURCE_SHELVES)[number]["id"];

export const RESOURCE_SHELF_TITLES: Record<ResourceShelfId, string> = Object.fromEntries(
  RESOURCE_SHELVES.map((shelf) => [shelf.id, shelf.title])
) as Record<ResourceShelfId, string>;
