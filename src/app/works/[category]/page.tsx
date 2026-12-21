import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CategoryWork from "@/components/CategoryWork";
import { categories, itemsIn, type CategoryId } from "@/data/content";

type Params = { category: string };

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category } = await params;
  const c = categories.find((x) => x.id === category);
  if (!c) return {};
  return { title: c.name, description: `${c.sub} by Factree Creatives, Singapore. ${c.blurb}` };
}

export default async function CategoryPage({ params }: { params: Promise<Params> }) {
  const { category } = await params;
  const c = categories.find((x) => x.id === category);
  if (!c) notFound();
  const list = itemsIn(c.id as CategoryId);

  return (
    <>
      <Header />
      <main className="page">
        <div className="wrap">
          <p className="crumb">
            <Link href="/works">What we do</Link> / {c.name}
          </p>
          <h1 className="display">{c.name}</h1>
          <p className="lede">{c.blurb}</p>
          <div className="tabs" aria-label="Categories">
            {categories.map((x) => (
              <Link key={x.id} href={`/works/${x.id}`} className="chip" aria-current={x.id === c.id ? "page" : undefined}>
                {x.name}
              </Link>
            ))}
          </div>
          <CategoryWork list={list} />
        </div>
      </main>
      <Footer />
    </>
  );
}
