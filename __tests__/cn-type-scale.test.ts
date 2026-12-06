import { cn } from "@/lib/utils";
import { expect, test } from "vitest";
test("type-scale sizes survive colour classes", () => {
  expect(cn("text-body", "text-foreground")).toBe("text-body text-foreground");
  expect(cn("text-small text-muted-foreground", "text-lead")).toBe("text-muted-foreground text-lead");
  expect(cn("text-sm", "text-body")).toBe("text-body");
});
