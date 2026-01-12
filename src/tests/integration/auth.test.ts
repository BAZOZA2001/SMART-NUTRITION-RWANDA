import request from "supertest";
import app from "../../app";

describe("Auth Integration Test", () => {

  it("should register a user", async () => {
    const response = await request(app)
      .post("/api/v1/auth/register")
      .send({
        names: "John Doe",
        email: "john@example.com",
        password: "123456",
        roleId: 1
      });

    expect(response.status).toBe(201);
  });

  it("should login a user", async () => {
    const response = await request(app)
      .post("/api/v1/auth/login")
      .send({
        email: "john@example.com",
        password: "123456"
      });

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("token");
  });

});
