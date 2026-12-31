import type { ReactNode } from "react";

export const icons: Record<string, ReactNode> = {
  browser: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M3 9.5h18M6.2 7.3h.01M8.6 7.3h.01" /></>,
  memory: <path d="M6 4h9a3 3 0 0 1 3 3v13H8.5A2.5 2.5 0 0 1 6 17.500V4Zm0 13.500A2.500 2.500 0 0 1 8.500 15H18M9.500 8h5" />,
  skill: <path d="m12 3.500 2.300 5.700 6.200.5-4.700 4 1.500 6L12 16.400l-5.300 3.300 1.500-6-4.700-4 6.200-.5Z" />,
  clock: <><circle cx="12" cy="12" r="8.500" /><path d="M12 7v5.200l3.400 2" /></>,
  lock: <><rect x="5" y="10.500" width="14" height="10" rx="2.600" /><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500M12 14.500v2" /></>,
  chat: <path d="M4.5 5h15a1.500 1.500 0 0 1 1.500 1.500v9a1.500 1.500 0 0 1-1.500 1.500H11l-4.500 3.500V17h-2A1.500 1.500 0 0 1 3 15.500v-9A1.500 1.500 0 0 1 4.500 5Z" />,
  folder: <path d="M3.500 7.500A2 2 0 0 1 5.500 5.500h4l2 2.500h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2Z" />,
  backup: <><path d="M12 4v10m-4-4 4 4 4-4" /><path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" /></>,
};
