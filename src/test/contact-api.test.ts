import { describe, expect, it, vi } from "vitest";
import handler from "../../api/contact";

const send = vi.hoisted(() => vi.fn());
vi.mock("resend", () => ({
  Resend: class {
    emails = { send };
  },
}));

const call = async () => {
  const json = vi.fn();
  const status = vi.fn(() => ({ json }));
  await handler(
    { method: "POST", body: { name: "Ada", email: "ada@example.com", message: "Hi" } },
    { status },
  );
  return status;
};

describe("contact API", () => {
  it("delivers to the current contact address", async () => {
    send.mockResolvedValueOnce({ data: { id: "1" }, error: null });
    const status = await call();
    expect(send).toHaveBeenLastCalledWith(
      expect.objectContaining({
        from: "Thomas Geiger Contact <onboarding@resend.dev>",
        to: "thomasgeigernc@gmail.com",
        subject: "Portfolio inquiry — Ada",
      }),
    );
    expect(status).toHaveBeenCalledWith(200);
  });

  it("reports failure when Resend rejects the message", async () => {
    vi.spyOn(console, "error").mockImplementationOnce(() => {});
    send.mockResolvedValueOnce({ data: null, error: { message: "rejected" } });
    const status = await call();
    expect(status).toHaveBeenCalledWith(500);
  });
});
