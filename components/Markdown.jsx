import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeRaw from "rehype-raw";
import rehypeKatex from "rehype-katex";
import Link from "next/link";
import Mermaid from "./Mermaid";

const components = {
  code({ className, children, ...props }) {
    if (className === "language-mermaid") return <Mermaid chart={String(children).trim()} />;
    return (
      <code className={className} {...props}>
        {children}
      </code>
    );
  },
  pre({ children, node }) {
    // Mermaid renders its own figure; don't wrap it in <pre>.
    const child = node?.children?.[0];
    if (child?.properties?.className?.includes("language-mermaid")) return <>{children}</>;
    return <pre>{children}</pre>;
  },
  a({ href = "", children }) {
    if (href.startsWith("/")) return <Link href={href} className="wikilink">{children}</Link>;
    return (
      <a href={href} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  },
  table({ children }) {
    return (
      <div className="table-wrap">
        <table>{children}</table>
      </div>
    );
  },
};

export default function Markdown({ source }) {
  return (
    <div className="prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeRaw, rehypeKatex]}
        components={components}
      >
        {source}
      </ReactMarkdown>
    </div>
  );
}
