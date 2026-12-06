import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { smoothScrollTo } from "@/lib/smooth-scroll";

function mockReducedMotion(reduce: boolean) {
    window.matchMedia = vi.fn().mockReturnValue({ matches: reduce }) as unknown as typeof window.matchMedia;
}

describe("smoothScrollTo", () => {
    let scrollTo: ReturnType<typeof vi.fn>;

    beforeEach(() => {
        vi.useFakeTimers();
        scrollTo = vi.fn(); // a viewer that ignores the scroll: scrollY never moves
        window.scrollTo = scrollTo as unknown as typeof window.scrollTo;
        Object.defineProperty(window, "scrollY", { value: 0, configurable: true });
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it("jumps when the smooth scroll did not move the page", () => {
        mockReducedMotion(false);
        smoothScrollTo(400);
        expect(scrollTo).toHaveBeenNthCalledWith(1, { top: 400, behavior: "smooth" });
        vi.advanceTimersByTime(400);
        expect(scrollTo).toHaveBeenNthCalledWith(2, { top: 400, behavior: "instant" });
    });

    it("does not jump again once the page has moved", () => {
        mockReducedMotion(false);
        smoothScrollTo(400);
        Object.defineProperty(window, "scrollY", { value: 120, configurable: true });
        vi.advanceTimersByTime(400);
        expect(scrollTo).toHaveBeenCalledTimes(1);
    });

    it("jumps straight away with reduced motion", () => {
        mockReducedMotion(true);
        smoothScrollTo(400);
        vi.advanceTimersByTime(400);
        expect(scrollTo).toHaveBeenCalledTimes(1);
        expect(scrollTo).toHaveBeenCalledWith({ top: 400, behavior: "instant" });
    });

    it("does nothing when already at the target", () => {
        mockReducedMotion(false);
        smoothScrollTo(0);
        expect(scrollTo).not.toHaveBeenCalled();
    });
});
