import { expect } from "chai";
import { classifyWidgetCount, sortWidgetsByLabel, findWidgetById } from "../src/lib/widgets.js";

describe("classifyWidgetCount", () => {
  it("classifies counts into buckets", () => {
    expect(classifyWidgetCount(0)).to.equal("empty");
    expect(classifyWidgetCount(3)).to.equal("small");
    expect(classifyWidgetCount(10)).to.equal("medium");
    expect(classifyWidgetCount(25)).to.equal("large");
  });
});

describe("sortWidgetsByLabel", () => {
  it("sorts widgets alphabetically without mutating the input", () => {
    const input = [{ label: "Gamma" }, { label: "Alpha" }, { label: "Beta" }];
    const sorted = sortWidgetsByLabel(input);
    expect(sorted.map((w) => w.label)).to.deep.equal(["Alpha", "Beta", "Gamma"]);
    expect(input[0].label).to.equal("Gamma");
  });
});

describe("findWidgetById", () => {
  it("finds a widget by id", () => {
    const widgets = [{ id: 1, label: "A" }, { id: 2, label: "B" }];
    expect(findWidgetById(widgets, 2).label).to.equal("B");
  });
  it("returns undefined for a missing id", () => {
    expect(findWidgetById([], 99)).to.be.undefined;
  });
});
