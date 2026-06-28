// ifElseNode.js

import { BaseNode } from "./BaseNode";

export const IfElseNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      title="IfElse"
      inputs={[{ id: "value" }]}
      outputs={[{ id: "true" }, { id: "false" }]}>
    </BaseNode>
  );
}