import { expect, it } from "vitest";

import { mcpSnippets } from "./mcp-setup";

it("keeps the key out of the URL in every snippet", () => {
  const url = "https://mcp.reelloom.example.com/mcp";
  const snippets = mcpSnippets(url, "sk_test");
  expect(snippets.claudeCode).toBe(
    'claude mcp add --transport http reelloom https://mcp.reelloom.example.com/mcp --header "Authorization: Bearer sk_test"',
  );
  expect(JSON.parse(snippets.json).mcpServers.reelloom).toEqual({
    url,
    headers: { Authorization: "Bearer sk_test" },
  });
  const desktop = JSON.parse(snippets.claudeDesktop).mcpServers.reelloom;
  expect(desktop.args).toContain(url);
  expect(desktop.env.REELLOOM_AUTH).toBe("Bearer sk_test");
  expect(snippets.stdio).toContain("REELLOOM_API_KEY=sk_test");
});
