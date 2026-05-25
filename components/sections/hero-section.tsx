import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/layout/container";
import { ArrowRight, Code } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pb-20 pt-32 sm:pt-40">
      {/* 배경 그라디언트 */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/4 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <Container>
        <div className="flex flex-col items-center text-center">
          {/* 뱃지 */}
          <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
            새로운 스타터킷 v1.0
          </Badge>

          {/* 제목 */}
          <h1 className="mb-6 max-w-2xl text-4xl font-bold leading-tight tracking-tighter sm:text-5xl md:text-6xl">
            현대적인 웹 개발을
            <br />
            <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
              더 빠르게 시작하세요
            </span>
          </h1>

          {/* 서브타이틀 */}
          <p className="mb-8 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            Next.js 16 · shadcn/ui · TailwindCSS v4
            <br />
            프로덕션 레디 스타터킷
          </p>

          {/* CTA 버튼 */}
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" className="gap-2">
              시작하기
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="gap-2"
            >
              <Link href="https://github.com">
                <Code className="h-4 w-4" />
                GitHub에서 보기
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
