// databaseNode.js

import { useState } from "react";
import { BaseNode } from "./BaseNode";

export const DatabaseNode = ({ id, data }) => {
  const [currAction, setCurrAction] = useState(data?.action || "SELECT");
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
          <option value="SELECT">SELECT</option>
          <option value="INSERT">INSERT</option>
          <option value="UPDATE">UPDATE</option>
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