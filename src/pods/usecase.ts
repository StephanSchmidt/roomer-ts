import type { Pod } from "./domain.js";
import type { PodRepository } from "./repository.js";

export class PodUsecase {
  constructor(private repo: PodRepository) {}

  listPods(): Pod[] {
    return this.repo.findAll();
  }

  createPod(name: string): void {
    this.repo.create({ name });
  }
}
