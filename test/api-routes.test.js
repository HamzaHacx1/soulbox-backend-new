// The old quiz routes still used by live Webflow pages: the Soul Report checkout and the Mailchimp waitlist.
// Stripe and Mailchimp are replaced with fakes, so nothing leaves this machine.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const path = require("path");

const created = [];
const added = [];
function fake(modulePath, exports) {
  const file = require.resolve(modulePath, { paths: [path.join(__dirname, "..")] });
  require.cache[file] = { id: file, filename: file, loaded: true, exports };
}
fake("stripe", () => ({ checkout: { sessions: { create: async (params) => { created.push(params); return { id: "cs_test_1", url: "https://checkout.stripe.com/x" }; } } } }));
let mailchimpError = null;
fake("@mailchimp/mailchimp_marketing", { setConfig() {}, lists: { addListMember: async (list, body) => { if (mailchimpError) throw mailchimpError; added.push(body); return { id: "m1" }; } } });
process.env.STRIPE_SECRET_KEY = "sk_test_fake";
process.env.MAILCHIMP_API_KEY = "key-us1";
process.env.MAILCHIMP_AUDIENCE_ID = "aud123";
const router = require("../src/routes/api");

async function call(route, { body = {}, headers = {} } = {}) {
  const layer = router.stack.find((l) => l.route && l.route.path === route);
  let status = 200, json;
  const res = { status(s) { status = s; return this; }, json(j) { json = j; return this; } };
  await layer.route.stack[0].handle({ body, headers }, res, () => {});
  return { status, json };
}

test("Soul Report buyers come back to /success on our own site, whatever site the request claims", async () => {
  created.length = 0;
  const ok = await call("/create-checkout-session", { body: { plan: "report", email: "r@example.com" }, headers: { origin: "https://www.soulboxed.com" } });
  assert.deepEqual(ok, { status: 200, json: { id: "cs_test_1" } });
  assert.equal(created[0].success_url, "https://www.soulboxed.com/success?session_id={CHECKOUT_SESSION_ID}");
  assert.equal(created[0].line_items[0].price_data.unit_amount, 2900);
  await call("/create-checkout-session", { body: { plan: "report" }, headers: { origin: "https://evil.example" } });
  assert.match(created[1].success_url, /^https:\/\/www\.soulboxed\.com\/success\?/);
});

test("old plans with no live page are refused", async () => {
  for (const plan of ["monthly", "bimonthly", "onetime", "nope"]) {
    assert.equal((await call("/create-checkout-session", { body: { plan } })).status, 400, plan);
  }
});

test("the September offers still work", async () => {
  const r = await call("/create-checkout-session", { body: { plan: "soul_report_september" }, headers: { origin: "https://soulboxed.com" } });
  assert.equal(r.status, 200);
});

test("the Mailchimp waitlist asks the person to confirm, with our tag only", async () => {
  added.length = 0;
  assert.deepEqual((await call("/mailchimp-subscribe", { body: { email: "w@example.com", tags: ["VIP", "Free stuff"] } })).json, { ok: true, id: "m1" });
  assert.equal(added[0].status, "pending");
  assert.deepEqual(added[0].tags, ["Waitlist"]);
  mailchimpError = Object.assign(new Error("exists"), { response: { body: { title: "Member Exists" } } });
  assert.deepEqual((await call("/mailchimp-subscribe", { body: { email: "w@example.com" } })).json, { ok: true });
  mailchimpError = Object.assign(new Error("secret internal detail"), { response: { body: { title: "Forbidden" } } });
  const err = console.error; console.error = () => {};
  const r = await call("/mailchimp-subscribe", { body: { email: "w@example.com" } });
  console.error = err;
  assert.equal(r.status, 500);
  assert.equal(r.json.error, "Something went wrong. Please try again.");
  mailchimpError = null;
});
