import request from "supertest";
import {app} from "../src/server"; // your express app
import { prisma } from "../src/utils/prisma"; // make sure prisma is exported here

describe("Auth Routes", () => {
  const testEmail = "testuser@example.com";
  const testPassword = "123456";
  const orgName = "Test Org";

  // Cleanup after tests
  afterAll(async () => {
    await prisma.user.deleteMany({
      where: { email: testEmail },
    });
    await prisma.organization.deleteMany({
      where: { name: orgName },
    });
    await prisma.$disconnect();
  });

  it("should register a new user", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Test User",
        email: testEmail,
        password: testPassword,
        organizationName: orgName,
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.user.email).toBe(testEmail);
    expect(res.body.user.organization.name).toBe(orgName);
  });

  it("should not register the same user twice", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Test User",
        email: testEmail,
        password: testPassword,
        organizationName: orgName,
      });

    expect(res.statusCode).toBe(409);
    expect(res.body.message).toBe("User already exists");
  });

  it("should login successfully", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({
        email: testEmail,
        password: testPassword,
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.user.email).toBe(testEmail);
    expect(res.body.token).toBeDefined();
  });

  it("should not login with wrong password", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({
        email: testEmail,
        password: "wrongpassword",
      });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("Invalid credentials");
  });
});
