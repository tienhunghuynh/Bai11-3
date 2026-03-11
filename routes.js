// routes.js (hoặc app.js tùy cấu trúc thư mục của bạn trong VS Code)
const express = require('express');
const router = express.Router();
const { Role, User } = require('./models');

// ==========================================
// YÊU CẦU 1: CRUD CHO ROLE VÀ USER (C - R - U - D Xóa mềm)
// ==========================================

// --- CRUD ROLE ---
// Create Role
router.post('/roles', async (req, res) => {
    try {
        const role = new Role(req.body);
        await role.save();
        res.status(201).json(role);
    } catch (error) { res.status(400).json({ error: error.message }); }
});

// Read All Roles (Chỉ lấy những record chưa bị xoá mềm)
router.get('/roles', async (req, res) => {
    try {
        const roles = await Role.find({ isDeleted: false });
        res.json(roles);
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// Read Role by ID
router.get('/roles/:id', async (req, res) => {
    try {
        const role = await Role.findOne({ _id: req.params.id, isDeleted: false });
        if (!role) return res.status(404).json({ message: 'Role not found' });
        res.json(role);
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// Update Role
router.put('/roles/:id', async (req, res) => {
    try {
        const role = await Role.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            req.body,
            { new: true }
        );
        res.json(role);
    } catch (error) { res.status(400).json({ error: error.message }); }
});

// Soft Delete Role (Xoá mềm)
router.delete('/roles/:id', async (req, res) => {
    try {
        await Role.findByIdAndUpdate(req.params.id, { isDeleted: true });
        res.json({ message: 'Role has been soft deleted' });
    } catch (error) { res.status(500).json({ error: error.message }); }
});


// --- CRUD USER ---
// Create User
router.post('/users', async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();
        res.status(201).json(user);
    } catch (error) { res.status(400).json({ error: error.message }); }
});

// Read All Users
router.get('/users', async (req, res) => {
    try {
        const users = await User.find({ isDeleted: false }).populate('role');
        res.json(users);
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// Read User by ID
router.get('/users/:id', async (req, res) => {
    try {
        const user = await User.findOne({ _id: req.params.id, isDeleted: false }).populate('role');
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json(user);
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// Update User
router.put('/users/:id', async (req, res) => {
    try {
        const user = await User.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            req.body,
            { new: true }
        );
        res.json(user);
    } catch (error) { res.status(400).json({ error: error.message }); }
});

// Soft Delete User (Xoá mềm)
router.delete('/users/:id', async (req, res) => {
    try {
        await User.findByIdAndUpdate(req.params.id, { isDeleted: true });
        res.json({ message: 'User has been soft deleted' });
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// ==========================================
// YÊU CẦU 2 & 3: POST /enable và POST /disable
// ==========================================

// Enable User
router.post('/enable', async (req, res) => {
    const { email, username } = req.body;
    try {
        const user = await User.findOneAndUpdate(
            { email, username, isDeleted: false },
            { status: true },
            { new: true }
        );
        if (!user) return res.status(404).json({ message: 'Invalid email or username' });
        res.json({ message: 'User enabled successfully', user });
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// Disable User
router.post('/disable', async (req, res) => {
    const { email, username } = req.body;
    try {
        const user = await User.findOneAndUpdate(
            { email, username, isDeleted: false },
            { status: false },
            { new: true }
        );
        if (!user) return res.status(404).json({ message: 'Invalid email or username' });
        res.json({ message: 'User disabled successfully', user });
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// ==========================================
// YÊU CẦU 4: LẤY TẤT CẢ USER THEO ROLE ID
// ==========================================

router.get('/roles/:id/users', async (req, res) => {
    try {
        const roleId = req.params.id;
        // Tìm tất cả users có role khớp với ID truyền vào và chưa bị xoá mềm
        const users = await User.find({ role: roleId, isDeleted: false }).populate('role');

        res.json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;