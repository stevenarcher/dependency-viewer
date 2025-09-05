import { type FunctionComponent, type DragEvent, useCallback } from "react";
import { type FileDropProps } from "./FileDrop.types";
import { dropAreaStyle } from "./FileDrop.styles";

export const FileDrop: FunctionComponent<FileDropProps> = ({ onDrop }) => {
  const handleDrop = useCallback(
    async (event: DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      const file = event.dataTransfer.files[0];
      if (!file) return;
      const text = await file.text();

      onDrop(text);
    },
    [onDrop]
  );

  const handleDragOver = ( event: DragEvent) => {
    event.preventDefault();
  }

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      style={dropAreaStyle}
    >
      Drag and drop your projects <code>package-lock.json</code> here
    </div>
  );
};
