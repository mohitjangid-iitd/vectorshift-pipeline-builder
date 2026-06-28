// WebSearchNode.js

import { useState } from "react";
import { BaseNode } from "./BaseNode";

export const WebSearchNode = ({ id, data }) => {
  const [currQuery, setCurrQuery] = useState(data?.query || "");
  const [engine, setEngine] = useState('google');

  const handleQueryChange = (e) => {
    setCurrQuery(e.target.value);
  };

  return (
    <BaseNode
      id={id}
      title="Web Search"
      inputs={[{ id: "query" }]}
      outputs={[{ id: "result" }]}>
      <label>
        Query:
        <input
          type="text"
          value={currQuery}
          onChange={handleQueryChange}
        />
      </label>
      <label>
        Engine:
        <select value={engine} onChange={(e) => setEngine(e.target.value)}>
          <option value="google">Google</option>
          <option value="bing">Bing</option>
        </select>
      </label>
    </BaseNode>
  );
}