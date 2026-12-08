/** @type {import('next').NextConfig} */
export default {
  output: "standalone",
  // Notes are read from ./content at build time; keep them in the trace.
  outputFileTracingIncludes: { "/**": ["./content/**/*", "./quizzes/**/*"] },
};
