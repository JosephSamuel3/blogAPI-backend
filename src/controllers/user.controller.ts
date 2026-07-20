import type { RequestHandler } from "express";
import { findProfile, updateProfile as updateProfileUtil, updatePassword } from "../services/user.service.js"

const getProfile: RequestHandler = async (req, res) => {
    const id = req.user!.id;

    const profile = await findProfile(id);
    if (!profile) {
        res.status(404).json({ error: "User not found" });
        return;
    }
    res.json(profile);
}

const updateProfile: RequestHandler = async (req, res) => {
    const id = req.user!.id;

    const { email, username } = req.body;
    await updateProfileUtil(id, { email, username });
    res.status(204).send();
}

const changePassword: RequestHandler = async (req, res) => {
    const id = req.user!.id;

    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
        res.status(400).json({ error: "currentPassword and newPassword are required" });
        return;
    }

    await updatePassword(id, currentPassword, newPassword);
    res.status(204).send();
}

export {
    getProfile,
    updateProfile,
    changePassword
}