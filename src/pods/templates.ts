import { layout, escapeHtml } from "../shared/templates.js";
import type { Pod } from "./domain.js";

export function podList(pods: Pod[], errMsg: string): string {
  const content = `
    <h1>Manage Pods</h1>
    ${errMsg ? `<p class="error">${escapeHtml(errMsg)}</p>` : ""}
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
        </tr>
      </thead>
      <tbody>
        ${pods
          .map(
            (pod) => `
          <tr>
            <td>${pod.id}</td>
            <td>${escapeHtml(pod.name)}</td>
          </tr>`
          )
          .join("")}
      </tbody>
    </table>
    ${podForm()}`;

  return layout("Manage Pods", content);
}

function podForm(): string {
  return `<form class="pod-form" method="POST" action="/pods">
    <input type="text" name="name" placeholder="New pod name" required/>
    <button type="submit">Add Pod</button>
  </form>`;
}
