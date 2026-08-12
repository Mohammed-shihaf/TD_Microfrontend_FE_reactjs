import { expect } from "chai";
import { formatRemoteLabel, isEmbeddable } from "../src/lib/remotes.js";

describe("formatRemoteLabel", () => {
  it("formats name and framework", () => {
    expect(formatRemoteLabel({ name: "angular-remote", framework: "angular" })).to.equal("angular-remote (angular)");
  });
});

describe("isEmbeddable", () => {
  it("accepts an absolute path", () => {
    expect(isEmbeddable({ path: "/angular-remote/" })).to.be.true;
  });
  it("rejects a missing path", () => {
    expect(isEmbeddable({})).to.be.false;
  });
});
