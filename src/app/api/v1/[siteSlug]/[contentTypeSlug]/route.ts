import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSiteContext, checkPermission } from "@/lib/auth";

type RouteParams = {
  siteSlug: string;
  contentTypeSlug: string;
};

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<RouteParams> }
) {
  const { siteSlug, contentTypeSlug } = await params;
  const context = await getSiteContext(req, siteSlug);
  if (!context) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const contentType = await prisma.contentType.findFirst({
    where: {
      siteId: context.siteId,
      slug: contentTypeSlug,
      status: "active",
    },
  });

  if (!contentType) {
    return NextResponse.json(
      { error: "Content Type Not Found" },
      { status: 404 }
    );
  }

  const canViewDrafts = checkPermission(context.role, [
    "EDITOR",
    "ADMINISTRATOR",
    "OWNER",
  ]);
  const statusFilter = canViewDrafts ? undefined : "PUBLISHED";

  const items = await prisma.content.findMany({
    where: {
      siteId: context.siteId,
      contentTypeId: contentType.id,
      ...(statusFilter && { status: statusFilter }),
    },
    include: {
      fieldValues: {
        include: { field: true },
      },
    },
    orderBy: { orderNo: "asc" },
  });

  const formattedContents = items.map((item) => {
    const dynamicFields: Record<string, unknown> = {};
    item.fieldValues.forEach((fv) => {
      dynamicFields[fv.field.slug] = fv.value;
    });

    return {
      id: item.id,
      slug: item.slug,
      name: item.name,
      summary: item.summary,
      status: item.status,
      publishedAt: item.publishedAt,
      meta: {
        title: item.metaTitle,
        description: item.metaDescription,
      },
      ...dynamicFields,
    };
  });

  return NextResponse.json({ data: formattedContents });
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<RouteParams> }
) {
  const { siteSlug, contentTypeSlug } = await params;
  const context = await getSiteContext(req, siteSlug);
  if (!context) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (
    !checkPermission(context.role, [
      "AUTHOR",
      "EDITOR",
      "ADMINISTRATOR",
      "OWNER",
    ])
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const contentType = await prisma.contentType.findFirst({
    where: { siteId: context.siteId, slug: contentTypeSlug },
    include: { fields: true },
  });

  if (!contentType) {
    return NextResponse.json(
      { error: "Content Type Not Found" },
      { status: 404 }
    );
  }

  try {
    const body = await req.json();
    const { name, slug, summary, status, fields, metaTitle, metaDescription } =
      body;

    const systemStatus = context.role === "AUTHOR" ? "DRAFT" : status || "DRAFT";

    const contentItem = await prisma.$transaction(async (tx) => {
      const createdItem = await tx.content.create({
        data: {
          siteId: context.siteId,
          contentTypeId: contentType.id,
          name,
          slug,
          summary,
          status: systemStatus,
          metaTitle,
          metaDescription,
          createdBy: context.userId,
          publishedAt: systemStatus === "PUBLISHED" ? new Date() : null,
        },
      });

      if (fields && typeof fields === "object") {
        const fieldRecord = fields as Record<string, unknown>;
        const valuePayloads = contentType.fields
          .filter((f) => fieldRecord[f.slug] !== undefined)
          .map((f) => ({
            contentId: createdItem.id,
            contentFieldId: f.id,
            value:
              typeof fieldRecord[f.slug] === "object"
                ? JSON.stringify(fieldRecord[f.slug])
                : String(fieldRecord[f.slug]),
          }));

        if (valuePayloads.length > 0) {
          await tx.contentFieldValue.createMany({ data: valuePayloads });
        }
      }

      return createdItem;
    });

    return NextResponse.json(
      { success: true, id: contentItem.id },
      { status: 201 }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Bad Request";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
