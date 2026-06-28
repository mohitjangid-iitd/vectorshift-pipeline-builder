// ifElseNode.js

import { useState } from "react";
import { BaseNode } from "./BaseNode";

export const IfElseNode = ({ id, data }) => {
  const [value, setValue] = useState(data?.value || "");

  const handleValueChange = (e) => {
    setValue(e.target.value);
  };

  return (
    <BaseNode
      id={id}
      title="IfElse"
      inputs={[{ id: "value" }]}
      outputs={[{ id: "true" }, { id: "false" }]}>
      <label>
        Value:
        <input
          type="text"
          value={value}
          onChange={handleValueChange}
        />
      </label>
    </BaseNode>
  );
}