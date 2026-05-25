import { Container } from "@/components/layout/container";

const stats = [
  {
    value: "10+",
    label: "컴포넌트",
  },
  {
    value: "5+",
    label: "레이아웃",
  },
  {
    value: "100%",
    label: "TypeScript",
  },
  {
    value: "MIT",
    label: "라이선스",
  },
];

export function StatsSection() {
  return (
    <section className="border-y border-border bg-muted/40 py-12">
      <Container>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="mb-2 text-3xl font-bold text-primary sm:text-4xl">
                {stat.value}
              </div>
              <div className="text-center text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
