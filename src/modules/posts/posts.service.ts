import type { FastifyInstance } from "fastify";
import { fileStorageService } from "../../common/file-storage.service";

type CreatePostServiceArgs = {
  caption: string;
  imageFile?: { buffer: Buffer; filename: string };
};

const postsService = (fastify: FastifyInstance) => {
  return {
    create: async (data: CreatePostServiceArgs) => {
      fastify.log.info(`Creating a new post`);
      // use placeholder default img when no file is uploaded 
      const PLACEHOLDER_URL =
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee";
      let img_url = PLACEHOLDER_URL;

      if (data.imageFile) {
        img_url = await fileStorageService.saveImage(
          data.imageFile.buffer,
          data.imageFile.filename,
        );
      }

      const post = fastify.transactions.posts.create({
        img_url,
        caption: data.caption,
      });
      return post;
    },
    getAll: async () => {
      fastify.log.info(`Fetching all posts`);
      const posts = fastify.transactions.posts.getAll();
      return posts;
    },
  };
};

export { postsService };