import { cn } from "@/lib/utils";

// ponytail: registry component reshaped — its own page chrome (min-h-screen,
// max-w-3xl, border-x, heading) dropped so it nests inside the page's Section.
export function BlogsSection({
	items,
}: {
	items: { title: string; blurb: string; tag: string; href: string }[];
}) {
	return (
		<div className="divide-y divide-border border-y border-border">
				{items.map((item) => (
					<BlogCard
						key={item.title}
						title={item.title}
						date={item.tag}
						description={item.blurb}
						href={item.href}
						rel="noopener noreferrer"
						target="_blank"
					/>
			))}
		</div>
	);
}

function BlogCard({
	title,
	date,
	description,
	className,
	...props
}: React.ComponentProps<"a"> & {
	title: string;
	date: string;
	description: string;
}) {
	return (
		<a
			className={cn(
				"group flex w-full flex-col gap-y-1 py-5 transition-colors hover:bg-muted/50",
				className
			)}
			{...props}
		>
			<div className="relative flex items-end justify-center gap-2">
				<h3 className="whitespace-nowrap font-medium">
					{title}
				</h3>
				<span className="mb-[7px] w-full border-b border-dashed border-border" />
				<span className="shrink-0 whitespace-nowrap font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
					{date}
				</span>
			</div>
			<div className="text-sm text-muted-foreground">
				{description}
			</div>
		</a>
	);
}
