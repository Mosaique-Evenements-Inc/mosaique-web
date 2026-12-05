import { collaborators as footerCollaborators } from "@/features/site-shell/content/collaborators";
import type { TreeLinkSocialIconSlug } from "./social-icons";

export type TreeLinkSocialId = TreeLinkSocialIconSlug;
export type TreeLinkCollaborator = (typeof footerCollaborators)[number];
export type TreeLinkCollaboratorName = TreeLinkCollaborator["nombre"];

export interface TreeLinkSocial {
  id: TreeLinkSocialId;
  label: "Instagram" | "TikTok" | "Facebook";
  url: string | null;
}

export interface TreeLinkEventSlot {
  id: `event-slot-${string}`;
  status: "pending";
}

export const treeLinkContent = {
  brand: {
    name: "MOSAÏQUE",
    qualifier: "ÉVÉNEMENTS",
    location: "Montréal, Québec",
  },
  website: {
    href: "/",
  },
  agenda: {
    slots: [
      { id: "event-slot-01", status: "pending" },
      { id: "event-slot-02", status: "pending" },
      { id: "event-slot-03", status: "pending" },
    ] satisfies readonly TreeLinkEventSlot[],
  },
  socials: [
    {
      id: "instagram",
      label: "Instagram",
      url: "https://www.instagram.com/mosaiqueevenements",
    },
    {
      id: "tiktok",
      label: "TikTok",
      url: "https://www.tiktok.com/@mosaiqueevenements",
    },
    {
      id: "facebook",
      label: "Facebook",
      url: "https://www.facebook.com/share/1EmrcfdrXE/?mibextid=wwXIfr",
    },
  ] satisfies readonly TreeLinkSocial[],
  collaborators: footerCollaborators,
} as const;
