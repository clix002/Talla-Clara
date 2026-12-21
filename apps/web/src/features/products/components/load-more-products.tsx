import { useEffect, useRef } from "react";

interface LoadMoreProps {
	onLoad: () => void;
}

export function LoadMoreProducts({ onLoad }: LoadMoreProps) {
	const trigger = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const target = trigger.current;
		if (!target || !("IntersectionObserver" in window)) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) onLoad();
			},
			{ rootMargin: "0px 0px 240px" },
		);
		observer.observe(target);
		return () => observer.disconnect();
	}, [onLoad]);

	return <div ref={trigger} className="h-px" aria-hidden="true" />;
}
