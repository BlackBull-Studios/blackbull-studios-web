import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import en from "../messages/en.json";
import es from "../messages/es.json";
import { ContactForm } from "@/components/sections/contact-form";

function renderForm(locale: "en" | "es" = "en") {
  const messages = locale === "en" ? en : es;
  return render(
    <NextIntlClientProvider locale={locale} messages={messages}>
      <ContactForm />
    </NextIntlClientProvider>,
  );
}

async function fillValid(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText(/^Name/), "Ada Lovelace");
  await user.type(screen.getByLabelText(/^Email/), "ada@example.com");
  await user.selectOptions(screen.getByLabelText(/^Project type/), "ai");
  await user.type(
    screen.getByLabelText(/^Message/),
    "We need an AI agent for our operations team.",
  );
}

describe("ContactForm", () => {
  const fetchMock = vi.fn();
  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal("fetch", fetchMock);
  });
  afterEach(() => vi.unstubAllGlobals());

  it("shows localized validation errors and does not call the API", async () => {
    const user = userEvent.setup();
    renderForm();
    await user.click(screen.getByRole("button", { name: "Send inquiry" }));
    expect(screen.getByText("Please enter your name.")).toBeInTheDocument();
    expect(screen.getByText("Enter a valid email address.")).toBeInTheDocument();
    expect(screen.getByLabelText(/^Name/)).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByLabelText(/^Name/)).toHaveFocus();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("validates in Spanish", async () => {
    const user = userEvent.setup();
    renderForm("es");
    await user.click(screen.getByRole("button", { name: "Enviar consulta" }));
    expect(screen.getByText("Ingresá tu nombre.")).toBeInTheDocument();
  });

  it("reports honestly when sending is unavailable", async () => {
    fetchMock.mockResolvedValue({ json: async () => ({ status: "unavailable" }) });
    const user = userEvent.setup();
    renderForm();
    await fillValid(user);
    await user.click(screen.getByRole("button", { name: "Send inquiry" }));
    expect(await screen.findByText(/Online sending is not available/)).toBeInTheDocument();
    const [, init] = fetchMock.mock.calls[0]!;
    const payload = JSON.parse((init as RequestInit).body as string);
    expect(payload).toMatchObject({
      name: "Ada Lovelace",
      projectType: "ai",
      website: "",
      locale: "en",
    });
    expect(typeof payload.startedAt).toBe("number");
  });

  it("shows success and resets the form", async () => {
    fetchMock.mockResolvedValue({ json: async () => ({ status: "success" }) });
    const user = userEvent.setup();
    renderForm();
    await fillValid(user);
    await user.click(screen.getByRole("button", { name: "Send inquiry" }));
    expect(await screen.findByText(/your message was sent/)).toBeInTheDocument();
    await waitFor(() => expect(screen.getByLabelText(/^Name/)).toHaveValue(""));
  });

  it("maps server field errors back to the form", async () => {
    fetchMock.mockResolvedValue({
      json: async () => ({ status: "invalid", errors: { email: "emailInvalid" } }),
    });
    const user = userEvent.setup();
    renderForm();
    await fillValid(user);
    await user.click(screen.getByRole("button", { name: "Send inquiry" }));
    expect(await screen.findByText("Enter a valid email address.")).toBeInTheDocument();
    expect(screen.getByText("Please review the highlighted fields.")).toBeInTheDocument();
  });

  it("handles network failures and unreadable responses", async () => {
    fetchMock.mockRejectedValueOnce(new Error("offline"));
    const user = userEvent.setup();
    renderForm();
    await fillValid(user);
    await user.click(screen.getByRole("button", { name: "Send inquiry" }));
    expect(await screen.findByText(/Something went wrong/)).toBeInTheDocument();

    fetchMock.mockResolvedValueOnce({ json: async () => Promise.reject(new Error("bad json")) });
    await user.click(screen.getByRole("button", { name: "Send inquiry" }));
    expect(await screen.findByText(/Something went wrong/)).toBeInTheDocument();
  });
});
