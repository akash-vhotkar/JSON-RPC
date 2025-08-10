import { JSONRPCClient } from "json-rpc-2.0";

const client = new JSONRPCClient((jsonRPCRequest) =>
  fetch("http://localhost:3000/json-rpc", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(jsonRPCRequest),
  }).then((response) => {
    if (response.status === 200) {
      return response.json().then((jsonRPCResponse) => client.receive(jsonRPCResponse));
    } else if (jsonRPCRequest.id !== undefined) {
      return Promise.reject(new Error(response.statusText));
    }
  })
);

client.request("add", { a: 5, b: 3 }).then(console.log); // Outputs: 8
client.notify("echo", { text: "Hello world!" }) // Notification, no response expected
