import fs from "node:fs";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCourses, getCourse, getConcepts, getConcept, renderNote } from "@/lib/vault";
import Markdown from "@/components/Markdown";

export const dynamicParams = false;
export function generateStaticParams() {
  return getCourses().flatMap((c) => getConcepts(c.slug).map((k) => ({ course: c.slug, concept: k.slug })));
}

export async function generateMetadata({ params }) {
  const p = await params;
  const k = getConcept(p.course, p.concept);
  return { title: k ? k.name : "Concept" };
}

export default async function ConceptPage({ params }) {
  const p = await params;
  const course = getCourse(p.course);
  const concept = getConcept(p.course, p.concept);
  if (!course || !concept) notFound();

  // Which lecture notes pull this concept in?
  const usedIn = course.modules.filter((m) =>
    new RegExp(`\\[\\[${concept.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([#|\\\\\\]])`, "i").test(fs.readFileSync(m.file, "utf8")),
  );

  return (
    <div className="page article">
      <nav className="crumbs">
        <Link href="/">Courses</Link> / <Link href={`/courses/${course.slug}`}>{course.code}</Link> / Concepts
      </nav>
      <h1>{concept.name}</h1>
      {usedIn.length > 0 && (
        <p className="used-in">
          Covered in:{" "}
          {usedIn.map((m, i) => (
            <span key={m.slug}>
              {i > 0 && " · "}
              <Link href={`/courses/${course.slug}/${m.slug}#${concept.slug}`}>
                Module {m.number} — {m.title}
              </Link>
            </span>
          ))}
        </p>
      )}
      <Markdown source={renderNote(concept.file)} />
    </div>
  );
}
