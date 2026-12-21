import { Link } from "@tanstack/react-router";
export function SiteHeader() {
	return (
		<header className="border-b">
			<div className="page-width flex items-center h-16 md:h-20">
				<Link
					to="/"
					className="my-4 flex items-center gap-2 text-xl font-bold tracking-[-0.045em] md:my-0 md:text-2xl"
				>
					<svg
						aria-hidden="true"
						viewBox="0 0 32 32"
						className="size-7 text-brand md:size-8"
					>
						<rect width="32" height="32" rx="6" fill="currentColor" />
						<path
							d="M0 7h15M0 13h8M0 19h15M0 25h8"
							stroke="var(--foreground)"
							strokeWidth="2"
						/>
					</svg>
					TALLA CLARA
				</Link>
			</div>
		</header>
	);
}
