interface Props {
  variant: "dating" | "business" | "social";
}

const DATA = {
  dating: {
    name: "Alex",
    avatar: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    avatarRadius: "50%",
    tags: ["Reisen", "Fitness", "Food"],
    detail: "<3 23",
    cardRadius: "16px",
  },
  business: {
    name: "Sophie",
    avatar: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    avatarRadius: "6px",
    tags: ["Product", "Strategy"],
    detail: null,
    cardRadius: "8px",
  },
  social: {
    name: "Luca",
    avatar: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
    avatarRadius: "50%",
    tags: [],
    detail: "Always exploring",
    cardRadius: "16px",
  },
} as const;

export default function ProfileCard({ variant }: Props) {
  const data = DATA[variant];

  return (
    <div
      style={{ borderRadius: data.cardRadius, width: 220 }}
      className="border border-night-graphite bg-night-charcoal p-4 shadow-lg"
    >
      <div className="flex items-center gap-3">
        <div
          style={{
            background: data.avatar,
            borderRadius: data.avatarRadius,
            width: 44,
            height: 44,
            flexShrink: 0,
          }}
        />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-lavender-white">{data.name}</p>
          {data.detail && <p className="mt-0.5 text-xs text-violet-muted">{data.detail}</p>}
        </div>
      </div>

      {data.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {data.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-night-graphite px-2 py-0.5 text-xs text-violet-lavender"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}