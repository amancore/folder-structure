const useTraverseTree = () => {
  function insertNode(tree, folderId, item, isFolder) {
    if (tree.id === folderId && tree.isFolder) {
      tree.items.unshift({
        id: new Date().getTime(),
        name: item,
        isFolder,
        items: [],
      });
      return tree;
    }

    const updatedItems = tree.items.map((child) => {
      return insertNode(child, folderId, item, isFolder);
    });

    return { ...tree, items: updatedItems };
  }

  return { insertNode };
};

export default useTraverseTree;
