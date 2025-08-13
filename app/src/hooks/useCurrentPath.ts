import { useMatches } from "react-router";

function useCurrentPath() {
  const matches = useMatches();

  const rawPath: string = matches[matches.length - 1].pathname;
  const lastChar: string = rawPath[rawPath.length - 1];
  const formattedPath: string = lastChar === '/' ? rawPath.slice(0, -1) : rawPath;

  return formattedPath;
}

export default useCurrentPath;