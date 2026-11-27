// Bargain Beacon finder logic: renders the deal cards, the compare strip and
// the search / filter / sort controls, all from deals.js. No network calls:
// every deal is already in the page's own files. Filter state also reads
// from the URL (?q=, ?category=, ?store=, ?min=, ?sort=) so a view can be
// shared or screenshotted with its filters visibly applied.

import { deals, comparePairs, VERDICTS, CATEGORIES, STORES, discountOf, savedOf, CHECKED_AT } from "./deals.js";

const money = (n) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const grid = document.getElementById("deal-grid");
const countLine = document.getElementById("result-count");
const searchBox = document.getElementById("search");
const categoryBox = document.getElementById("category");
const storeBox = document.getElementById("store");
const minBox = document.getElementById("min-discount");
const sortBox = document.getElementById("sort");
const noResults = document.getElementById("no-results");
const checkedLine = document.getElementById("checked-line");

const params = new URLSearchParams(location.search);

function fillSelect(box, values, current) {
  for (const value of values) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    if (value === current) option.selected = true;
    box.appendChild(option);
  }
}

function readState() {
  return {
    q: (params.get("q") || searchBox.value || "").trim().toLowerCase(),
    category: params.get("category") || categoryBox.value || "All",
    store: params.get("store") || storeBox.value || "All",
    min: Number(params.get("min") || minBox.value || 0),
    sort: params.get("sort") || sortBox.value || "discount"
  };
}

function applyFilters(state) {
  let list = deals.filter((deal) => {
    if (state.category !== "All" && deal.category !== state.category) return false;
    if (state.store !== "All" && deal.store !== state.store) return false;
    if (discountOf(deal) < state.min) return false;
    if (state.q) {
      const hay = (deal.title + " " + deal.store + " " + deal.category).toLowerCase();
      if (!hay.includes(state.q)) return false;
    }
    return true;
  });
  const byDiscount = (a, b) => discountOf(b) - discountOf(a) || a.price - b.price;
  const byPrice = (a, b) => a.price - b.price;
  const bySavings = (a, b) => savedOf(b) - savedOf(a);
  if (state.sort === "price") list = list.sort(byPrice);
  else if (state.sort === "savings") list = list.sort(bySavings);
  else list = list.sort(byDiscount);
  return list;
}

function verdictBadge(deal) {
  const info = VERDICTS[deal.verdict];
  const badge = document.createElement("span");
  badge.className = "verdict verdict-" + deal.verdict;
  badge.textContent = info.label;
  badge.title = info.hint;
  return badge;
}

// "27 Nov 2026, 09:45 UTC" from an ISO timestamp like 2026-11-27T09:45:00Z.
function formatChecked(iso) {
  const d = new Date(iso);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const pad = (n) => String(n).padStart(2, "0");
  return d.getUTCDate() + " " + months[d.getUTCMonth()] + " " + d.getUTCFullYear() +
    ", " + pad(d.getUTCHours()) + ":" + pad(d.getUTCMinutes()) + " UTC";
}

// The evidence behind the verdict, in plain words: what the price actually
// does compared with the usual price, and why that earns this verdict.
function verdictEvidence(deal) {
  const cut = money(savedOf(deal)) + " off (" + discountOf(deal) + "%) from the usual " + money(deal.was);
  if (deal.verdict === "new-low") {
    return "New low: " + money(deal.price) + " is the lowest price ever tracked for this product — " + cut + ". " + deal.note;
  }
  if (deal.verdict === "strong") {
    return "Strong price: a deep cut worth acting on — " + cut + ". " + deal.note;
  }
  return "Routine sale: a real cut, but modest or seen before — " + cut + ". " + deal.note;
}

function dealCard(deal) {
  const card = document.createElement("article");
  card.className = "card";

  const head = document.createElement("div");
  head.className = "card-head";
  const cat = document.createElement("span");
  cat.className = "tag";
  cat.textContent = deal.category;
  const store = document.createElement("span");
  store.className = "tag tag-store";
  store.textContent = deal.store;
  head.append(cat, verdictBadge(deal), store);

  const title = document.createElement("h3");
  title.textContent = deal.title;

  const prices = document.createElement("div");
  prices.className = "prices";
  const now = document.createElement("span");
  now.className = "now";
  now.textContent = money(deal.price);
  const was = document.createElement("span");
  was.className = "was";
  was.textContent = money(deal.was);
  const save = document.createElement("span");
  save.className = "save";
  save.textContent = "Save " + money(savedOf(deal)) + " (" + discountOf(deal) + "% off)";
  prices.append(now, was, save);

  const note = document.createElement("p");
  note.className = "note";
  note.textContent = deal.note;

  const meta = document.createElement("p");
  meta.className = "meta";
  meta.textContent = "Checked 27 Nov 2026, 09:45 UTC · " + deal.source;

  const why = document.createElement("details");
  why.className = "verdict-why";
  const whySummary = document.createElement("summary");
  whySummary.textContent = "Why this verdict";
  const whyEvidence = document.createElement("p");
  whyEvidence.textContent = verdictEvidence(deal);
  const whyMeta = document.createElement("p");
  whyMeta.className = "why-meta";
  whyMeta.textContent = "Checked " + formatChecked(deal.checked) + " · Source: " + deal.source;
  why.append(whySummary, whyEvidence, whyMeta);

  const link = document.createElement("a");
  link.className = "buy";
  link.href = deal.url;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = "View at " + deal.store + " ↗";

  card.append(head, title, prices, note, meta, why, link);
  return card;
}

function renderCompare() {
  const strip = document.getElementById("compare-strip");
  for (const pair of comparePairs) {
    const row = document.createElement("div");
    row.className = "compare-row";
    const name = document.createElement("strong");
    name.textContent = pair.title;
    const a = document.createElement("span");
    a.textContent = pair.a.store + " " + money(pair.a.price);
    const b = document.createElement("span");
    b.textContent = pair.b.store + " " + money(pair.b.price);
    const cheaper = document.createElement("span");
    cheaper.className = "compare-note";
    cheaper.textContent = pair.note;
    if (pair.a.price < pair.b.price) a.classList.add("cheaper");
    if (pair.b.price < pair.a.price) b.classList.add("cheaper");
    row.append(name, a, b, cheaper);
    strip.appendChild(row);
  }
}

function render() {
  const state = readState();
  const list = applyFilters(state);
  grid.replaceChildren(...list.map(dealCard));
  countLine.textContent =
    "Showing " + list.length + " of " + deals.length + " deals" +
    (state.sort === "discount" ? " · biggest discount first" :
     state.sort === "price" ? " · lowest price first" : " · biggest saving first");
  noResults.hidden = list.length > 0;
  const next = new URLSearchParams();
  if (state.q) next.set("q", state.q);
  if (state.category !== "All") next.set("category", state.category);
  if (state.store !== "All") next.set("store", state.store);
  if (state.min) next.set("min", String(state.min));
  if (state.sort !== "discount") next.set("sort", state.sort);
  history.replaceState(null, "", next.toString() ? "?" + next.toString() : location.pathname);
}

function init() {
  fillSelect(categoryBox, CATEGORIES, params.get("category") || "All");
  fillSelect(storeBox, STORES, params.get("store") || "All");
  searchBox.value = params.get("q") || "";
  minBox.value = params.get("min") || "0";
  sortBox.value = params.get("sort") || "discount";
  const totalSaved = deals.reduce((sum, deal) => sum + savedOf(deal), 0);
  const best = Math.max(...deals.map(discountOf));
  document.getElementById("stat-deals").textContent = String(deals.length);
  document.getElementById("stat-stores").textContent = String(new Set(deals.map((d) => d.store)).size);
  document.getElementById("stat-best").textContent = best + "%";
  document.getElementById("stat-saved").textContent = "$" + Math.round(totalSaved).toLocaleString("en-US");
  checkedLine.textContent =
    "All prices checked on Friday 27 November 2026 at 09:45 UTC (" + CHECKED_AT + ") at the named store or in the named deals source. Prices can change or sell out — re-check at the store before you buy.";
  renderCompare();
  for (const box of [searchBox, categoryBox, storeBox, minBox, sortBox]) {
    box.addEventListener("input", () => { params.delete("q"); params.delete("category"); params.delete("store"); params.delete("min"); params.delete("sort"); render(); });
  }
  render();
}

init();
