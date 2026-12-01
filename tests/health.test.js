const { describe, test } = require("node:test")
const request = require("supertest")
const app = require("../src/app")
const assert = require("node:assert")

describe("API Endpoints", () => {
    test("GET / returns json response with fields message and version", async () => {
        const res = await request(app).get("/");

        assert.strictEqual(res.status, 200);
        assert.deepStrictEqual(res.body, {
            "message": "Node.js CI/CD Lab",
            "version": "1.0.0"
        });
    })

    test("GET /health returns json response with fields status and uptime", async () => {
        const res = await request(app).get("/health");

        assert.strictEqual(res.status, 200);
        assert.deepStrictEqual(res.body.status, "ok");
        assert.strictEqual(typeof res.body.uptime, "number");
        assert.ok(res.body.uptime >= 0);
    })

    test("GET /api/version returns json response with field version", async () => {
        const res = await request(app).get("/api/version");

        assert.strictEqual(res.status, 200);
        assert.deepStrictEqual(res.body, {
            "version": "1.0.0"
        });
    })

    test("GET /api/system-info returns system information", async () => {
        const res = await request(app).get("/api/system-info");

        assert.strictEqual(res.status, 200);
        assert.strictEqual(res.body.status, "ok");
        assert.strictEqual(typeof res.body.data.platform, "string");
        assert.strictEqual(typeof res.body.data.hostname, "string");
        assert.strictEqual(typeof res.body.data.arch, "string");
        assert.strictEqual(typeof res.body.data.cores, "number");
        assert.match(res.body.data.freeMemory, /^\d+ MB$/);
    })
})
