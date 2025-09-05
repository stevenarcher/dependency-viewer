export interface FileDropProps {
  /** Handler that receives the file text when the user drops a file into the component. */
  onDrop: (content: string) => void;
}
