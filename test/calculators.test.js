"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const mc = require("../mortgage-calculators.js");

const close = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b}`);
const fieldsRead = (fn) => {
  const names = new Set();
  for (const m of fn.toString().matchAll(/(?:num|pick)\(f, "([a-z0-9]+)"\)/g)) names.add(m[1]);
  for (const m of fn.toString().matchAll(/\["[A-C]", "([a-z0-9]+)", "([a-z0-9]+)", "([a-z0-9]+)", "([a-z0-9]+)"\]/g)) m.slice(1).forEach((n) => names.add(n));
  return names;
};

test("every calculator has a spec and every spec has a calculator", () => {
  assert.equal(mc.tools.length, 16);
  assert.deepEqual(mc.tools.map((t) => t.slug).sort(), Object.keys(mc.calculators).sort());
});

test("every field a calculator reads is in its form, and every form field is read", () => {
  for (const t of mc.tools) {
    const inForm = new Set(t.fields.map((f) => f.name));
    const read = fieldsRead(mc.calculators[t.slug]);
    for (const n of read) assert.ok(inForm.has(n), `${t.slug} reads "${n}" but the form has no such field`);
    for (const n of inForm) assert.ok(read.has(n), `${t.slug} has a form field "${n}" that nothing reads`);
  }
});

test("every calculator runs on its defaults with clean output", () => {
  for (const t of mc.tools) {
    const r = mc.run(t.slug);
    assert.equal(typeof r.big, "string", t.slug);
    assert.ok(r.big.length > 0 && r.label.length > 0, t.slug);
    assert.ok(Array.isArray(r.rows) && r.rows.length > 0, t.slug);
    const text = JSON.stringify(r);
    assert.ok(!/NaN|Infinity|undefined/.test(text), `${t.slug} printed a bad number: ${text.slice(0, 200)}`);
  }
});

test("payment math matches the standard formula", () => {
  close(mc.helpers.pay(200000, 6.5, 30), 1264.136, 0.01, "200k at 6.5% for 30 years");
  close(mc.helpers.pay(100000, 0, 10), 833.333, 0.01, "zero rate");
  assert.equal(mc.helpers.pay(0, 6.5, 30), 0);
  const a = mc.helpers.amortAt(200000, 6.5, 30, 1200);
  assert.equal(a.months, 360);
  close(a.interest, 1264.136 * 360 - 200000, 2, "lifetime interest");
});

test("mortgage payment adds taxes, insurance and mortgage insurance", () => {
  const loan = 300000 * 0.95, pi = mc.helpers.pay(loan, 7, 30);
  const total = pi + 6000 / 12 + 1800 / 12 + loan * 0.5 / 100 / 12;
  const r = mc.run("mortgage-payment", { price: 300000, down: 5, rate: 7, term: 30, tax: 6000, ins: 1800, pmi: 0.5 });
  assert.equal(r.big, mc.helpers.money(total));
});

test("no mortgage insurance at 20% down", () => {
  const r = mc.run("mortgage-payment", { price: 300000, down: 20, pmi: 0.5 });
  assert.deepEqual(r.rows.find((x) => x[0] === "Mortgage insurance"), ["Mortgage insurance", "$0"]);
});

test("refinance break even is closing costs divided by the monthly savings", () => {
  const p0 = mc.helpers.pay(300000, 7.5, 28), p1 = mc.helpers.pay(300000, 6.5, 30);
  const r = mc.run("refinance-break-even-calculator", { bal: 300000, cur: 7.5, left: 28, nr: 6.5, nt: 30, cost: 6000, how: "cash", keep: 7 });
  assert.equal(r.big, Math.ceil(6000 / (p0 - p1)) + " months");
});

test("affordability stays inside the debt to income limit", () => {
  const r = mc.run("home-affordability-calculator", { inc: 8000, debt: 500, dti: 36 });
  const pay = Number(r.rows.find((x) => x[0] === "Total house payment")[1].replace(/[^0-9]/g, ""));
  assert.ok(pay + 500 <= 8000 * 0.36 + 1, `payment ${pay} breaks the 36% limit`);
});

test("veterans see the VA loan first, rural buyers see USDA", () => {
  assert.equal(mc.run("which-home-loan-fits-me", { mil: "yes" }).big, "VA loan");
  assert.equal(mc.run("which-home-loan-fits-me", { mil: "no", area: "rural" }).big, "USDA loan");
});

test("extra payments shorten the loan and save interest", () => {
  const r = mc.run("mortgage-payoff-calculator", { bal: 250000, rate: 6.5, left: 30, extra: 200, once: 0, bw: "0" });
  assert.notEqual(r.big, "0 months");
  const kept = Number(r.rows.find((x) => x[0] === "Interest you keep")[1].replace(/[^0-9]/g, ""));
  assert.ok(kept > 0);
});

test("seller net sheet subtracts payoff, commission, closing and repairs", () => {
  const r = mc.run("seller-net-sheet", { price: 400000, payoff: 200000, comm: 5, closing: 2, repairs: 5000 });
  assert.equal(r.big, mc.helpers.money(400000 - 200000 - 20000 - 8000 - 5000));
});

test("plain objects, Map, URLSearchParams and FormData-like inputs give the same answer", () => {
  const input = { price: "350,000", down: "10", rate: "6.75" };
  const a = mc.run("mortgage-payment", input).big;
  assert.equal(mc.run("mortgage-payment", new Map(Object.entries(input))).big, a);
  assert.equal(mc.run("mortgage-payment", new URLSearchParams(input)).big, a);
  const form = { elements: Object.fromEntries(Object.entries(input).map(([k, v]) => [k, { value: v }])) };
  assert.equal(mc.run("mortgage-payment", form).big, a);
});

test("unknown calculators throw", () => {
  assert.throws(() => mc.run("not-a-calculator"), /Unknown calculator/);
});
