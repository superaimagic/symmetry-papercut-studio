export async function onRequestGet(context: any) {
  return new Response(JSON.stringify({ status: "healthy", hasApiKey: true }), {
    headers: { "Content-Type": "application/json" },
  });
}
