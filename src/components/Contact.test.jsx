import { afterEach, expect, test, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import Contact from "./Contact";

afterEach(cleanup);

test("every field can be reached by its label, the way a screen reader reaches it", () => {
  render(<Contact />);

  for (const label of [/^name$/i, /^email$/i, /^message$/i]) {
    expect(screen.getByLabelText(label)).toBeDefined();
  }
});

test("the fields a browser can fill say what they hold", () => {
  render(<Contact />);

  expect(screen.getByLabelText(/^name$/i).getAttribute("autocomplete")).toBe("name");
  expect(screen.getByLabelText(/^email$/i).getAttribute("autocomplete")).toBe("email");
});

test("the form carries the attributes Netlify reads from the deployed page", () => {
  const { container } = render(<Contact />);
  const form = container.querySelector("form");

  expect(form.getAttribute("name")).toBe("contact");
  expect(form.hasAttribute("data-netlify")).toBe(true);
  expect(form.querySelector('input[type="hidden"][name="form-name"]').value).toBe("contact");
});

const fillAndSend = () => {
  fireEvent.change(screen.getByLabelText(/^name$/i), { target: { value: "Ada" } });
  fireEvent.change(screen.getByLabelText(/^email$/i), { target: { value: "ada@example.com" } });
  fireEvent.change(screen.getByLabelText(/^message$/i), { target: { value: "Hi & bye" } });
  fireEvent.click(screen.getByRole("button", { name: /send/i }));
};

test("sending posts the fields to Netlify as an encoded form", async () => {
  const fetch = vi.fn().mockResolvedValue({ ok: true });
  vi.stubGlobal("fetch", fetch);
  render(<Contact />);

  fillAndSend();

  await screen.findByRole("status");
  const [url, request] = fetch.mock.calls[0];
  expect(url).toBe("/");
  expect(request.method).toBe("POST");
  expect(request.headers["Content-Type"]).toBe("application/x-www-form-urlencoded");
  expect(Object.fromEntries(new URLSearchParams(request.body))).toEqual({
    "form-name": "contact",
    name: "Ada",
    email: "ada@example.com",
    message: "Hi & bye",
  });
  vi.unstubAllGlobals();
});

test("a refused submission shows the direct email address", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
  render(<Contact />);

  fillAndSend();

  expect((await screen.findByRole("alert")).textContent).toContain("duncanwoodpro@gmail.com");
  vi.unstubAllGlobals();
});
