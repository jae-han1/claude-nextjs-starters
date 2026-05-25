import { Container } from "@/components/layout/container";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Zap,
  Palette,
  Smartphone,
  Shield,
  Package,
  Rocket,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "빠른 개발",
    description: "shadcn/ui 컴포넌트로 UI를 즉시 구축하세요.",
  },
  {
    icon: Palette,
    title: "테마 시스템",
    description: "next-themes로 다크/라이트 모드를 완벽하게 지원합니다.",
  },
  {
    icon: Smartphone,
    title: "반응형 디자인",
    description: "모든 화면 크기에 최적화된 모바일 퍼스트 설계입니다.",
  },
  {
    icon: Shield,
    title: "TypeScript",
    description: "완전한 타입 안전성으로 버그를 미리 방지합니다.",
  },
  {
    icon: Package,
    title: "최신 스택",
    description: "Next.js 16, React 19, TailwindCSS v4를 포함합니다.",
  },
  {
    icon: Rocket,
    title: "즉시 배포",
    description: "Vercel 배포에 최적화되어 있습니다.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-20">
      <Container>
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl">특징</h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            프로덕션 준비가 된 모던 웹 개발을 위한 모든 것이 포함되어 있습니다.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="flex flex-col">
                <CardHeader>
                  <Icon className="mb-2 h-8 w-8 text-primary" />
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
