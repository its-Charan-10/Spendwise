
import dns from "node:dns";

dns.setServers(["1.1.1.1", "8.8.8.8"]);

await import("dotenv/config");

const { default: app } = await import("./app.js");
const { default: connectDB } = await import("./config/db.js");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing");
        }

        if (!process.env.JWT_SECRET ||
            process.env.JWT_SECRET.length < 32) {
            throw new Error("JWT_SECRET must be at least 32 characters");
        }

        await connectDB();

        app.listen(PORT, () => {
            console.log(`SpendWise server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
};

startServer();
