import { describe, expect, it } from "vitest";
import type { User } from "@supabase/supabase-js";
import { resolveOwnerUser } from "./owner-context";

const user = (email: string) => ({ email }) as User;

describe("resolveOwnerUser", () => {
  it("selects the configured owner when client accounts also exist", () => {
    const owner = user("owner@example.com");
    expect(resolveOwnerUser([user("client@example.com"), owner], "OWNER@example.com")).toBe(owner);
  });

  it("allows the sole-user fallback", () => {
    const owner = user("owner@example.com");
    expect(resolveOwnerUser([owner])).toBe(owner);
  });

  it("does not guess among multiple users without an owner email", () => {
    expect(resolveOwnerUser([user("one@example.com"), user("two@example.com")])).toBeUndefined();
  });
});
