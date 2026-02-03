const db = require("../config/db");

// Get all users
exports.getAllUsers = (req, res) => {
    db.query(
        "SELECT id, name, email, role, created_at FROM users",
        (err, result) => {
            if (err) return res.status(500).json(err);
            res.json(result);
        }
    );
};

// Get user by ID
exports.getUserById = (req, res) => {
    const { id } = req.params;

    db.query(
        "SELECT id, name, email, role, created_at FROM users WHERE id=?",
        [id],
        (err, result) => {
            if (err) return res.status(500).json(err);
            if (result.length === 0)
                return res.status(404).json({ message: "User not found" });

            res.json(result[0]);
        }
    );
};

// Update user profile
exports.updateUser = (req, res) => {
    const { id } = req.params;
    const { name, email } = req.body;

    db.query(
        "UPDATE users SET name=?, email=? WHERE id=?",
        [name, email, id],
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "Profile updated successfully" });
        }
    );
};
