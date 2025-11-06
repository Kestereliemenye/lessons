const http = require("http")
const fs = require("fs")
const path = require("path")
const formidable = require("formidable")
const PORT = 7000

const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

const server = http.createServer((req, res) => {
    if (req.url === "/" && req.method === "GET") {
        const filePath = path.join(__dirname, "index.html")

        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(500, {"content-type" : "text/plain"})
                return;
            }

            // sendfile contents
            res.writeHead(200, {"Content-type": "text/html"})
            res.end(data)
        })
    } else if (req.url === "/styles.css" && req.method === "GET") {
      const cssPath = path.join(__dirname, "styles.css");
      fs.readFile(cssPath, (err, data) => {
        if (err) {
          res.writeHead(404, { "Content-Type": "text/plain" });
          return;
        }
        res.writeHead(200, { "Content-Type": "text/css" });
        res.end(data);
      });
    } else if (req.url === "/apps.js" && req.method === "GET") {
      const jsPath = path.join(__dirname, "apps.js");
      fs.readFile(jsPath, (err, data) => {
        if (err) {
          res.writeHead(404, { "Content-Type": "text/plain" });
          return;
        }
        res.writeHead(200, { "Content-Type": "text/javascript" });
        res.end(data);
      });

        // to handle file upload
    } else if (req.url === "/upload" && req.method === "POST") {
        const form = new formidable.IncomingForm({
          uploadDir: uploadDir,
          keepExtensions: true,
          multiples: true, 
        });

      form.parse(req, (err, fields, files) => {
        if (err) {
          res.writeHead(500, { "content-type": "text/plain" });
          return res.end("Upload failed");
        }

        // if no err
        res.writeHead(200, { "content-type": "text/plain" });
          res.end("File upload success");
        //   console.log("Uploaded files:", files);
      });
        
    }
        // Serve uploaded files
    else if (req.url.startsWith("/uploads/")) {
      const filePath = path.join(__dirname, req.url);
      fs.readFile(filePath, (err, data) => {
        if (err) {
          res.writeHead(404, { "Content-Type": "text/plain" });
          return res.end("File not found");
        }
        res.writeHead(200);
        res.end(data);
      });
    } else {
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.end("Page Not Found");
    }
})


server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`)
});