export interface FileItem {
  name: string;
  type: 'file' | 'folder';
  icon?: React.ReactNode;
  content?: React.ReactNode;
  children?: FileItem[];
  expanded?: boolean;
}

export interface Tab {
  id: string;
  name: string;
  content: React.ReactNode;
  modified?: boolean;
}
export interface VSCodeLayoutProps {
  children?: React.ReactNode;
}
export interface TerminalProps {
  className?: string;
}
export interface Comment {
  username: string;
  position: string;
  comment: string;
  date: string;
  avatar?: string;
}