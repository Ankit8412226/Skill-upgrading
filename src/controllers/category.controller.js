import * as categoryService from "../services/categories.service.js";

export const getAllCategory = (req, res) => {
    const data = categoryService.getAllCategory();

    return res.status(200).json({
        success: true,
        message: "Categories fetched successfully",
        data
    });
};

export const getCateogeryById = (req, res) => {
    const { id } = req.params;

    const data = categoryService.getCateogeryById(id);

    if (!data) {
        return res.status(404).json({
            success: false,
            message: "Category not found"
        });
    }

    return res.status(200).json({
        success: true,
        message: "Category fetched successfully",
        data
    });
};

export const createCategories = (req, res) => {
    const data = categoryService.createCategories(req.body);

    if (data.error === "INVALID") {
        return res.status(400).json({
            success: false,
            message: "name is required and isActive must be true or false"
        });
    }

    if (data.error === "DUPLICATE_NAME") {
        return res.status(409).json({
            success: false,
            message: "Category already exists"
        });
    }

    return res.status(201).json({
        success: true,
        message: "Category created successfully",
        data
    });
};

export const updateCategory = (req, res) => {
    const { id } = req.params;

    const data = categoryService.updateCategory({
        ...req.body,
        id
    });

    if (data.error === "NOT_FOUND") {
        return res.status(404).json({
            success: false,
            message: "Category not found"
        });
    }

    if (data.error === "INVALID") {
        return res.status(400).json({
            success: false,
            message: "name is required and isActive must be true or false"
        });
    }

    if (data.error === "DUPLICATE_NAME") {
        return res.status(409).json({
            success: false,
            message: "Category name already exists"
        });
    }

    return res.status(200).json({
        success: true,
        message: "Category updated successfully",
        data
    });
};

export const toggleCategoryStatus = (req, res) => {
    const { id } = req.params;

    const data = categoryService.toggleCategoryStatus(id);

    if (!data) {
        return res.status(404).json({
            success: false,
            message: "Category not found"
        });
    }

    return res.status(200).json({
        success: true,
        message: "Category status updated successfully",
        data
    });
};

export const deleteCategoryByid = (req, res) => {
    const { id } = req.params;

    const data = categoryService.deleteCategoryByid(id);

    if (data.error === "NOT_FOUND") {
        return res.status(404).json({
            success: false,
            message: "Category not found"
        });
    }

    if (data.error === "IN_USE") {
        return res.status(409).json({
            success: false,
            message: "Category has products, cannot delete"
        });
    }

    return res.status(200).json({
        success: true,
        message: "Category deleted successfully",
        data
    });
};
