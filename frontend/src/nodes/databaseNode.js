// databaseNode.js

import { useState } from "react";
import { BaseNode } from "./BaseNode";

export const DatabaseNode = ({ id, data }) => {
  const [currAction, setCurrAction] = useState(data?.action || "GET");
  const [currTable, setCurrTable] = useState(data?.table || "");

  const handleActionChange = (e) => {
    setCurrAction(e.target.value);
  };

  const handleTableChange = (e) => {
    setCurrTable(e.target.value);
  };

  return (
    <BaseNode
      id={id}
      title="Database"
      inputs={[{ id: "query" }]}
      outputs={[{ id: "result" }]}>
      <label>
        Action:
        <select value={currAction} onChange={handleActionChange}>
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
        </select>
      </label>
      <label>
        Table:
        <input
          type="text"
          value={currTable}
          onChange={handleTableChange}
          placeholder='Enter table name'
        />
      </label>
    </BaseNode>
  );
}