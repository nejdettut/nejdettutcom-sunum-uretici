/** Triggers a browser download; the URL is revoked later so Safari/iOS can read it. */
export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

export function fileSlug(text: string, fallback: string): string {
  return (
    text
      .toLocaleLowerCase("tr")
      .replace(/[^a-z0-9çğıöşüâîû _-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .slice(0, 40) || fallback
  );
}
