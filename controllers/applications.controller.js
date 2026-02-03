const db = require("../config/db");

// Apply for a job
exports.applyJob = (req, res) => {
    const { job_id, user_id, resume } = req.body;

    db.query(
        "INSERT INTO applications (job_id, user_id, resume) VALUES (?,?,?)",
        [job_id, user_id, resume],
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "Job applied successfully" });
        }
    );
};

// Get applications by user
exports.getApplicationsByUser = (req, res) => {
    const { userId } = req.params;

    db.query(
        `SELECT a.*, j.title, j.location 
         FROM applications a
         JOIN jobs j ON a.job_id = j.id
         WHERE a.user_id = ?`,
        [userId],
        (err, result) => {
            if (err) return res.status(500).json(err);
            res.json(result);
        }
    );
};

// Get applications for a job
exports.getApplicationsByJob = (req, res) => {
    const { jobId } = req.params;

    db.query(
        `SELECT a.*, u.name, u.email
         FROM applications a
         JOIN users u ON a.user_id = u.id
         WHERE a.job_id = ?`,
        [jobId],
        (err, result) => {
            if (err) return res.status(500).json(err);
            res.json(result);
        }
    );
};
