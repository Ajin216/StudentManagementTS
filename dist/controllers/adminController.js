"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminController = void 0;
class AdminController {
    constructor(userService) {
        this.addUser = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const { first_name, last_name, email, phone } = req.body;
            console.log(first_name, last_name, email, phone);
            if (!first_name || !last_name || !email || !phone) {
                res.status(404).json({ success: false, message: "All field data is required" });
            }
            try {
                const newUser = { first_name, last_name, email, phone };
                const user = yield this.userService.newUser(newUser);
                if (user) {
                    res.status(201).json({ user, success: true });
                }
                else {
                    res.status(400).json({ success: false, message: "Failed to add user" });
                }
            }
            catch (error) {
                res.status(500).json({
                    success: false,
                    message: 'An error occured while adding new User'
                });
            }
        });
        this.loadHome = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const users = yield this.userService.getAllUser();
                if (users) {
                    res.render("users", { users });
                }
                else {
                    res.status(400).json({
                        success: false,
                        message: 'Failed to fetch users'
                    });
                }
            }
            catch (error) {
                res.status(500).json({
                    success: false,
                    message: 'An error occured while load Users'
                });
            }
        });
        this.updateUser = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const { id } = req.params;
            const { first_name, last_name, email, phone } = req.body;
            try {
                const updatedUser = yield this.userService.updateUser(id, { first_name, last_name, email, phone });
                if (updatedUser) {
                    res.status(200).json({
                        updatedUser,
                        success: true,
                    });
                }
                else {
                    res.status(400).json({
                        success: false,
                        messages: 'Failed to update user'
                    });
                }
            }
            catch (error) {
                res.status(500).json({
                    success: false,
                    message: 'An error occured while load Users'
                });
            }
        });
        this.deleteUser = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const { id } = req.params;
            try {
                const deletedUser = yield this.userService.deleteUser(id);
                if (deletedUser) {
                    res.status(200).json({
                        deletedUser,
                        success: true
                    });
                }
                else {
                    res.status(400).json({
                        success: false,
                        message: 'Failed to delete user'
                    });
                }
            }
            catch (error) {
                res.status(500).json({
                    success: false,
                    message: 'An errore occured while deleting the user'
                });
            }
        });
        this.userDetail = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const { id } = req.params;
            try {
                const user = yield this.userService.userDetails(id);
                if (user) {
                    res.status(200).json({
                        user,
                        success: true
                    });
                }
                else {
                    res.status(400).json({
                        success: false,
                        message: 'Failed to fetch user'
                    });
                }
            }
            catch (error) {
                res.status(500).json({
                    success: false,
                    message: 'An error occured while fetching the user'
                });
            }
        });
        this.userService = userService;
    }
}
exports.AdminController = AdminController;
