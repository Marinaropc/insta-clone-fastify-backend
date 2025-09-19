import type { FastifyInstance } from "fastify";
import fp from "fastify-plugin";
import fastify from "fastify";
import Database from "better-sqlite3";
import {
  createTransactionHelpers,
  type TransactionHelpers,
} from "./database.transactions";

declare module "fastify" {
  interface FastifyInstance {
    db: Database.Database;
    transactions: TransactionHelpers;
  }
}

async function databasePluginHelper(fastify: FastifyInstance) {
  const db = new Database("./database.db");
  fastify.log.info("SQLite database connection established.");

  // Create a simple table for testing if it doesn't exist
  db.exec(`
  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    img_url TEXT NOT NULL,
    caption TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);
  
  db.exec(`
    CREATE TABLE IF NOT EXISTS reels(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    video_url TEXT NOT NULL,
    thumbnail_url TEXT NOT NULL,
    caption TEXT,
    views INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS tagged_posts(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  post_id INTEGER NOT NULL,
  name TEXT,
  FOREIGN KEY (post_id) REFERENCES posts(id)
  ON DELETE CASCADE
  ON UPDATE NO ACTION
);
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS highlights(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  img_url TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
`);

  const count = (table: string) =>
    db.prepare(`SELECT COUNT(*) AS c FROM ${table}`).get() as { c: number };

  const shouldSeed =
    count("posts").c === 0 &&
    count("reels").c === 0 &&
    count("highlights").c === 0 &&
    count("tagged_posts").c === 0;

  if (shouldSeed) {
    fastify.log.info("Seeding initial data…");

    const posts = [
      {
        img_url:
          "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?auto=format&fit=crop&w=1200&q=80",
        caption: "A brand new post from seed!",
      },
      {
        img_url:
          "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=1200&q=80",
        caption: "Second seeded post",
      },
      {
        img_url:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=80",
        caption: "Third seeded post",
      },
    ];

    const reels = [
      {
        video_url:
          "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4",
        thumbnail_url: "https://picsum.photos/id/1011/800/450",
        caption: "First reel",
        views: 100,
      },
      {
        video_url:
          "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_2mb.mp4",
        thumbnail_url: "https://picsum.photos/id/1015/800/450",
        caption: "Second reel",
        views: 42,
      },
    ];

    const highlights = [
      {
        img_url: "https://picsum.photos/id/1011/800/450",
        title: "I am the first Highlight!",
      },
      {
        img_url: "https://picsum.photos/id/1010/800/450",
        title: "I am the second Highlight!",
      },
    ];

    const insertPost = db.prepare(
      "INSERT INTO posts (img_url, caption) VALUES (?, ?)"
    );
    const insertReel = db.prepare(
      "INSERT INTO reels (video_url, thumbnail_url, caption, views) VALUES (?, ?, ?, ?)"
    );
    const insertHighlight = db.prepare(
      "INSERT INTO highlights (title, img_url) VALUES (?, ?)"
    );
    const insertTag = db.prepare(
      "INSERT INTO tagged_posts (post_id, name) VALUES (?, ?)"
    );

    const seed = db.transaction(() => {
      const postIds = posts.map((p) => {
        const r = insertPost.run(p.img_url, p.caption);
        return Number(r.lastInsertRowid);
      });

      // reels
      for (const r of reels) {
        insertReel.run(r.video_url, r.thumbnail_url, r.caption, r.views);
      }

      // highlights
      for (const h of highlights) {
        insertHighlight.run(h.title, h.img_url);
      }

      if (postIds.length >= 2) {
        insertTag.run(postIds[0], "alice");
        insertTag.run(postIds[1], "bob");
        insertTag.run(postIds[0], "charlie");
      }
    });

    seed();
    fastify.log.info(" Database seeding complete.");
  }

  const transactions = createTransactionHelpers(db);

  fastify.decorate("db", db);
  fastify.decorate("transactions", transactions);

  fastify.addHook("onClose", (instance, done) => {
    instance.db.close();
    instance.log.info("SQLite database connection closed.");
    done();
  });
}


const databasePlugin = fp(databasePluginHelper);

export { databasePlugin };