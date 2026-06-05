import Image from "next/image";
import {
  ArrowRightIcon,
  CalendarClockIcon,
  ExternalLinkIcon,
  Gamepad2Icon,
  MenuIcon,
  NewspaperIcon,
  PlayIcon,
  SparklesIcon,
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TrailerVideo } from "@/components/trailer-video";
import { cn } from "@/lib/utils";

const heroImage = "/god-of-war-laufey-key-art.png";
const trailerImage = "/god-of-war-laufey-trailer.webp";
const officialTrailerUrl = "https://www.youtube.com/watch?v=HLMX2w3cwuE";

const navItems = [
  { label: "Release Date", href: "#release-date" },
  { label: "Trailer", href: "#trailer" },
  { label: "Gameplay", href: "#gameplay" },
  { label: "Story", href: "#story" },
  { label: "Characters", href: "#characters" },
  { label: "FAQ", href: "#faq" },
] as const;

const quickFacts = [
  ["Game Title", "God of War Laufey"],
  ["Main Character", "Laufey / Faye"],
  ["Franchise", "God of War"],
  ["Publisher", "Sony Interactive Entertainment"],
  ["Confirmed Platform", "PlayStation 5"],
  ["Release Date", "To be determined"],
  ["Genre", "Action"],
  ["Main Setting", "The Everywhen"],
  ["Story Focus", "Faye's journey after death"],
  ["Status", "Announced / Wishlist available"],
] as const;

const latestUpdates = [
  {
    type: "Official",
    title: "God of War Laufey has been revealed",
    body: "Sony and Santa Monica Studio revealed God of War Laufey as the next chapter in the God of War series, centered on Laufey, also known as Faye.",
  },
  {
    type: "Platform",
    title: "PlayStation 5 is confirmed",
    body: "The official PlayStation game page and PlayStation Store list God of War Laufey for PS5, with wishlist availability active.",
  },
  {
    type: "Story",
    title: "Faye enters the Everywhen",
    body: "The official story setup follows Faye after death as she tries to protect Kratos and Atreus from plans now at risk.",
  },
] as const;

const characters = [
  ["Laufey / Faye", "Main playable character"],
  ["Kratos", "Faye's husband"],
  ["Atreus", "Faye's son"],
  ["Phranque", "New companion character"],
  ["Rue", "New character connected to Faye's journey"],
] as const;

const faqs = [
  {
    question: "Is God of War Laufey real?",
    answer: "Yes. God of War Laufey has been officially revealed.",
  },
  {
    question: "Is Faye the main character in God of War Laufey?",
    answer: "Yes. Laufey, also known as Faye, is the main character.",
  },
  {
    question: "Is Kratos the main character?",
    answer:
      "No. The game focuses on Faye, although Kratos remains important to the story.",
  },
  {
    question: "When does God of War Laufey come out?",
    answer: "The release date has not been officially confirmed yet.",
  },
  {
    question: "What platform is God of War Laufey on?",
    answer: "God of War Laufey is confirmed for PlayStation 5.",
  },
  {
    question: "Is God of War Laufey coming to PC?",
    answer: "A PC version has not been officially announced.",
  },
  {
    question: "What is the Everywhen?",
    answer:
      "The Everywhen is the afterlife of the gods and the main setting of Faye's new journey.",
  },
  {
    question: "Is God of War Laufey a prequel?",
    answer:
      "The story follows Faye after her funeral and focuses on her journey after death.",
  },
] as const;

const sources = [
  {
    name: "PlayStation Blog",
    href: "https://blog.playstation.com/2026/06/02/first-look-at-god-of-war-laufey/",
  },
  {
    name: "PlayStation Store",
    href: "https://store.playstation.com/en-us/concept/10009461",
  },
  {
    name: "Official PlayStation game page",
    href: "https://www.playstation.com/en-us/games/god-of-war-laufey/",
  },
  {
    name: "State of Play announcement",
    href: "https://blog.playstation.com/2026/06/02/first-look-at-god-of-war-laufey/",
  },
] as const;

const faqJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
    {
      "@type": "VideoObject",
      name: "God of War Laufey — Official Gameplay Reveal Trailer",
      description:
        "Full gameplay reveal trailer for God of War Laufey. Watch Faye's journey through the Everywhen on PS5.",
      thumbnailUrl: [
        "https://godofwarlaufey.help/god-of-war-laufey-trailer.webp",
      ],
      embedUrl: "https://www.youtube.com/embed/HLMX2w3cwuE",
      contentUrl: "https://www.youtube.com/watch?v=HLMX2w3cwuE",
      uploadDate: "2025-12-13",
      duration: "PT20M30S",
    },
  ],
};

function SectionHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mx-auto mb-6 max-w-3xl text-center md:mb-8">
      <Badge variant="outline" className="mb-3 border-gold/40 text-gold">
        {eyebrow}
      </Badge>
      <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
        {title}
      </h2>
      {children ? (
        <p className="mt-3 text-sm leading-6 text-muted-foreground md:text-base">
          {children}
        </p>
      ) : null}
    </div>
  );
}

function StatusRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-border/70 py-3 last:border-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="max-w-44 text-right text-sm font-medium text-foreground">
        {value}
      </span>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <main className="min-h-screen overflow-hidden text-foreground">
        <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <a href="#top" className="flex items-center gap-2">
              <Image
                src="/logo.png"
                alt="God of War Laufey logo"
                width={40}
                height={40}
                unoptimized
                className="size-9 rounded-md object-contain ring-1 ring-gold/35"
              />
              <span className="text-sm font-semibold uppercase text-foreground">
                God of War Laufey
              </span>
            </a>

            <nav className="hidden items-center gap-5 md:flex">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <Sheet>
              <SheetTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="md:hidden"
                    aria-label="Open navigation"
                  />
                }
              >
                <MenuIcon aria-hidden="true" />
              </SheetTrigger>
              <SheetContent className="border-border bg-popover/95 data-[side=right]:w-[calc(100vw-2rem)] data-[side=right]:max-w-sm">
                <SheetHeader>
                  <SheetTitle>God of War Laufey</SheetTitle>
                  <SheetDescription>
                    News, wiki notes, FAQ, and confirmed update hub.
                  </SheetDescription>
                </SheetHeader>
                <nav className="grid gap-1 px-4">
                  {navItems.map((item) => (
                    <SheetClose
                      key={item.href}
                      render={
                        <a
                          href={item.href}
                          className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                        />
                      }
                    >
                      {item.label}
                    </SheetClose>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </header>

        <section
          id="top"
          className="relative isolate border-b border-border/60"
        >
          <div className="absolute inset-0 -z-20">
            <Image
              src={heroImage}
              alt="Official God of War Laufey artwork"
              fill
              priority
              unoptimized
              sizes="100vw"
              className="object-cover opacity-35"
            />
          </div>
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,var(--background)_0%,oklch(0.145_0.018_252_/_0.82)_46%,oklch(0.145_0.018_252_/_0.38)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 -z-10 h-28 bg-[linear-gradient(0deg,var(--background),transparent)]" />

          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-20 lg:px-8">
            <div className="max-w-3xl">
              <div className="mb-5 flex flex-wrap gap-2">
                <Badge className="bg-gold text-gold-foreground">
                  Announced
                </Badge>
                <Badge variant="outline" className="border-ice/40 text-ice">
                  PS5 confirmed
                </Badge>
                <Badge variant="outline" className="border-ember/40 text-ember">
                  Last updated: June 4, 2026
                </Badge>
              </div>
              <h1 className="text-4xl font-semibold leading-tight text-foreground md:text-5xl lg:text-6xl">
                God of War Laufey: Latest News, Release Date, Trailer,
                Gameplay and Story Details
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
                God of War Laufey is the new God of War adventure starring
                Laufey, also known as Faye, the wife of Kratos and mother of
                Atreus. This hub tracks confirmed details across release date,
                PS5 platform status, trailer coverage, gameplay, story,
                characters, cast, and Everywhen lore.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#updates"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "bg-gold text-gold-foreground hover:bg-gold/85"
                  )}
                >
                  <NewspaperIcon data-icon="inline-start" aria-hidden="true" />
                  Read Latest Updates
                </a>
                <a
                  href="#quick-facts"
                  className={cn(
                    buttonVariants({ size: "lg", variant: "outline" }),
                    "border-ice/45 bg-background/45 text-foreground hover:bg-ice/15"
                  )}
                >
                  <ArrowRightIcon data-icon="inline-start" aria-hidden="true" />
                  View Quick Facts
                </a>
              </div>
            </div>

            <Card className="overflow-hidden border-white/10 bg-white/5 shadow-2xl shadow-black/30 backdrop-blur-md">
              <CardHeader>
                <CardTitle as="h2">
                  God of War Laufey — Official Gameplay Reveal Trailer
                </CardTitle>
                <CardDescription>
                  Watch Faye&apos;s journey through the Everywhen. Full gameplay
                  reveal, story details, and first look at God of War Laufey on
                  PS5.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <TrailerVideo
                  videoId="HLMX2w3cwuE"
                  title="God of War Laufey — Official Gameplay Reveal Trailer"
                  thumbnailSrc={trailerImage}
                  thumbnailAlt="God of War Laufey gameplay reveal trailer thumbnail"
                  duration="20:30"
                />
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="quick-facts" className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeader eyebrow="Quick Facts" title="Confirmed Snapshot">
              A concise reference table for searchers checking platform,
              release status, story focus, and core game details.
            </SectionHeader>
            <Card className="border-border/80 bg-card/85 backdrop-blur-sm">
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Item</TableHead>
                      <TableHead>Details</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {quickFacts.map(([item, details]) => (
                      <TableRow key={item}>
                        <TableCell className="font-medium text-foreground">
                          {item}
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {details}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="mx-auto max-w-7xl bg-border/70" />

        <section id="updates" className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeader
              eyebrow="Latest Updates"
              title="Latest God of War Laufey Updates"
            >
              No rumor log, no invented news cycle. These notes stick to
              official reveal, platform, and story information.
            </SectionHeader>
            <div className="grid gap-4 md:grid-cols-3">
              {latestUpdates.map((item) => (
                <Card
                  key={item.title}
                  className="border-border/80 bg-card/80 backdrop-blur-sm"
                >
                  <CardHeader>
                    <Badge
                      variant="outline"
                      className="w-fit border-gold/40 text-gold"
                    >
                      {item.type}
                    </Badge>
                    <CardTitle>{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm leading-6 text-muted-foreground">
                    {item.body}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeader
              eyebrow="Release & Platforms"
              title="Release Date & Platforms"
            >
              Release date status and confirmed platform availability gathered
              from official PlayStation sources.
            </SectionHeader>
            <div className="grid gap-4 md:grid-cols-2">
            <Card
              id="release-date"
              className="border-border/80 bg-card/80 backdrop-blur-sm"
            >
              <CardHeader>
                <Badge variant="outline" className="w-fit border-ember/40 text-ember">
                  Release Date
                </Badge>
                <CardTitle as="h3">God of War Laufey Release Date</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm leading-6 text-muted-foreground">
                <p className="font-medium text-foreground">
                  God of War Laufey does not have a confirmed release date yet.
                </p>
                <p>
                  The game is listed as coming soon to PlayStation 5, and
                  players can add it to their wishlist. Sony and Santa Monica
                  Studio have not announced a final launch date or release
                  window.
                </p>
                <p>This page will be updated when an official date is confirmed.</p>
              </CardContent>
            </Card>

            <Card className="border-border/80 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <Badge variant="outline" className="w-fit border-ice/40 text-ice">
                  Platforms
                </Badge>
                <CardTitle as="h3">Is God of War Laufey Coming to PS5 and PC?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-gold text-gold-foreground">
                    PlayStation 5 confirmed
                  </Badge>
                  <Badge variant="outline" className="border-border text-foreground">
                    PC not officially announced
                  </Badge>
                </div>
                <p className="text-sm leading-6 text-muted-foreground">
                  At the moment, PlayStation 5 is the only confirmed platform.
                  This hub will be updated if Sony announces a PC version in
                  the future.
                </p>
              </CardContent>
            </Card>
          </div>
          </div>
        </section>

        <section id="trailer" className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeader eyebrow="Trailer" title="God of War Laufey Trailer">
              The official reveal footage introduces Faye as the playable lead,
              shows the Everywhen, and presents the game&apos;s fast combat tone.
            </SectionHeader>
            <Card className="overflow-hidden border-border/80 bg-card/80 backdrop-blur-sm">
              <div className="grid gap-0 md:grid-cols-[1.15fr_0.85fr]">
                <div className="relative min-h-64 border-b border-border/70 md:min-h-96 md:border-b-0 md:border-r">
                  <Image
                    src={trailerImage}
                    alt="God of War Laufey official gameplay reveal thumbnail"
                    fill
                    unoptimized
                    sizes="(min-width: 768px) 58vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(0deg,oklch(0.08_0.02_252_/_0.72),transparent_58%)]" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-3">
                    <span className="flex size-11 items-center justify-center rounded-full bg-gold text-gold-foreground">
                      <PlayIcon className="size-5 fill-current" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-medium text-foreground">
                      Official gameplay reveal
                    </span>
                  </div>
                </div>
                <div className="p-5 md:p-7">
                  <Badge variant="outline" className="mb-4 border-gold/40 text-gold">
                    Official trailer placeholder
                  </Badge>
                  <h3 className="text-2xl font-semibold text-foreground">
                    Watch through official PlayStation channels
                  </h3>
                  <p className="mt-4 text-sm leading-6 text-muted-foreground">
                    This page reserves the trailer area for official media only.
                    Since official footage is available, the hub links out to
                    the PlayStation-hosted reveal rather than creating an
                    unofficial iframe.
                  </p>
                  <a
                    href={officialTrailerUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(
                      buttonVariants(),
                      "mt-6 bg-gold text-gold-foreground hover:bg-gold/85"
                    )}
                  >
                    <PlayIcon data-icon="inline-start" aria-hidden="true" />
                    Open Official Reveal
                  </a>
                </div>
              </div>
            </Card>
          </div>
        </section>

        <section id="story" className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeader
              eyebrow="Story & Lore"
              title="Story & Who Is Laufey"
            >
              Faye's journey through the Everywhen and her role in the God of War
              universe.
            </SectionHeader>
            <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-border/80 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <Badge variant="outline" className="w-fit border-ember/40 text-ember">
                  Story
                </Badge>
                <CardTitle as="h3">God of War Laufey Story</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm leading-6 text-muted-foreground">
                <p>
                  The story follows Laufey, also known as Faye, after her
                  death. Instead of finding peace, Faye awakens in a mysterious
                  realm and learns that Kratos and Atreus may still be in
                  danger.
                </p>
                <p>
                  To protect her family, she must fight through the Everywhen,
                  where gods and creatures from different mythologies compete
                  for power. The official material frames this as Faye&apos;s own
                  mission, not an unrevealed ending.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/80 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <Badge variant="outline" className="w-fit border-gold/40 text-gold">
                  Faye / Laufey
                </Badge>
                <CardTitle as="h3">Who Is Laufey in God of War?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm leading-6 text-muted-foreground">
                <p>
                  Laufey, also known as Faye, is Kratos&apos; wife and Atreus&apos;
                  mother.
                </p>
                <p>
                  In the God of War universe, Faye is one of the central figures
                  behind the events of the Norse saga. Her choices shaped the
                  path of Kratos and Atreus, and God of War Laufey places her
                  story at the center.
                </p>
              </CardContent>
            </Card>
          </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeader
              eyebrow="Gameplay & World"
              title="Gameplay & The Everywhen"
            >
              Combat style and the mysterious realm where Faye's journey takes
              place.
            </SectionHeader>
            <div className="grid gap-4 md:grid-cols-2">
            <Card
              id="gameplay"
              className="border-border/80 bg-card/80 backdrop-blur-sm"
            >
              <CardHeader>
                <Badge variant="outline" className="w-fit border-ice/40 text-ice">
                  Gameplay
                </Badge>
                <CardTitle as="h3">God of War Laufey Gameplay</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm leading-6 text-muted-foreground">
                <p>
                  God of War Laufey focuses on fast, precise, and aggressive
                  combat.
                </p>
                <p>
                  Official descriptions emphasize Faye&apos;s speed, control, and
                  relentlessness. This hub avoids inventing button layouts,
                  skill trees, or equipment systems that have not been
                  officially detailed.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/80 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <Badge variant="outline" className="w-fit border-gold/40 text-gold">
                  Everywhen
                </Badge>
                <CardTitle as="h3">What Is the Everywhen?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm leading-6 text-muted-foreground">
                <p>The Everywhen is the afterlife of the gods.</p>
                <p>
                  Official material describes it as a dangerous realm where gods
                  and creatures from different mythologies can appear. This does
                  not confirm a full map structure or every mythology that may
                  be represented.
                </p>
              </CardContent>
            </Card>
          </div>
          </div>
        </section>

        <section id="characters" className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeader
              eyebrow="Cast and Characters"
              title="God of War Laufey Cast and Characters"
            >
              A clean character reference for the confirmed and named figures
              covered by the official reveal material.
            </SectionHeader>
            <Card className="border-border/80 bg-card/85 backdrop-blur-sm">
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Character</TableHead>
                      <TableHead>Details</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {characters.map(([character, details]) => (
                      <TableRow key={character}>
                        <TableCell className="font-medium text-foreground">
                          {character}
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {details}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="faq" className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <SectionHeader
              eyebrow="FAQ"
              title="Frequently Asked Questions"
            >
              Search-friendly answers that match the FAQ JSON-LD embedded in
              the page HTML.
            </SectionHeader>
            <Card className="border-border/80 bg-card/85 backdrop-blur-sm">
              <CardContent>
                <Accordion>
                  {faqs.map((item) => (
                    <AccordionItem key={item.question} value={item.question}>
                      <AccordionTrigger>{item.question}</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeader
              eyebrow="Changelog & References"
              title="Update Log & Sources"
            >
              Transparent tracking of what changed and links to official
              PlayStation sources.
            </SectionHeader>
            <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-border/80 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <Badge variant="outline" className="w-fit border-ember/40 text-ember">
                  Update Log
                </Badge>
                <CardTitle as="h3">Update Log</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm leading-6 text-muted-foreground">
                <p className="font-medium text-foreground">
                  Last updated: June 4, 2026
                </p>
                <ul className="grid gap-2">
                  <li>Added official PS5 platform information.</li>
                  <li>Added release date status.</li>
                  <li>
                    Added story, trailer, gameplay, Everywhen, and FAQ
                    sections.
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border/80 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <Badge variant="outline" className="w-fit border-ice/40 text-ice">
                  Sources
                </Badge>
                <CardTitle as="h3">Sources</CardTitle>
                <CardDescription>
                  Real source links are included where official URLs are
                  available.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="grid gap-3">
                  {sources.map((source) => (
                    <li key={source.name}>
                      <a
                        href={source.href}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between gap-4 rounded-md border border-border/80 bg-muted/25 px-3 py-2 text-sm text-foreground hover:bg-muted/45"
                      >
                        <span>{source.name}</span>
                        <ExternalLinkIcon
                          className="size-4 text-muted-foreground"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
          </div>
        </section>

        <footer className="border-t border-border/70 px-4 py-8 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
            <p>God of War Laufey news, wiki, FAQ, and update hub.</p>
            <div className="flex items-center gap-2 text-foreground">
              <CalendarClockIcon className="size-4 text-gold" aria-hidden="true" />
              <span>Release Date: To be determined</span>
              <Gamepad2Icon className="ml-2 size-4 text-ice" aria-hidden="true" />
              <span>PlayStation 5 confirmed</span>
              <SparklesIcon className="ml-2 size-4 text-ember" aria-hidden="true" />
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
