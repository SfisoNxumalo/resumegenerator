export function GET() {
  return new Response(JSON.stringify({"message": "This is the API for the Resume Generator"}), {
    headers: { "Content-Type": "application/json" },
  });
}