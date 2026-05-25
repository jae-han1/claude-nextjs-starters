"use client";

import { useState } from "react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export function CtaSection() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) {
      toast.error("이메일을 입력해주세요.");
      return;
    }

    setIsLoading(true);
    try {
      // 시뮬레이션 (실제로는 API 호출)
      await new Promise(resolve => setTimeout(resolve, 500));

      toast.success("구독해주셔서 감사합니다!");
      setEmail("");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="border-y border-border bg-muted/40 py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
            지금 시작하세요
          </h2>
          <p className="mb-8 text-lg text-muted-foreground">
            이메일을 등록하면 최신 업데이트 소식을 가장 먼저 받아볼 수 있습니다.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
            <Input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1"
              disabled={isLoading}
            />
            <Button
              type="submit"
              disabled={isLoading}
              className="sm:w-auto"
            >
              {isLoading ? "구독 중..." : "구독하기"}
            </Button>
          </form>

          <p className="mt-4 text-xs text-muted-foreground">
            개인정보 보호정책에 동의합니다
          </p>
        </div>
      </Container>
    </section>
  );
}
