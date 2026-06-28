// fileConverterNode.js

import { useState } from "react";
import { BaseNode } from "./BaseNode";

export const FileConverterNode = ({ id, data }) => {
  const [format, setFormat] = useState(data?.format || "md");

  const handleFormatChange = (e) => {
    setFormat(e.target.value);
  };

  return (
    <BaseNode
      id={id}
      title="File Converter"
      inputs={[{ id: "file" }]}
      outputs={[{ id: "convertedFile" }]}>
      <label>
        Format:
        <select value={format} onChange={handleFormatChange}>
          <option value="md">Markdown</option>
          <option value="txt">Text</option>
          <option value="json">JSON</option>
        </select>
      </label>
    </BaseNode>
  );
}
