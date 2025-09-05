import { type Meta, type StoryFn } from "@storybook/react";
import { FileDrop } from "./FileDrop";
import { type FileDropProps } from "./FileDrop.types";

export default {
  title: "Components/FileDrop",
  component: FileDrop,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onDrop: {action: "dropped"},
  },
} as Meta<FileDropProps>;

const Template: StoryFn<FileDropProps> = (args: FileDropProps) => <FileDrop {...args} />;

export const Default = Template.bind({});
Default.args = {
  onDrop: (content: string) => console.log("Dropped content:", content),
};
