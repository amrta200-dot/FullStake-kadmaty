import connectDB from "./config/DB.js";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import providersRoutes from "./routes/providers.js";
import getProjectsfillter from "./routes/getProjectsfillter.js";
import profileRoutes from "./routes/profile.js"
import ownerRoutes from "./routes/ownerDahboard.js"
import creatgetdeletAdmin from "./routes/creat&get&deletAdmin.js"
import adminRoutes from "./routes/adminDashboard.js";
import creatprojects from "./routes/creat&update&deletprojects.js";
import createupdatedeletOffer from "./routes/create&update&deletOffer.js";
import servicesRoutes from "./routes/services.js";
import serviceOrdersRoutes from "./routes/serviceOrders.js";
import creatreview from "./routes/reviews.js"

dotenv.config();

connectDB();

const app = express();

app.use(express.json());

app.use(cors("*"));

app.use(authRoutes);
app.use(providersRoutes);

app.use(profileRoutes);

app.use(ownerRoutes);
app.use(creatgetdeletAdmin);
app.use(adminRoutes);


app.use(creatprojects);
app.use(getProjectsfillter);

app.use(createupdatedeletOffer);

app.use(servicesRoutes);
app.use("/ServiceOrder",serviceOrdersRoutes);

app.use(creatreview);




app.listen(process.env.PORT, () => {
    console.log(`Server is running on http://localhost:${process.env.PORT}`);
});

