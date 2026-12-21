// Only loaded by the isolated Playwright server.
const original = globalThis.fetch;
globalThis.fetch = async function (input, options) {
  if (String(input).startsWith("https://api.resend.com/emails")) {
    const message = JSON.parse(options.body);
    if (
      message.to.includes("sink@example.invalid") &&
      message.text.includes("Example Company")
    )
      return Response.json({ id: "mock-id" });
    return Response.json({ message: "Mock failure" }, { status: 422 });
  }
  return original(input, options);
};
