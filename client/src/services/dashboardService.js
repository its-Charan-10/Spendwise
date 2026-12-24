import api from "./api";

export const getDashboardSummary = async () => {

    const response = await api.get("/dashboard/summary");

    return response.data.data;
};
export const getMonthlyTrends = async () => {
    const response = await api.get("/dashboard/monthly-trends");
    return response.data.data;
};