import { describe, expect, jest, test } from "@jest/globals";
import { validate } from "../../middlewares/validate.middleware.js";
import { jobPostingUpdateSchema } from "../forms.validator.js";

const runValidation = (body) => new Promise((resolve) => {
  const req = { body };
  const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
  const next = jest.fn(() => resolve({ req, res, next }));
  validate(jobPostingUpdateSchema)(req, res, next);
  if (!next.mock.calls.length) resolve({ req, res, next });
});

describe("job posting slug validation", () => {
  test("accepts and trims a valid slug while preserving other update fields", async () => {
    const { req, next } = await runValidation({
      slug: "  senior-software-engineer-2  ",
      title: "Senior Software Engineer",
      isActive: true,
    });

    expect(next).toHaveBeenCalled();
    expect(req.body).toEqual({
      slug: "senior-software-engineer-2",
      title: "Senior Software Engineer",
      isActive: true,
    });
  });

  test.each([
    "Senior-Engineer",
    "senior engineer",
    "senior--engineer",
    "-senior-engineer",
    "senior-engineer-",
    "a".repeat(101),
  ])("rejects invalid slug %j", async (slug) => {
    const { res, next } = await runValidation({ slug });

    expect(next).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({ message: expect.any(String) }),
    );
  });

  test.each(["", null, undefined])("allows an empty optional slug (%s)", async (slug) => {
    const { next } = await runValidation({ slug });
    expect(next).toHaveBeenCalled();
  });
});
