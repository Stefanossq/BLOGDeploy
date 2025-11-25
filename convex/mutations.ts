import { internalMutation } from "./_generated/server";
import { v } from "convex/values";

// --- Internal Mutations (Escrita no Banco) ---

export const savePost = internalMutation({
  args: {
    title: v.string(),
    content_markdown: v.string(),
    image_url: v.string(),
    jikan_id: v.number(),
    slug: v.string(),
    authorId: v.string(),
    published_date: v.string(),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("posts")
      .filter((q) => q.eq(q.field("jikan_id"), args.jikan_id))
      .first();

    if (existing) {
      await ctx.db.patch(existing._id, args);
    } else {
      await ctx.db.insert("posts", args);
    }
  },
});

export const saveTeam = internalMutation({
    args: {
        ownerId: v.string(),
        characters: v.array(
            v.object({
                jikanId: v.number(),
                name: v.string(),
                imageUrl: v.string(),
            })
        )
    },
    handler: async (ctx, args) => {
        await ctx.db.insert("teams", {
            ownerId: args.ownerId,
            characters: args.characters,
            createdAt: Date.now()
        });
    }
});

export const saveGame = internalMutation({
    args: {
        title: v.string(),
        thumbnail: v.string(),
        platform: v.string(),
        short_description: v.string(),
        gemini_recommendation: v.string(),
        game_url: v.string(),
    },
    handler: async (ctx, args) => {
        await ctx.db.insert("games", {
            ...args,
            generatedAt: Date.now()
        });
    }
});

export const logAudit = internalMutation({
  args: {
    action: v.string(),
    model: v.string(),
    input_prompt: v.string(),
    output_summary: v.string(),
    status: v.union(v.literal("SUCCESS"), v.literal("FAILURE")),
    executorId: v.optional(v.string()),
    error: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("audit_logs", {
      ...args,
      timestamp: Date.now(),
    });
  },
});
