/**
 * GET /api/content/[slug] — Single content object by slug
 * PATCH /api/content/[slug] — Update a content object (auth required)
 * DELETE /api/content/[slug] — Archive a content object (auth required)
 */

import { NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";
import { authenticateRequest, unauthorizedResponse } from "@/lib/api/auth";
import { jsonResponse, errorResponse, notFoundResponse } from "@/lib/api/response";
import { heroImageUrl, isPublishWithoutHeroImage, MISSING_HERO_IMAGE_MESSAGE } from "@/lib/hero-image";
import { toPublicContent } from "@/lib/public-content";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const auth = await authenticateRequest(request);
  const { slug } = await params;
  const supabase = createAdminClient();

  let query = supabase
    .from("content_objects")
    .select("*, seo_meta(*)")
    .eq("slug", slug);

  if (!auth.authenticated) {
    query = query.eq("status", "published");
  }

  const { data, error } = await query.single();

  if (error || !data) return notFoundResponse("Content");

  return jsonResponse(auth.authenticated ? data : toPublicContent(data as Record<string, unknown>));
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const auth = await authenticateRequest(request);
  if (!auth.authenticated) return unauthorizedResponse(auth.error);

  const { slug } = await params;
  const body = await request.json();

  const supabase = createAdminClient();

  // Publishing requires a hero image already on the row, or one in this request.
  // Image generation lives on the backend.
  if (body.status === "published") {
    const imageProvided = Object.prototype.hasOwnProperty.call(body, "featured_image_url");
    let featuredImageUrl: unknown = imageProvided ? body.featured_image_url : undefined;

    if (!heroImageUrl(featuredImageUrl)) {
      const { data: existing, error: lookupError } = await supabase
        .from("content_objects")
        .select("featured_image_url")
        .eq("slug", slug)
        .maybeSingle();

      if (lookupError) return errorResponse(lookupError.message, 500);
      if (!existing) return notFoundResponse("Content");
      if (!imageProvided) featuredImageUrl = existing.featured_image_url;
    }

    if (isPublishWithoutHeroImage(body.status, featuredImageUrl)) {
      return errorResponse(MISSING_HERO_IMAGE_MESSAGE, 409);
    }
  }

  // If publishing for the first time, set published_at
  if (body.status === "published" && !body.published_at) {
    body.published_at = new Date().toISOString();
  }

  const { data, error } = await supabase
    .from("content_objects")
    .update(body)
    .eq("slug", slug)
    .select()
    .single();

  if (error) return errorResponse(error.message, 500);
  if (!data) return notFoundResponse("Content");

  return jsonResponse(data);
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const auth = await authenticateRequest(request);
  if (!auth.authenticated) return unauthorizedResponse(auth.error);

  const { slug } = await params;
  const supabase = createAdminClient();

  // Soft delete — archive, don't destroy
  const { data, error } = await supabase
    .from("content_objects")
    .update({ status: "archived" })
    .eq("slug", slug)
    .select()
    .single();

  if (error) return errorResponse(error.message, 500);
  if (!data) return notFoundResponse("Content");

  return jsonResponse({ message: "Archived", slug });
}
