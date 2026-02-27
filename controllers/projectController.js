const Project = require('../models/Project');

exports.getAllProjects = (req, res) => {
    const query = req.query.search;
    if (query) {
        Project.search(query, (err, projects) => {
            if (err) return res.status(500).json({ message: err.message });
            res.status(200).json(projects);
        });
    } else {
        Project.getAll((err, projects) => {
            if (err) return res.status(500).json({ message: err.message });
            res.status(200).json(projects);
        });
    }
};

exports.getProjectById = (req, res) => {
    Project.getById(req.params.id, (err, project) => {
        if (err) return res.status(500).json({ message: err.message });
        if (!project) return res.status(404).json({ message: 'Project not found' });
        res.status(200).json(project);
    });
};

exports.createProject = (req, res) => {
    const { title, description, redirect_link } = req.body;
    let image_url = req.body.image_url;

    if (req.file) {
        image_url = `/uploads/${req.file.filename}`;
    }

    Project.create({ title, description, image_url, redirect_link }, (err, id) => {
        if (err) return res.status(500).json({ message: err.message });
        res.status(201).json({ message: 'Project created', id });
    });
};

exports.updateProject = (req, res) => {
    const { title, description, redirect_link } = req.body;
    let image_url = req.body.image_url;

    if (req.file) {
        image_url = `/uploads/${req.file.filename}`;
    }

    Project.update(req.params.id, { title, description, image_url, redirect_link }, (err) => {
        if (err) return res.status(500).json({ message: err.message });
        res.status(200).json({ message: 'Project updated' });
    });
};

exports.deleteProject = (req, res) => {
    Project.delete(req.params.id, (err) => {
        if (err) return res.status(500).json({ message: err.message });
        res.status(200).json({ message: 'Project deleted' });
    });
};
