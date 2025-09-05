import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FileDrop } from "./FileDrop";
import { type FileDropProps } from "./FileDrop.types";

describe("<FileDrop />", () => {
  const mockOnDrop = jest.fn();

  const setup = (props?: Partial<FileDropProps>) => {
    render(
      <FileDrop
        onDrop={mockOnDrop}
    {...(props as FileDropProps)}
    />
  );
  };

  beforeEach(() => {
    mockOnDrop.mockClear();
  });

  test("renders the drop area", () => {
    setup();
    expect(
      screen.getByText(/drag & drop a yarn\.lock file here/i)
    ).toBeDefined();
  });

  test("calls onDrop with file content when a file is dropped", async () => {
    setup();

    // Create a mock File instance
    const fileContent = "name\nvalue";
    const file = new File([fileContent], "yarn.lock", { type: "text/plain" });

    const dropArea = screen.getByText(/drag & drop a yarn\.lock file here/i).parentElement!;
    // Simulate the drop event
    const dragEvent = {
      preventDefault: jest.fn(),
      dataTransfer: { files: [file] } as any,
    };
    fireEvent.drop(dropArea, dragEvent);

    // Wait for async file.text()
    await userEvent.keyboard(""); // triggers React state updates

    expect(mockOnDrop).toHaveBeenCalledTimes(1);
    expect(mockOnDrop).toHaveBeenCalledWith(fileContent);
  });

  test("does nothing if no file is dropped", async () => {
    setup();

    const dropArea = screen.getByText(/drag & drop a yarn\.lock file here/i).parentElement!;
    const dragEvent = {
      preventDefault: jest.fn(),
      dataTransfer: { files: [] } as any,
    };
    fireEvent.drop(dropArea, dragEvent);

    await userEvent.keyboard("");

    expect(mockOnDrop).not.toHaveBeenCalled();
  });
});
