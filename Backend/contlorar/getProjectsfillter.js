
import Project from "../models/projects.js";
import User from "../models/users.js";

const getProjectsAPI = async (req, res) => {
    try {
        const { category } = req.query;
        const filter = { status: "OPEN" };
        if (category && category !== "جميع الأقسام") {
            filter.category = category;
        }
        const projects = await Project.find(filter).populate("customer", "firstName lastName profileImage").sort({ createdAt: -1 });
        return res.status(200).json({
            message: "Projects fetched successfully",
            count: projects.length,
            projects
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

export { getProjectsAPI };