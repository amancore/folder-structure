import React from "react";
import "./styles.css";
import "./styles/tailwind-pre-build.css";
import { useState } from "react";
import explorer from "./styles/data/Explorer";
import Folder from "./components/Folder";
import useTraverseTree from "./hooks/useTraverseTree";

export default function App() {
  const [explorerData, setExplorerData] = useState(explorer);
  const { insertNode } = useTraverseTree();

  const handleInsertNode = (folderId, item, isFolder) => {
    const finalTree = insertNode(explorerData, folderId, item, isFolder);
    setExplorerData(finalTree);
  };
  console.log(explorerData);
  return (
    <>
      <Folder handleInsertNode={handleInsertNode} file={explorerData} />
    </>
  );
}
