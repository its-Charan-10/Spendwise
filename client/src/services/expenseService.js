import api from "./api";

export const getExpenses = async (params = {}) => {
    const response = await api.get("/expenses", { params });
    return response.data.data;
};

export const addExpense = async (expense) => {
    const response = await api.post("/expenses", expense);
    return response.data.data;
};

export const updateExpense = async (id, expense) => {
    const response = await api.patch(`/expenses/${id}`, expense);
    return response.data.data;
};

export const deleteExpense = async (id) => {
    const response = await api.delete(`/expenses/${id}`);
    return response.data;
};