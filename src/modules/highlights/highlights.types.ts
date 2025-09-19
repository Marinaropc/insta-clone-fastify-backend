import { z } from "zod";

const createHighlightedDtoSchema = z.object({
    img_url: z.string().url(),
    title: z.string().nullable().optional(), 
});

const highlightSchema = z.object({
    id: z.number(),
    img_url: z.string().url(),
    title: z.string().nullable().optional(),
    created_at: z.string().datetime(),
})

const highlightsSchema = z.array(highlightSchema);
type CreateHighlightedDto = z.infer<typeof createHighlightedDtoSchema>;
type Highlighted = z.infer<typeof highlightSchema>;

export { createHighlightedDtoSchema,CreateHighlightedDto,highlightSchema, highlightsSchema, Highlighted}
