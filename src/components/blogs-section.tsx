import { cn } from "@/lib/utils";

// ponytail: registry component reshaped — its own page chrome (min-h-screen,
// max-w-3xl, border-x, heading) dropped so it nests inside the page's Section.
export function BlogsSection({
	items,
}: {
	items: {
		title: string;
		blurb: string;
		tag: string;
		href: string;
		external?: boolean;
	}[];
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
						rel={item.external ? "noopener noreferrer" : undefined}
						target={item.external ? "_blank" : undefined}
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
			<div className="relative flex flex-wrap items-end gap-x-2 gap-y-1">
				<h3 className="min-w-0 font-medium">{title}</h3>
				<span className="mb-[7px] hidden min-w-8 flex-1 border-b border-dashed border-border sm:block" />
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
