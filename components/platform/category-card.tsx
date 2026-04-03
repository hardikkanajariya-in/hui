import Link from "next/link";

interface CategoryCardProps {
  title: string;
  description: string;
  count: number;
  href: string;
  icon: React.ReactNode;
  gradient: string;
}

export function CategoryCard({
  title,
  description,
  count,
  href,
  icon,
  gradient,
}: CategoryCardProps) {
  return (
    <Link
      href={href}
      className="group block rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:scale-[1.02]"
    >
      {/* Gradient strip */}
      <div className={`h-2 bg-gradient-to-r ${gradient}`} />

      {/* Card body */}
      <div className="bg-[var(--hui-card)] border border-[var(--hui-border)] border-t-0 p-6 sm:p-8">
        {/* Icon */}
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${gradient} text-white mb-4`}
        >
          {icon}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-[var(--hui-card-fg)]">
          {title}
        </h3>

        {/* Description */}
        <p className="text-[var(--hui-muted-fg)] mt-2 text-sm leading-relaxed">
          {description}
        </p>

        {/* Count badge */}
        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm font-medium text-[var(--hui-primary)] opacity-0 group-hover:opacity-100 transition-opacity">
            Explore →
          </span>
          <span className="text-sm font-mono text-[var(--hui-muted-fg)]">
            {count} items
          </span>
        </div>
      </div>
    </Link>
  );
}
