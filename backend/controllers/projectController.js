const Project = require("../modals/Project");

exports.createProject = async (req, res) => {
    const { title, description, status } = req.body;
    console.log("Project creation ", title);
    try {
        const project = await Project.create({ title, description, status, user: req.user._id });
        res.status(201).json({
            project: project,
            message: "Project created",
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

exports.getProjects = async (req, res) => {
    try {
        const projects = await Project.find({ user: req.user._id });
        res.json(projects);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updateProject = async (req, res) => {
    try {
        const project = await Project.findOneAndUpdate(
            { _id: req.params.id, user: req.user._id },
            req.body,
            { new: true }
        );
        res.json(project);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.deleteProject = async (req, res) => {
    try {
        await Project.findOneAndDelete({ _id: req.params.id, user: req.user._id });
        res.json({ message: "Project deleted" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
