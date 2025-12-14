import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneLight } from "react-syntax-highlighter/dist/esm/styles/prism";

const AIResponsePreview = ({ content }) => {
  if (!content) return null;

  return (
    <div className="prose prose-sm sm:prose lg:prose-lg dark:prose-invert max-w-4xl mx-auto">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          p({ children }) {
            return <div className="mb-2">{children}</div>;
          },

          code({ inline, className, children }) {
            const match = /language-(\w+)/.exec(className || "");

            if (inline) {
              return (
                <code className="bg-gray-100 px-1 rounded text-sm">
                  {children}
                </code>
              );
            }

            return (
              <SyntaxHighlighter
                style={oneLight}
                language={match?.[1] || ""}
                PreTag="div"
              >
                {String(children).replace(/\n$/, "")}
              </SyntaxHighlighter>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default AIResponsePreview;
