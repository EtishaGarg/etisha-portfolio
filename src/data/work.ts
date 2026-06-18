import { z } from "zod";

import workData from "../../content/work-items.json";

const externalUrl = z
  .url()
  .refine(
    (value) => value.startsWith("https://"),
    "External URLs must use HTTPS.",
  );

const linkSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  url: externalUrl,
});

const statSchema = z.object({
  label: z.string().min(1),
  value: z.string().min(1),
});

const verifiedStatsSchema = z.object({
  capturedAt: z.iso.datetime({ offset: true }),
  metrics: z.array(statSchema).min(1),
});

export const workItemSchema = z
  .object({
    id: z.string().min(1),
    category: z.enum([
      "developer-education",
      "launch",
      "creator-collaboration",
      "social-content",
    ]),
    format: z.enum(["video", "tutorial", "blog", "x-post", "linkedin-post"]),
    title: z.string().min(1),
    url: externalUrl,
    platform: z.enum(["youtube", "github", "website", "x", "linkedin"]),
    companyText: z.string().min(1),
    collaborators: z.array(z.string().min(1)).optional(),
    contributions: z.array(z.string().min(1)).min(1),
    relatedGroupId: z.string().min(1).optional(),
    featured: z.boolean(),
    featuredOrder: z.number().int().positive().nullable(),
    stats: verifiedStatsSchema.optional(),
  })
  .superRefine((item, context) => {
    if (item.featured !== (item.featuredOrder !== null)) {
      context.addIssue({
        code: "custom",
        path: ["featuredOrder"],
        message:
          "Featured items require an order; non-featured items must use null.",
      });
    }

    if (
      item.stats &&
      item.category !== "launch" &&
      item.category !== "social-content"
    ) {
      context.addIssue({
        code: "custom",
        path: ["stats"],
        message:
          "Verified stats are supported only for launch and social cards.",
      });
    }
  });

export const portfolioDataSchema = z
  .object({
    socialLinks: z.array(linkSchema),
    contactLinks: z.array(linkSchema),
    workItems: z.array(workItemSchema),
  })
  .superRefine((data, context) => {
    const ids = [
      ...data.socialLinks.map(({ id }) => id),
      ...data.contactLinks.map(({ id }) => id),
      ...data.workItems.map(({ id }) => id),
    ];

    if (new Set(ids).size !== ids.length) {
      context.addIssue({
        code: "custom",
        message: "All content IDs must be unique.",
      });
    }

    const featuredOrders = data.workItems
      .filter(({ featuredOrder }) => featuredOrder !== null)
      .map(({ featuredOrder }) => featuredOrder);

    if (new Set(featuredOrders).size !== featuredOrders.length) {
      context.addIssue({
        code: "custom",
        message: "Featured item ordering must be unique.",
      });
    }

    const launchGroups = new Map<string, number>();
    for (const item of data.workItems.filter(
      ({ category }) => category === "launch",
    )) {
      if (!item.relatedGroupId) {
        context.addIssue({
          code: "custom",
          path: ["workItems"],
          message: `Launch item ${item.id} must belong to a presentation group.`,
        });
        continue;
      }
      launchGroups.set(
        item.relatedGroupId,
        (launchGroups.get(item.relatedGroupId) ?? 0) + 1,
      );
    }

    if ([...launchGroups.values()].some((count) => count < 2)) {
      context.addIssue({
        code: "custom",
        path: ["workItems"],
        message:
          "Launch presentations must group at least two published entries.",
      });
    }
  });

export const portfolioData = portfolioDataSchema.parse(workData);
export const socialLinks = portfolioData.socialLinks;

const approvedBookingLink = portfolioData.contactLinks.find(
  ({ id }) => id === "contact-booking",
);
if (!approvedBookingLink) {
  throw new Error("The approved booking link is required.");
}

export const bookingLink = approvedBookingLink;
export const workItems = portfolioData.workItems;

export type WorkItem = (typeof workItems)[number];
export type VerifiedStats = NonNullable<WorkItem["stats"]>;

export const educationItems = workItems.filter(
  ({ category }) => category === "developer-education",
);
export const creatorItems = workItems.filter(
  ({ category }) => category === "creator-collaboration",
);
export const socialItems = workItems.filter(
  ({ category }) => category === "social-content",
);
export const launchItems = workItems.filter(
  ({ category }) => category === "launch",
);

export const featuredItems = workItems
  .filter(({ featured }) => featured)
  .sort((a, b) => (a.featuredOrder ?? 0) - (b.featuredOrder ?? 0));

export const fundraisingLaunch = launchItems.filter(
  ({ relatedGroupId }) => relatedGroupId === "launch-mem0-fundraising",
);

const unavailablePublishedUrls = new Set([
  "https://www.linkedin.com/posts/taranjeet7114_mem0-has-raised-24m-to-build-the-universal-ugcPost-7388959980764389377-8M_Z",
]);

export const availableFundraisingLaunch = fundraisingLaunch.filter(
  ({ url }) => !unavailablePublishedUrls.has(url),
);

export const unavailableFundraisingPlatforms = fundraisingLaunch
  .filter(({ url }) => unavailablePublishedUrls.has(url))
  .map(({ platform }) => (platform === "x" ? "X" : "LinkedIn"));
