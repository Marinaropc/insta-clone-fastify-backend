import Fastify from "fastify";
import { databasePlugin } from "./core/database/database.plugin";
import { postsRoutes } from "./modules/posts/posts.routes";
import { reelsRoutes } from "./modules/reels/reels.routes";
import { taggedRoutes } from "./modules/tagged/tagged.routes";
import { highlightsRoutes } from "./modules/highlights/highlights.routes";
import multipart from "@fastify/multipart";
import 'dotenv/config'; 

const PORT = Number(process.env.PORT ?? 3001);
const HOST = process.env.HOST ?? '0.0.0.0';

// Register multipart plugin

const fastify = Fastify({
  logger: true,
  bodyLimit: 25 * 1024 * 1024,
});
fastify.register(multipart, {
  limits: {
    fileSize: 10 * 1024 * 1024, 
    files: 1,
    fields: 10,
  },
});

// Register our database plugin
fastify.register(databasePlugin);
// Register our new posts routes
fastify.register(postsRoutes);

fastify.register(reelsRoutes);

fastify.register(taggedRoutes);

fastify.register(highlightsRoutes);

// Declare a default route
fastify.get("/", function (request, reply) {
  reply.send({ hello: "world" });
});

fastify.listen({ port: PORT, host: HOST }, function (err, address) {
  if (err) {
    fastify.log.error(err);
    process.exit(1);
  }
});