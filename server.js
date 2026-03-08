// Simple static file server for Safaree
import { serve } from "bun";

const PORT = process.env.PORT || 3001;

serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);
    let path = url.pathname;
    
    // Serve index.html for SPA routes
    if (!path.includes(".") || path === "/") {
      path = "/index.html";
    }
    
    const file = Bun.file(`./dist${path}`);
    
    if (await file.exists()) {
      return new Response(file);
    }
    
    // Fallback to index.html for SPA
    const index = Bun.file("./dist/index.html");
    return new Response(index);
  },
});

console.log(`Safaree running on port ${PORT}`);
