const db = require('../config/db');

const Project = {
    getAll: (callback) => {
        db.all('SELECT * FROM projects ORDER BY created_at DESC', [], callback);
    },
    getById: (id, callback) => {
        db.get('SELECT * FROM projects WHERE id = ?', [id], callback);
    },
    create: (data, callback) => {
        const { title, description, image_url, redirect_link } = data;
        db.run(
            'INSERT INTO projects (title, description, image_url, redirect_link) VALUES (?, ?, ?, ?)',
            [title, description, image_url, redirect_link],
            function(err) {
                callback(err, this ? this.lastID : null);
            }
        );
    },
    update: (id, data, callback) => {
        const { title, description, image_url, redirect_link } = data;
        db.run(
            'UPDATE projects SET title = ?, description = ?, image_url = ?, redirect_link = ? WHERE id = ?',
            [title, description, image_url, redirect_link, id],
            callback
        );
    },
    delete: (id, callback) => {
        db.run('DELETE FROM projects WHERE id = ?', [id], callback);
    },
    search: (query, callback) => {
        db.all('SELECT * FROM projects WHERE title LIKE ? ORDER BY created_at DESC', [`%${query}%`], callback);
    }
};

module.exports = Project;
