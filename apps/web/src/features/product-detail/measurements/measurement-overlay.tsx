import type { GarmentMeasurements } from "@talla-clara/shared/schemas/product-measurements.schema";
import type { Guide } from "@/features/product-detail/measurements/guides";

function GuideLine({ guide }: { guide: Guide }) {
	const {
		start: [x, y],
		end: [x2, y2],
		caption: [cx, cy],
		ellipse,
	} = guide;
	const center = (x + x2) / 2;
	return (
		<g strokeDasharray="2 2" strokeWidth="0.85" fill="none">
			<path
				d={`M${cx} ${cy} L${ellipse ? center : (x + x2) / 2} ${(y + y2) / 2}`}
				stroke="#292929"
			/>
			{ellipse ? (
				<ellipse
					cx={center}
					cy={y}
					rx={(x2 - x) / 2}
					ry={4}
					stroke="var(--color-brand)"
				/>
			) : (
				<line
					x1={x}
					y1={y}
					x2={x2}
					y2={y2}
					stroke={y === y2 ? "var(--color-brand)" : "#292929"}
				/>
			)}
			<g
				fill="var(--color-brand)"
				stroke="#333"
				strokeWidth=".4"
				strokeDasharray="none"
			>
				<circle cx={x} cy={y} r="1.8" />
				<circle cx={x2} cy={y2} r="1.8" />
			</g>
		</g>
	);
}

export function MeasurementOverlay({
	guides,
	centimeters,
}: {
	guides: Guide[];
	centimeters: GarmentMeasurements;
}) {
	const visible = guides.filter(
		({ metric }) => centimeters[metric] !== undefined,
	);
	return (
		<div className="pointer-events-none absolute inset-0">
			<svg aria-hidden="true" className="size-full" viewBox="0 0 240 240">
				{visible.map((guide) => (
					<GuideLine key={guide.metric} guide={guide} />
				))}
			</svg>
			<ul
				aria-label="Medidas de la prenda"
				className="absolute inset-0 text-[clamp(10px,2.55cqw,15px)] font-medium tabular-nums"
			>
				{visible.map(({ metric, label, caption: [x, y] }) => (
					<li
						key={metric}
						className="absolute -translate-x-1/2 -translate-y-1/2 rounded-md bg-neutral-950/95 px-[0.8em] py-[0.45em] whitespace-nowrap text-white shadow-sm"
						style={{ left: `${x / 2.4}%`, top: `${y / 2.4}%` }}
					>
						{label} <span className="ml-0.5">{centimeters[metric]} cm</span>
					</li>
				))}
			</ul>
		</div>
	);
}
