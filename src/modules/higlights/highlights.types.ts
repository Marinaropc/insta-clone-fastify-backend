import { z } from "zod";

const createHighlightedDtoSchema = z.object({
    img_url: z.string().url(),
    caption: z.string().nullable().optional(), 
});

const highlightSchema = z.object({
    id: z.number(),
    img_url: z.number(),
    caption: z.string().nullable(),
    created: z.string(),
    tagged_by: z.string().nonempty(),
})

const highlightsSchema = z.array(highlightSchema);
type CreateHighlightedDto = z.infer<typeof createHighlightedDtoSchema>;
type Highlighted = z.infer<typeof highlightSchema>;

export { createHighlightedDtoSchema,CreateHighlightedDto,highlightSchema, highlightsSchema, Tagged}
