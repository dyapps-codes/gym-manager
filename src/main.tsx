import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import { Toaster } from "sonner"
import { DypaiProvider } from "@dypai-ai/client-sdk/react"
import { App } from "./App"
import { dypai } from "./lib/dypai"
import "./globals.css"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <DypaiProvider client={dypai}>
        <App />
        <Toaster
          theme="dark"
          position="bottom-right"
          toastOptions={{
            style: {
              background: "hsl(224 71% 4%)",
              border: "1px solid hsl(216 34% 17%)",
              color: "hsl(213 31% 91%)",
            },
          }}
        />
      </DypaiProvider>
    </BrowserRouter>
  </StrictMode>
)
