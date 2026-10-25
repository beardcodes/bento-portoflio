// ponytail: 30-line renderer instead of a markdown dep — articles only use
// `## heading`, `> quote`, `**bold**`, `[text](url)` and blank-line paragraphs.
function inline(text: string) {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      )
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link) {
      return (
        <a
          key={i}
          className="text-foreground underline underline-offset-4 hover:text-muted-foreground"
          href={link[2]}
        >
          {link[1]}
        </a>
      )
    }
    return part
  })
}

export function Markdown({ body }: { body: string }) {
  return (
    <div className="space-y-4 text-muted-foreground">
      {body.split(/\n{2,}/).map((block, i) => {
        if (block.startsWith("## ")) {
          return (
            <h2
              key={i}
              className="pt-6 text-xl font-semibold tracking-tight text-foreground"
            >
              {block.slice(3)}
            </h2>
          )
        }
        if (block.startsWith("> ")) {
          return (
            <blockquote
              key={i}
              className="border-l-2 border-border pl-4 italic text-foreground"
            >
              {inline(block.slice(2))}
            </blockquote>
          )
        }
        return <p key={i}>{inline(block)}</p>
      })}
    </div>
  )
}
