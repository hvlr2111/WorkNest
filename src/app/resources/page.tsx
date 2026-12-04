import { Suspense } from "react";
import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ArrowUpRight, Layers3, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ResourceFilters } from "./resource-filters";
import { PageLoading } from "@/components/page-loading";

export default function ResourcesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<PageLoading />}>
      <ResourcesContent searchParams={searchParams} />
    </Suspense>
  );
}

async function ResourcesContent({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireUser();

  const [rawSearchParams, categories] = await Promise.all([
    searchParams,
    prisma.resourceCategory.findMany({
      select: { id: true, name: true },
      orderBy: { name: "asc" },
      take: 1000,
    }),
  ]);
  const search = typeof rawSearchParams.search === "string"
    ? rawSearchParams.search
    : "";
  const requestedCategory = typeof rawSearchParams.category === "string"
    ? rawSearchParams.category
    : "";
  const resolvedSearchParams = {
    search,
    category: categories.some((category) => category.id === requestedCategory)
      ? requestedCategory
      : "",
  };

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-6 lg:py-12">
      <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            Workspace directory
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Find your next space.
          </h1>
          <p className="mt-3 max-w-xl text-muted-foreground">
            Browse rooms, equipment, and more. Your next booking is just a few clicks away.
          </p>
        </div>
        <div className="flex items-center gap-3 self-start rounded-2xl border border-white/80 bg-white/70 px-4 py-3 shadow-sm sm:self-auto">
          <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Layers3 className="size-5" aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-semibold">On demand</span>
            <span className="block text-xs text-muted-foreground">Shared resources</span>
          </span>
        </div>
      </div>

      <Suspense fallback={<p className="py-8 text-center text-muted-foreground">Loading resources...</p>}>
        <ResourceList
          categories={categories}
          searchParams={resolvedSearchParams}
        />
      </Suspense>
    </main>
  );
}

async function ResourceList({
  categories,
  searchParams,
}: {
  categories: { id: string; name: string }[];
  searchParams: { search?: string; category?: string };
}) {
  // Build where clause based on filters
  const where: {
    isActive: boolean;
    name?: { contains: string; mode: "insensitive" };
    categoryId?: string;
  } = {
    isActive: true,
  };

  if (searchParams.search) {
    where.name = {
      contains: searchParams.search,
      mode: "insensitive",
    };
  }

  if (searchParams.category && searchParams.category !== "all") {
    where.categoryId = searchParams.category;
  }

  const resources = await prisma.resource.findMany({
    where,
    select: {
      id: true,
      name: true,
      location: true,
      capacity: true,
      category: { select: { name: true } },
    },
    orderBy: { name: "asc" },
    take: 1000,
  });

  if (resources.length === 0) {
    return (
      <div className="space-y-5">
        <ResourceFilters categories={categories} searchParams={searchParams} />
        <Card className="border-dashed bg-white/65 shadow-none">
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <span className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Layers3 className="size-6" aria-hidden="true" />
            </span>
            <p className="text-lg font-semibold">No resources found</p>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              Try a different search or category to find what you need.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <ResourceFilters categories={categories} searchParams={searchParams} />
      <div className="flex items-center justify-between border-b border-border/70 pb-3">
        <h2 className="text-sm font-semibold">Available resources</h2>
        <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
          {resources.length} {resources.length === 1 ? "resource" : "resources"}
        </span>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {resources.map((resource, index) => (
          <Card
            key={resource.id}
            className="resource-card group border border-border/80 bg-white/90"
          >
            <CardContent className="flex h-full flex-col p-5">
              <div className="mb-5 flex items-start justify-between gap-3">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/15 to-emerald-100 text-primary ring-1 ring-primary/10 transition group-hover:scale-105">
                  <Layers3 className="size-5" aria-hidden="true" />
                </span>
                <Badge variant="secondary">{resource.category.name}</Badge>
              </div>
              <h3 className="text-lg font-semibold tracking-tight">{resource.name}</h3>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-4 text-primary/75" aria-hidden="true" />
                  {resource.location || "Location not specified"}
                </span>
                {resource.capacity ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="size-4 text-primary/75" aria-hidden="true" />
                    Up to {resource.capacity}
                  </span>
                ) : null}
              </div>
              <div className="mt-auto flex items-center justify-between border-t border-border/70 pt-5">
                <span className="text-xs font-medium text-muted-foreground">
                  {String(index + 1).padStart(2, "0")} / {String(resources.length).padStart(2, "0")}
                </span>
                <Button
                  size="sm"
                  nativeButton={false}
                  render={<Link href={`/resources/${resource.id}`} />}
                  className="gap-1.5"
                >
                  View availability
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
