import express from "express";
import registerRouter from "./routes/register.js";
import loginRouter from "./routes/login.js";
import expenseRouter from "./routes/expense.js";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import path from "path";
import verifyRouter from "./routes/verify.js"
import { requireAuth } from "./middleware/requireAuth.js";
import { fileURLToPath } from "url";


const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(bodyParser.urlencoded({ extended: false }));


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const frontendPath = path.join(__dirname, "..", "..", "frontend");
app.use(express.static(frontendPath));

app.use("/api/v1/auth/register", registerRouter);
app.use("/api/v1/auth/login", loginRouter);
app.use("/api/me", requireAuth, verifyRouter)
app.use("/api/v1/expense", requireAuth, expenseRouter);

app.get("/*splat", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});



export { app };
