/*
 * Author: Audrey Anulegeh
 * lastly modified: November 28 2026
 *
 * Description:
 *This file contains the controller functions for handling users-related operations in the application. It provides functionality to add, list, retrieve, edit, and delete users.
 * The processAdd function validates the submitted user data and saves it to the database.
 * The usersList function retrieves all users from the database and returns them in a sorted order.
*/

let UsersModel = require('../models/users');

module.exports.processAdd = async function (req, res, next) {
    try {
        let newUser = UsersModel(req.body);

        let result = await UsersModel.create(newUser);
        console.log(result);

        res.json(
            {
                success: true,
                message: "User added successfully.",
                data: result
            }
        );

    } catch (error) {
        next(error);
    }
};
module.exports.getByID = async function (req, res, next) {

    try {
        let userId = req.params.id;
        let user = await UsersModel.findOne({ _id: userId });

        res.json({
            success: true,
            message: "User retrieved successfully.",
            data: user
        });
    } catch (error) {
        console.log(error);
        next(error);
    }

}

module.exports.usersList = async function (req, res, next) {

    try {
        let list = await UsersModel.find({});

        res.json({
            success: true,
            message: "Users list retrieved successfully.",
            data: list
        });
    } catch (error) {
        console.log(error);
        next(error);
    }

}

module.exports.processEdit = async function (req, res, next) {

    try {
        let userId = req.params.id;
        let updatedUser = UsersModel(req.body);
        updatedUser._id = userId;

        let result = await UsersModel.updateOne({ _id: userId }, updatedUser);
        console.log(result);

        res.json({
            success: true,
            message: "User updated successfully.",
        });
    } catch (error) {
        console.log(error);
        next(error);
    }
}


module.exports.processDelete = async function (req, res, next) {

    try {
        let userId = req.params.id;
        let result = await UsersModel.deleteOne({ _id: userId });
        console.log(result);

        if (result.deletedCount > 0) {
            res.json({
                success: true,
                message: "User deleted successfully."
            });
        }
        else {

            throw new Error('User not deleted. Are you sure it exists?')
        }

    } catch (error) {
        console.log(error);
        next(error);
    }

}