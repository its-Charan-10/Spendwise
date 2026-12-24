
import api from "./api";

export const getBudgets = async (month, year) => {
    const response = await api.get("/budgets", {
        params: { month, year }
    });

    return response.data.data;
};

export const addBudget = async (budget) => {
    const response = await api.post("/budgets", budget);
    return response.data.data;
};

export const updateBudget = async (id, amount) => {
    const response = await api.patch(`/budgets/${id}`, {
        amount
    });

    return response.data.data;
};

export const deleteBudget = async (id) => {
    const response = await api.delete(`/budgets/${id}`);
    return response.data;
};
