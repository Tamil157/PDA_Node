import http from "http";
import fs from "fs";
import url from "url";

let students = [
  { id: 1, name: "Arun", course: "NodeJS" },
  { id: 2, name: "Bala", course: "React" }
];

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;


  if (pathname === "/" && req.method === "GET") {
    const html = fs.readFileSync("./views/index.html");
    res.writeHead(200, { "Content-Type": "text/html" });
    return res.end(html);
  }

  if (pathname === "/students" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify(students));
  }

 
  if (pathname === "/students" && req.method === "POST") {
    let body = "";
    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      const data = JSON.parse(body);
      const newStudent = { id: Date.now(), ...data };
      students.push(newStudent);
      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(JSON.stringify(newStudent));
    });
    return;
  }

  // PUT - FULL UPDATE
  if (pathname.startsWith("/students/") && req.method === "PUT") {
    const id = Number(pathname.split("/")[2]);
    let body = "";
    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      const data = JSON.parse(body);
      students = students.map(s =>
        s.id === id ? { id, ...data } : s
      );
      res.writeHead(200);
      res.end("Student fully updated");
    });
    return;
  }

  // PATCH - PARTIAL UPDATE
  if (pathname.startsWith("/students/") && req.method === "PATCH") {
    const id = Number(pathname.split("/")[2]);
    let body = "";
    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      const data = JSON.parse(body);
      students = students.map(s =>
        s.id === id ? { ...s, ...data } : s
      );
      res.writeHead(200);
      res.end("Student partially updated");
    });
    return;
  }

  // DELETE STUDENT
  if (pathname.startsWith("/students/") && req.method === "DELETE") {
    const id = Number(pathname.split("/")[2]);
    students = students.filter(s => s.id !== id);
    res.writeHead(200);
    return res.end("Student deleted");
  }

  // NOT FOUND
  res.writeHead(404);
  res.end("Route Not Found");
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});