interface Props {
  title: string;
}

export default function Placeholder({ title }: Props) {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <h1 className="text-2xl font-light text-lavender-white">{title}</h1>
    </main>
  );
}