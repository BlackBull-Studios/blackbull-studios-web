import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  buildContactEmail,
  escapeHtml,
  parseCcList,
  readMailerConfig,
  sanitizeHeader,
  sendWithResend,
} from "@/lib/contact/email";

const sendMock = vi.fn();
vi.mock("resend", () => ({
  Resend: class {
    emails = { send: sendMock };
  },
}));

const data = {
  name: "Ada <script>",
  company: "",
  email: "ada@example.com",
  projectType: "ai" as const,
  budget: "" as const,
  message: "Hello & welcome\nline 2",
};

describe("readMailerConfig", () => {
  it("returns null when any variable is missing", () => {
    expect(readMailerConfig({})).toBeNull();
    expect(readMailerConfig({ RESEND_API_KEY: "k", CONTACT_TO_EMAIL: "to@x.com" })).toBeNull();
    expect(
      readMailerConfig({ RESEND_API_KEY: " ", CONTACT_TO_EMAIL: "a", CONTACT_FROM_EMAIL: "b" }),
    ).toBeNull();
  });
  it("returns trimmed config when complete", () => {
    expect(
      readMailerConfig({
        RESEND_API_KEY: " k ",
        CONTACT_TO_EMAIL: "to@x.com",
        CONTACT_FROM_EMAIL: "from@x.com",
      }),
    ).toEqual({ apiKey: "k", to: "to@x.com", cc: [], from: "from@x.com" });
  });
  it("reads optional copies", () => {
    expect(
      readMailerConfig({
        RESEND_API_KEY: "k",
        CONTACT_TO_EMAIL: "to@x.com",
        CONTACT_CC_EMAIL: "a@x.com, b@x.com",
        CONTACT_FROM_EMAIL: "from@x.com",
      })?.cc,
    ).toEqual(["a@x.com", "b@x.com"]);
  });
});

describe("parseCcList", () => {
  it("handles missing and empty values", () => {
    expect(parseCcList(undefined, "to@x.com")).toEqual([]);
    expect(parseCcList(" , ", "to@x.com")).toEqual([]);
  });
  it("trims, drops invalid and duplicate addresses and the main recipient", () => {
    expect(parseCcList(" a@x.com ;not-an-email, A@x.com, TO@x.com,b@x.com ", "to@x.com")).toEqual([
      "a@x.com",
      "b@x.com",
    ]);
  });
});

describe("email helpers", () => {
  it("escapes HTML", () => {
    expect(escapeHtml(`<a href="x">'&'</a>`)).toBe(
      "&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;",
    );
  });
  it("removes line breaks from headers", () => {
    expect(sanitizeHeader("a\r\nBcc: x\n")).toBe("a Bcc: x");
  });
  it("builds an escaped email with fallbacks", () => {
    const email = buildContactEmail(data, "es");
    expect(email.subject).toBe("New inquiry — Ada <script>");
    expect(email.html).toContain("Ada &lt;script&gt;");
    expect(email.html).not.toContain("<script>");
    expect(email.text).toContain("Company: —");
    expect(email.text).toContain("Locale: es");
    expect(email.replyTo).toBe("ada@example.com");
  });
  it("includes the company in the subject when present", () => {
    expect(buildContactEmail({ ...data, name: "Ada", company: "ACME" }, "en").subject).toBe(
      "New inquiry — Ada (ACME)",
    );
  });
});

describe("sendWithResend", () => {
  const config = { apiKey: "re_test", to: "to@x.com", cc: [] as string[], from: "from@x.com" };
  beforeEach(() => sendMock.mockReset());

  it("returns ok when Resend accepts the email", async () => {
    sendMock.mockResolvedValue({ data: { id: "1" }, error: null });
    await expect(sendWithResend(config, buildContactEmail(data, "en"))).resolves.toEqual({
      ok: true,
    });
    expect(sendMock).toHaveBeenCalledWith(
      expect.objectContaining({ from: "from@x.com", to: ["to@x.com"], replyTo: "ada@example.com" }),
    );
  });

  it("only sends copies when configured", async () => {
    sendMock.mockResolvedValue({ data: { id: "1" }, error: null });
    await sendWithResend(config, buildContactEmail(data, "en"));
    expect(sendMock.mock.calls[0]![0]).not.toHaveProperty("cc");
    await sendWithResend({ ...config, cc: ["a@x.com"] }, buildContactEmail(data, "en"));
    expect(sendMock).toHaveBeenLastCalledWith(expect.objectContaining({ cc: ["a@x.com"] }));
  });

  it("returns the provider error", async () => {
    sendMock.mockResolvedValue({ data: null, error: { message: "domain not verified" } });
    await expect(sendWithResend(config, buildContactEmail(data, "en"))).resolves.toEqual({
      ok: false,
      error: "domain not verified",
    });
  });
});
