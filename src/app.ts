import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes";
import routes from "./routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1", routes);

export default app;
