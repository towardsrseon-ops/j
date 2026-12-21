import React, {useState} from 'react';
import {Check, Copy} from 'lucide-react';

interface PythonCodeBlockProps {
  code: string;
}

const PYTHON_KEYWORDS = new Set([
  'import',
  'from',
  'as',
  'if',
  'elif',
  'else',
  'for',
  'while',
  'in',
  'not',
  'and',
  'or',
  'break',
  'continue',
  'return',
  'def',
  'class',
  'True',
  'False',
  'None',
]);

const PYTHON_BUILTINS = new Set([
  'print',
  'input',
  'len',
  'int',
  'str',
  'chr',
  'ord',
  'any',
  'all',
  'range',
  'list',
  'dict',
  'set',
]);

const TOKEN_REGEX =
  /(#.*$|f"(?:[^"\\]|\\.)*"|r'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b\d+\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/;

function highlightLine(line: string, lineIndex: number): React.ReactNode {
  const parts: React.ReactNode[] = [];
  let remaining = line;
  let tokenIdx = 0;

  while (remaining.length > 0) {
    const match = TOKEN_REGEX.exec(remaining);
    if (!match || match.index === undefined) {
      parts.push(<span key={tokenIdx++}>{remaining}</span>);
      break;
    }

    if (match.index > 0) {
      parts.push(
        <span key={tokenIdx++}>{remaining.slice(0, match.index)}</span>,
      );
    }

    const token = match[0];
    let className = '';

    if (token.startsWith('#')) {
      className = 'text-[#5f6368] italic';
    } else if (
      token.startsWith('"') ||
      token.startsWith("'") ||
      token.startsWith('f"') ||
      token.startsWith("r'")
    ) {
      className = 'text-[#188038]';
    } else if (/^\d+$/.test(token)) {
      className = 'text-[#c5221f]';
    } else if (PYTHON_KEYWORDS.has(token)) {
      className = 'text-[#1a73e8] font-medium';
    } else if (PYTHON_BUILTINS.has(token)) {
      className = 'text-[#7b1fa2]';
    }

    parts.push(
      <span key={tokenIdx++} className={className}>
        {token}
      </span>,
    );

    remaining = remaining.slice(match.index + token.length);
  }

  return (
    <div key={lineIndex} className="leading-6 whitespace-pre">
      {parts.length > 0 ? parts : ' '}
    </div>
  );
}

export function PythonCodeBlock({code}: PythonCodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    }
  };

  const lines = code.split('\n');

  return (
    <div className="rounded-lg border border-[#dadce0] bg-[#f8f9fa] overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-[#e8eaed] bg-white">
        <span className="text-xs font-medium text-[#5f6368]">Python</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[#3c4043] hover:text-[#1a73e8] hover:bg-[#f1f3f4] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a73e8]"
          aria-label="Copy Python code"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#188038]" />
              <span className="text-[#188038]">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <div className="overflow-x-auto px-4 py-3 text-[13px] sm:text-sm font-mono text-[#202124] tabular-nums">
        <code>{lines.map((line, i) => highlightLine(line, i))}</code>
      </div>
    </div>
  );
}
