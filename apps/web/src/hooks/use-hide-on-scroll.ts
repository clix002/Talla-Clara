import { useEffect, useState } from "react";

const SCROLL_THRESHOLD_PX = 8;

/** Hide on downward scroll and reveal on upward scroll, ignoring small movements. */
export function useHideOnScroll() {
	const [hidden, setHidden] = useState(false);

	useEffect(() => {
		let previous = window.scrollY;

		function handleScroll() {
			const current = Math.max(0, window.scrollY);
			if (current > 0 && Math.abs(current - previous) < SCROLL_THRESHOLD_PX)
				return;

			setHidden(current > previous && current > 0);
			previous = current;
		}

		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	return { hidden, show: () => setHidden(false) };
}
