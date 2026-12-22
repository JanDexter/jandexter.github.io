import { renderToString } from "react-dom/server";
import { ThemeProvider } from "next-themes";
import App from "./App";

/**
 * Renders the portfolio root for build-time static HTML prerendering so crawlers
 * receive full section content and articles.
 */
export function renderAppToHtml(): string {
  return renderToString(
    <ThemeProvider attribute="class" defaultTheme="light" disableTransitionOnChange>
      <App />
    </ThemeProvider>
  );
}
