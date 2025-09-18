import { z } from "zod";


const createTaggedDtoSchema = z.object({
    img_url: z.string().url(),
    caption: z.string().nullable().optional(), 
});

const tagSchema = z.object({
    id: z.number(),
    img_url: z.number(),
    caption: z.string().nullable(),
    created: z.string(),
    tagged_by: z.string().nonempty(),
})

const tagsSchema = z.array(tagSchema);
type CreateTaggedDto = z.infer<typeof createTaggedDtoSchema>;
type Tagged = z.infer<typeof tagSchema>;

export { createTaggedDtoSchema,CreateTaggedDto,tagSchema, tagsSchema, Tagged}
