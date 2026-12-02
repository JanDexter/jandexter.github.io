import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { SharedLayout } from "@/shared/components/SharedLayout";
import App from "./App";
import "../shared/styles/index.css";
import "./styles/article-body.css";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <SharedLayout siteName="reading">
      <App />
    </SharedLayout>
  </BrowserRouter>
);
