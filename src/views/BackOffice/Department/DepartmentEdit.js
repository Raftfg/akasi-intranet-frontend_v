import DepartmentDataService from "@/services/BackOffice/Department/DepartmentDataService";
import UserService from "@/services/user.service";

import BackOfficePageContent from "@/components/Slot/BackOfficeLayoutClusterSlot.vue";
import AlertMessageComponent from "@/components/Alert/AlertMessageComponent.vue";
import BreadcrumbClusterComponent from "@/components/Layout/BackOffice/BreadcrumbClusterComponent.vue";

export default {
    name: "DepartmentEdit",
    components: {
        BackOfficePageContent,
        AlertMessageComponent,
        BreadcrumbClusterComponent,
    },
    data() {
        return {
            department: {
                id: null,
                name: "",
                description: "",
            },
            role: UserService.getRole(),
            listeBreadcrumbs: [
                { texte: "Tableau de bord", nomRoute: "dashboard", parametres: {} },
                { texte: "Départements", nomRoute: "department.list", parametres: {} },
                { texte: "Modifier", nomRoute: "", parametres: {} },
            ],
            alert: {
                alertErreur: "",
                alertSucces: "",
            },
        };
    },
    methods: {
        getDepartment(id) {
            DepartmentDataService.show(id)
                .then((response) => {
                    this.department = response.data.department;
                })
                .catch((e) => {
                    console.error(e);
                });
        },
        updateDepartment() {
            DepartmentDataService.update(this.department.id, this.department)
                .then((response) => {
                    this.$router.push({
                        name: "department.list",
                        query: { alertSucces: "Département mis à jour avec succès" },
                    });
                })
                .catch((e) => {
                    this.alert.alertErreur = "Erreur lors de la mise à jour du département";
                    console.error(e);
                });
        },
    },
    mounted() {
        this.getDepartment(this.$route.params.id);
    },
};
