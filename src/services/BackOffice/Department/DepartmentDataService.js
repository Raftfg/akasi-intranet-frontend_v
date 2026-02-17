import http from "@/http-common";

class DepartmentDataService {
    getAll() {
        return http.get("/departments");
    }

    show(id) {
        return http.get(`/departments/${id}`);
    }

    create(data) {
        return http.post("/departments", data);
    }

    update(id, data) {
        return http.put(`/departments/${id}`, data);
    }

    delete(id) {
        return http.delete(`/departments/${id}`);
    }
}

export default new DepartmentDataService();
