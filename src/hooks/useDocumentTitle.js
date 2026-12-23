import { useEffect } from 'react';

const SITE_NAME = 'Desh Dekhi';

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} (দেশ দেখি) | Let's see our country`;
  }, [title]);
}
