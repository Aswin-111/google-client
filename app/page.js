export default function Home() {
  if (typeof window !== "undefined") {
    window.location.replace("/marketing");
  }
  return null;
}
