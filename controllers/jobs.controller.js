const db = require("../config/db");

exports.createJob = (req, res) => {
    const { employer_id, title, description, location, salary, job_type } = req.body;

    db.query(
        "INSERT INTO jobs (employer_id, title, description, location, salary, job_type) VALUES (?,?,?,?,?,?)",
        [employer_id, title, description, location, salary, job_type],
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "Job posted successfully" });
        }
    );
};

exports.getJobs = (req, res) => {
    db.query("SELECT * FROM jobs", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
};
