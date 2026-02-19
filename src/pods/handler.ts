import type { Context } from "hono";
import type { PodUsecase } from "./usecase.js";
import * as templates from "./templates.js";

export class PodHandler {
  constructor(private usecase: PodUsecase) {}

  listPods = (c: Context) => {
    const pods = this.usecase.listPods();
    return c.html(templates.podList(pods, ""));
  };

  createPod = async (c: Context) => {
    const body = await c.req.parseBody();
    const name = String(body["name"] || "");

    if (!name) {
      const pods = this.usecase.listPods();
      return c.html(templates.podList(pods, "Name is required"), 400);
    }

    try {
      this.usecase.createPod(name);
    } catch (err) {
      const pods = this.usecase.listPods();
      const msg =
        "Failed to create pod: " +
        (err instanceof Error ? err.message : "unknown error");
      return c.html(templates.podList(pods, msg), 500);
    }

    return c.redirect("/pods", 303);
  };
}
