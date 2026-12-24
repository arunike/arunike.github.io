import gsap from "gsap";

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
const FOLLOW_SECONDS = 0.9;

// Each layer drifts by its own `shift` in pixels, so the planes separate
// slightly as the viewer looks around. Returns a cleanup function.
export const attachPointerParallax = (area, layers) => {
    if (!window.matchMedia(FINE_POINTER_QUERY).matches) return () => {};

    const followers = layers.map(({ element, shift }) => {
        const options = { duration: FOLLOW_SECONDS, ease: "power3.out" };
        return {
            shift,
            moveX: gsap.quickTo(element, "x", options),
            moveY: gsap.quickTo(element, "y", options),
        };
    });

    const lookAt = (x, y) =>
        followers.forEach(({ shift, moveX, moveY }) => {
            moveX(-x * shift);
            moveY(-y * shift);
        });
    const handleMove = (event) =>
        lookAt(
            (event.clientX / window.innerWidth) * 2 - 1,
            (event.clientY / window.innerHeight) * 2 - 1
        );
    const handleLeave = () => lookAt(0, 0);

    area.addEventListener("pointermove", handleMove, { passive: true });
    area.addEventListener("pointerleave", handleLeave);

    return () => {
        area.removeEventListener("pointermove", handleMove);
        area.removeEventListener("pointerleave", handleLeave);
        const elements = layers.map(({ element }) => element);
        gsap.killTweensOf(elements);
        gsap.set(elements, { clearProps: "transform" });
    };
};
