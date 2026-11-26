export async function getData() {
  const res = await fetch("/data.json");
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json();
}