import React, { useState } from "react";

const Folder = ({ handleInsertNode, file }) => {
  const [show, setShow] = useState(false);
  const [showInput, setShowInput] = useState({
    visible: false,
    isFolder: null,
  });
  const handlerNewFolder = (e, isFolder) => {
    e.stopPropagation();
    setShowInput({
      visible: true,
      isFolder: isFolder,
    });
    setShow(true);
  };
  const onAddFolder = (e) => {
    if (e.keyCode == 13 && e.target.value) {
      handleInsertNode(file.id, e.target.value, showInput.isFolder);
      setShowInput({ ...showInput, visible: false });
    }
  };
  if (!file) return null;
  if (file.isFolder)
    return (
      <div className="ml-4 mt-1">
        <div
          onClick={() => setShow(!show)}
          className="flex bg-gray-100 border px-3 py-1 cursor-pointer gap-2"
        >
          <span className="font-medium">📁{file.name}</span>
          <button
            onClick={(e) => handlerNewFolder(e, true)}
            className="border px-2 py-0.5 text-sm ml-3"
          >
            Folder +
          </button>
          <button
            onClick={(e) => handlerNewFolder(e, false)}
            className="border px-2 py-0.5 text-sm ml-3"
          >
            File +
          </button>
        </div>

        <div className={`ml-6 ${show ? "block" : "hidden"}`}>
          {showInput.visible && (
            <div className="flex items-center gap-2">
              <span className="px-2">{showInput.isFolder ? "📁" : "📃"}</span>
              <input
                onKeyDown={onAddFolder}
                onBlur={() => setShowInput({ ...showInput, visible: false })}
                type="text"
                autoFocus
              />
            </div>
          )}

          {file.items.map((temp) => (
            <Folder
              key={temp.id}
              file={temp}
              handleInsertNode={handleInsertNode}
            />
          ))}
        </div>
      </div>
    );
  else {
    return (
      <div className="flex items-center gap-2 ml-8 mt-1">
        <span className="text-gray-500 text-lg pr-1">📄</span>
        <span>{file.name}</span>
      </div>
    );
  }
};

export default Folder;
