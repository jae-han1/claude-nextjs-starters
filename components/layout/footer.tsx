import Link from "next/link";
import { Container } from "./container";
import { Separator } from "@/components/ui/separator";
import { Code, MessageCircle, Share2 } from "lucide-react";

const footerLinks = [
  {
    section: "제품",
    links: [
      { label: "기능", href: "#features" },
      { label: "문서", href: "#docs" },
      { label: "예제", href: "#examples" },
    ],
  },
  {
    section: "회사",
    links: [
      { label: "블로그", href: "#blog" },
      { label: "이력서", href: "#careers" },
      { label: "문의", href: "#contact" },
    ],
  },
  {
    section: "리소스",
    links: [
      { label: "Next.js", href: "https://nextjs.org" },
      { label: "shadcn/ui", href: "https://ui.shadcn.com" },
      { label: "Tailwind CSS", href: "https://tailwindcss.com" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/40">
      <Container className="py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <h3 className="mb-4 text-lg font-bold">모던 스타터킷</h3>
            <p className="text-sm text-muted-foreground">
              Next.js와 shadcn/ui로 만든 프로덕션 레디 스타터킷
            </p>
          </div>

          {footerLinks.map((column) => (
            <div key={column.section}>
              <h4 className="mb-3 text-sm font-semibold">{column.section}</h4>
              <ul className="space-y-2">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-center text-sm text-muted-foreground">
            © 2026 모던 스타터킷. MIT 라이선스.
          </p>
          <div className="flex gap-4">
            <Link
              href="https://github.com"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <Code className="h-5 w-5" />
            </Link>
            <Link
              href="https://twitter.com"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <MessageCircle className="h-5 w-5" />
            </Link>
            <Link
              href="https://linkedin.com"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <Share2 className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
