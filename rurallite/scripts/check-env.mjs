const requiredEnv = [
  "DATABASE_URL",
  "JWT_SECRET",
  "REFRESH_SECRET",
];

const missing = requiredEnv.filter((name) => {
  const value = process.env[name];
  return !value || !value.trim();
});

if (missing.length > 0) {
  console.error(
    "Missing required environment variables for deployment:\n" +
      missing.map((name) => `- ${name}`).join("\n")
  );
  process.exit(1);
}

console.log("Required deployment environment variables are set.");