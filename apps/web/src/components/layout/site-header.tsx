import { Link } from "@tanstack/react-router";
import { AccountMenu } from "@/features/auth/account-menu";
import { useHideOnScroll } from "@/hooks/use-hide-on-scroll";

export function SiteHeader() {
	const { hidden, show } = useHideOnScroll();

	return (
		<header data-hidden={hidden} className="site-header">
			<div className="page-width flex items-center h-full">
				<Link
					onFocus={show}
					to="/"
					className="flex items-center gap-1.5 text-sm sm:text-xl font-bold tracking-[-0.045em] md:text-2xl"
				>
					<svg
						aria-hidden="true"
						viewBox="0 0 32 32"
						className="size-6 text-brand md:size-8"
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
				<nav
					aria-label="Principal"
					className="ml-auto flex h-full gap-2 text-xs sm:text-sm font-semibold sm:ml-14 sm:gap-9 sm:text-base"
				>
					{(["/", "/fitting-room"] as const).map((to) => (
						<Link
							onFocus={show}
							key={to}
							to={to}
							activeOptions={{ exact: true, includeSearch: false }}
							className="flex items-center border-b-[3px] border-transparent pt-[3px] text-muted-foreground hover:text-foreground aria-[current=page]:border-foreground aria-[current=page]:text-foreground"
						>
							{to === "/" ? "Productos" : "Probador"}
						</Link>
					))}
				</nav>
				<AccountMenu />
			</div>
		</header>
	);
}
