import type { DataDisplayContainerProps } from './DataDisplayContainer.interface';

function DataDisplayContainer({ children }: DataDisplayContainerProps) {
  return <div className="flex flex-col w-500 gap-10">{children}</div>;
}

export default DataDisplayContainer;
