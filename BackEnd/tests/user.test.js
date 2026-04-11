require("dotenv").config();
const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../server");

// Test user data
const user = {
  name: "testuser",
  password: "12345"
};

describe("MERN ToDo API Tests", () => {

  // ---------------- REGISTER ---------------- //

  test("Register - success case", async () => {
    const res = await request(app)
      .post("/register")
      .send({
        name: user.name,
        password: user.password,
        repassword: user.password
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe(true);
  });

  test("Register - password mismatch", async () => {
    const res = await request(app)
      .post("/register")
      .send({
        name: "user2",
        password: "12345",
        repassword: "54321"
      });

    expect(res.body.status).toBe(false);
    expect(res.body.content).toMatch(/mismatch/i);
  });

  test("Register - already exists", async () => {
    const res = await request(app)
      .post("/register")
      .send({
        name: user.name,
        password: user.password,
        repassword: user.password
      });

    expect(res.body.status).toBe(true); // your API returns true for already exists
  });

  // ---------------- LOGIN ---------------- //

  test("Login - valid user", async () => {
    const res = await request(app)
      .get("/login")
      .query({
        name: user.name,
        password: user.password
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe(true);
  });

  test("Login - invalid user", async () => {
    const res = await request(app)
      .get("/login")
      .query({
        name: "wrong",
        password: "wrong"
      });

    expect(res.body.status).toBe(false);
  });

  // ---------------- TASK OPERATIONS ---------------- //

  test("Add Task", async () => {
    const res = await request(app)
      .patch("/addTask")
      .send({
        data: {
          currentTask: "Learn Testing",
          user: user
        }
      });

    expect(res.statusCode).toBe(200);
    expect(res.body).toContain("Learn Testing");
  });

  test("Update Task", async () => {
    const res = await request(app)
      .patch("/updateTask")
      .send({
        data: {
          user: user,
          list: ["Updated Task"]
        }
      });

    expect(res.statusCode).toBe(200);
    expect(res.body).toContain("Updated Task");
  });

  test("Delete Task", async () => {
    const res = await request(app)
      .delete("/deleteTask")
      .send({
        user: user,
        task: "Updated Task"
      });

    expect(res.statusCode).toBe(200);
  });

});


// ---------------- CLEANUP ---------------- //

afterAll(async () => {
  await mongoose.connection.close();
});