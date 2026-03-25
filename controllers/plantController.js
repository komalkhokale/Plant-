import pool from '../config/db.js';

export const getPlants = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM plants');
        res.json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
};

export const addPlant = async (req, res) => {
    try {
        const { name, price, image_url } = req.body;

        const result = await pool.query(
            'INSERT INTO plants (name, price, image_url) VALUES ($1, $2, $3) RETURNING *',
            [name, price, image_url]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
};


export const updatePlant = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, price, image_url } = req.body;

        const result = await pool.query(
            'UPDATE plants SET name=$1, price=$2, image_url=$3 WHERE id=$4 RETURNING *',
            [name, price, image_url, id]
        );

        res.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
};


export const deletePlant = async (req, res) => {
    try {
        const { id } = req.params;

        await pool.query('DELETE FROM plants WHERE id=$1', [id]);

        res.json({ message: 'Plant deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
};