import React from 'react';

function splitNodes(node, counter, keyPrefix) {
  if (typeof node === 'string') {
    const parts = node.split(/(\s+)/);
    return parts.map((part, idx) => {
      if (!part) return null;
      if (/^\s+$/.test(part)) return part;
      const wi = counter.current++;
      return (
        <span key={`${keyPrefix}-w-${idx}`} className="w-mask">
          <span style={{ '--wi': wi }}>{part}</span>
        </span>
      );
    });
  }

  if (Array.isArray(node)) {
    return node.map((child, idx) => splitNodes(child, counter, `${keyPrefix}-${idx}`));
  }

  if (React.isValidElement(node)) {
    if (node.type === 'svg') {
      return React.cloneElement(node, { key: keyPrefix });
    }
    return React.cloneElement(
      node,
      { key: keyPrefix },
      splitNodes(node.props.children, counter, keyPrefix)
    );
  }

  return node;
}

export default function SplitHeading({ as: Tag = 'h2', className = '', style, children }) {
  const counter = { current: 0 };
  return (
    <Tag className={className} style={style}>
      {splitNodes(children, counter, 'sh')}
    </Tag>
  );
}
