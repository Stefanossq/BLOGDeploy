import { Type } from "@google/genai";

// Schema canônico para validação se necessário no front, 
// embora o backend use o schema inline na chamada do SDK.
export const BLOG_POST_SCHEMA = {
    type: Type.OBJECT,
    properties: {
        title: { type: Type.STRING },
        content_markdown: { type: Type.STRING },
        slug: { type: Type.STRING },
    },
    required: ["title", "content_markdown", "slug"],
};
