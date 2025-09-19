import Fastify from "fastify";
import { highlightsRoutes } from "./highlights.routes";

describe("GET /highlights", () => {
  it("should return highlights with a 200 status code", async () => {
    const app = Fastify();

    const highlightsSchema = [
        { id: 1, cover_image_url: "http://example.com/image1.jpg", title: "First img" },
        { id: 2, cover_image_url: "http://example.com/image2.jpg", title: "Second img" },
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
        getAll: jest.fn(),
      },
      highlights:
      {
        getById: jest.fn(),
        getAll: jest.fn().mockReturnValue(highlightsSchema),
      },
  });

    app.register(highlightsRoutes);

    const response = await app.inject({
      method: "GET",
      url: "/highlights",
    });

    expect(response.statusCode).toBe(200);
    expect(JSON.parse(response.payload)).toEqual(highlightsSchema);
  });


  it(" should return a single higlight by id with a 200 status code", async () => {
    const app = Fastify();

    const highlightsSchema = [
        { id: 1, cover_image_url: "http://example.com/image1.jpg", title: "First img" },
        { id: 2, cover_image_url: "http://example.com/image2.jpg", title: "Second img" },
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
        getAll: jest.fn(),
      },
      highlights:
      {
        getById: jest.fn().mockReturnValue(highlightsSchema[0]),
        getAll: jest.fn(),
      }
  });

    app.register(highlightsRoutes);

    const response = await app.inject({
      method: "GET",
      url: "/highlights/1",
    });

    expect(response.statusCode).toBe(200);
    expect(JSON.parse(response.payload)).toEqual(highlightsSchema[0]);
  });

  it("should return 404 for a non-existent highlight ID", async () => {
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
        getAll: jest.fn(),
      },
      highlights: {
        getById: jest.fn().mockReturnValue(undefined),
        getAll: jest.fn(),
      },
    });

    app.register(highlightsRoutes);

    const response = await app.inject({
      method: "GET",
      url: "/highlights/999",
    });

    expect(response.statusCode).toBe(404);
  });
  
});