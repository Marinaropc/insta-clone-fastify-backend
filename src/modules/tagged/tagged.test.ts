import Fastify from "fastify";
import { taggedRoutes } from "./tagged.routes";

describe("GET /tagged/grid", () => {
  it("should return tagged posts with a 200 status code", async () => {
    const app = Fastify();

    const tagSchema = [
        { id: 1, img_url: "https://picsum.photos/seed/t1/600/600", caption: "Tagged 1", tagged_by: "Milk" },
        { id: 2, img_url: "https://picsum.photos/seed/t2/600/600", caption: "Tagged 2", tagged_by: "Cookies" },
      ];


    app.decorate("transactions", {
      posts: {
          create: jest.fn(),
          getById: jest.fn(),
          getAll: jest.fn(),
      },
      reels: {
          getAll: jest.fn(),
      },
      tagged
      : {
        getAll: jest.fn().mockReturnValue(tagSchema),
      },
      highlights:
      {
        getAll: jest.fn(),
        getById: jest.fn(),
      }
  });

    app.register(taggedRoutes);

    const response = await app.inject({
      method: "GET",
      url: "/tagged/grid",
    });

    expect(response.statusCode).toBe(200);
    expect(JSON.parse(response.payload)).toEqual(tagSchema);
  });

  it("should return 404 when no tagged posts exist", async () => {
    const app = Fastify();

    app.decorate("transactions", {
      posts: {
          create: jest.fn(),
          getById: jest.fn(),
          getAll: jest.fn(),
      },
      reels: {
          getAll: jest.fn(),
      },
      tagged: {
        getAll: jest.fn().mockReturnValue([]),
      },
      highlights: {
        getAll: jest.fn(),
        getById: jest.fn(),
      }
    });

    app.register(taggedRoutes);

    const response = await app.inject({
      method: "GET",
      url: "/tagged/grid",
    });

    expect(response.statusCode).toBe(404);
    expect(JSON.parse(response.payload)).toEqual({ message: "No tagged posts found" });
  });
});