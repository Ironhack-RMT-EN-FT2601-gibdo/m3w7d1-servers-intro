// EXAMPLE of http server, obsolete now a days
let http = require('http');

const server = http.createServer((req, res) => {
  // req => request (EVERYTHING coming from the client)
  // res => response (EVERYTHING we will send to the client)
  // console.log(req)

  if (req.url === "/") {
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.write('Welcome to my server!');
    res.end();
  } else if (req.url === "/potato") {
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.write('Here, have a potato!');
    res.end();
  } else if (req.url === "/about") {
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.write('I am learning about servers in Ironhack!');
    res.end();
  } else {
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.write('I dont know what you want :(');
    res.end();
  }

})

server.listen(8080, () => {
  console.log("Server Running on port 8080")
});