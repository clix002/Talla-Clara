import { useOnInView } from "react-intersection-observer";

const PREFETCH_DISTANCE_PX = 240;

interface LoadMoreProps {
	onLoad: () => void;
}

export function LoadMore({ onLoad }: LoadMoreProps) {
	const trigger = useOnInView(
		(inView) => {
			if (inView) onLoad();
		},
		{ rootMargin: `0px 0px ${PREFETCH_DISTANCE_PX}px` },
	);

	return <div ref={trigger} className="h-px" aria-hidden="true" />;
}
