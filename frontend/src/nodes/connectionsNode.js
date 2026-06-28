// connectionsNode.js

import { useState } from "react";
import { BaseNode } from "./BaseNode";

export const ConnectionsNode = ({ id, data }) => {
  const [currPlatform, setCurrPlatform] = useState(data?.currPlatform || "Custom");
  const [currAction, setCurrAction] = useState(data?.currAction || "Create");

  const handlePlatformChange = (e) => {
    setCurrPlatform(e.target.value);
  };
  const handleActionChange = (e) => {
    setCurrAction(e.target.value);
  };

  return (
    <BaseNode
      id={id}
      title="Connections"
      inputs={[{ id: "input" }]}
      outputs={[{ id: "output" }]}>
      <label>
        Platform:
        <select
          value={currPlatform}
          onChange={handlePlatformChange}
        >
          <option value="Custom">Custom</option>
          <option value="gmail">Gmail</option>
          <option value="notion">Notion</option>
          <option value="slack">Slack</option>
          <option value="hubspot">HubSpot</option>
        </select>
      </label>
      <label>
        Action:
        <select
          value={currAction}
          onChange={handleActionChange}
        >
          <option value="Create">Create</option>
          <option value="Read">Read</option>
          <option value="Update">Update</option>
          <option value="Delete">Delete</option>
        </select>
      </label>
    </BaseNode>
  );
}