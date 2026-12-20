import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import SmartImportHoldings from "./SmartImportHoldings";
import { SWR_KEYS } from "../../lib/swr-keys";

vi.mock("../../components/Toast", () => ({ useToast: () => ({ push: vi.fn() }) }));
afterEach(() => { vi.unstubAllGlobals(); });

const origin = "https://parser.example:8443";
const content = "synthetic position";

it("requires separate preview and commit actions bound to the displayed origin", async () => {
  const send = vi.fn()
    .mockResolvedValueOnce(Response.json({ origin }))
    .mockResolvedValueOnce(Response.json({ parsed: { holdings: [{ symbol: "TEST", units: 2 }] }, committed: false }))
    .mockResolvedValueOnce(Response.json({ detail: "目标地址已变更" }, { status: 403 }));
  vi.stubGlobal("fetch", send);
  render(<SmartImportHoldings />);
  await screen.findByText(origin);
  fireEvent.change(screen.getByRole("textbox"), { target: { value: content } });
  expect(send).toHaveBeenCalledTimes(1);
  expect(send.mock.calls[0][0]).toBe(SWR_KEYS.HOLDINGS_RECIPIENT);
  fireEvent.click(screen.getByText("同意发送并预览"));
  const commit = await screen.findByText("同意再次发送并导入");
  expect(send).toHaveBeenCalledTimes(2);
  fireEvent.click(commit);
  await screen.findByText(/授权未通过/);
  expect(screen.getByText("同意发送并预览")).toBeDisabled();
  expect(send).toHaveBeenCalledTimes(3);
  for (const [i, commit] of [false, true].entries()) {
    const [url, init] = send.mock.calls[i + 1];
    expect(url).toBe(SWR_KEYS.HOLDINGS_IMPORT);
    expect(JSON.parse(init.body)).toEqual({ content, commit, allow_llm_origin: origin });
  }
  expect(screen.queryByText("同意再次发送并导入")).toBeNull();
});

it("discards the previous preview when the input changes", async () => {
  const send = vi.fn()
    .mockResolvedValueOnce(Response.json({ origin }))
    .mockResolvedValueOnce(Response.json({ parsed: { holdings: [{ symbol: "TEST", units: 2 }] }, committed: false }));
  vi.stubGlobal("fetch", send);
  render(<SmartImportHoldings />);
  await screen.findByText(origin);
  fireEvent.change(screen.getByRole("textbox"), { target: { value: content } });
  fireEvent.click(screen.getByText("同意发送并预览"));
  await screen.findByText("同意再次发送并导入");
  fireEvent.change(screen.getByRole("textbox"), { target: { value: "changed" } });
  expect(screen.queryByText("同意再次发送并导入")).toBeNull();
});

it("blocks sends when the backend cannot identify a recipient", async () => {
  const send = vi.fn().mockResolvedValueOnce(Response.json({}, { status: 404 }));
  vi.stubGlobal("fetch", send);
  render(<SmartImportHoldings />);
  await screen.findByText(/无法确认模型服务地址/);
  fireEvent.change(screen.getByRole("textbox"), { target: { value: content } });
  expect(screen.getByText("同意发送并预览")).toBeDisabled();
  expect(send).toHaveBeenCalledTimes(1);
});
