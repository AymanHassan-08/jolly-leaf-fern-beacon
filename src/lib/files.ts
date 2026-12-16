export type DownloadFile = {
  filename: string;
  mime: string;
  body: string;
};

export function downloadFile(file: DownloadFile) {
  const blob = new Blob([file.body], { type: `${file.mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = file.filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export async function downloadAll(files: DownloadFile[]) {
  for (const file of files) {
    downloadFile(file);
    await new Promise((resolve) => window.setTimeout(resolve, 280));
  }
}

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }
}
