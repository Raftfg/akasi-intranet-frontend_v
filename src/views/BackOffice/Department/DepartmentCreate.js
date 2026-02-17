import DepartmentDataService from "@/services/BackOffice/Department/DepartmentDataService";
import UserService from "@/services/user.service";

import BackOfficePageContent from "@/components/Slot/BackOfficeLayoutClusterSlot.vue";
import AlertMessageComponent from "@/components/Alert/AlertMessageComponent.vue";
import BreadcrumbClusterComponent from "@/components/Layout/BackOffice/BreadcrumbClusterComponent.vue";

export default {
    name: "DepartmentCreate",
    components: {
        BackOfficePageContent,
        AlertMessageComponent,
        BreadcrumbClusterComponent,
    },
    data() {
        return {
            department: {
                name: "",
                description: "",
            },
            role: UserService.currentUser().user.title,
            listeBreadcrumbs: [
                { texte: "Tableau de bord", nomRoute: "dashboard", parametres: {} },
                { texte: "Départements", nomRoute: "department.list", parametres: {} },
                { texte: "Ajouter", nomRoute: "", parametres: {} },
            ],
            alert: {
                alertErreur: "",
                alertSucces: "",
            },
        };
    },
    methods: {
        saveDepartment() {
            DepartmentDataService.create(this.department)
                .then((response) => {
                    this.$router.push({
                        name: "department.list",
                        query: { alertSucces: "Département créé avec succès" },
                    });
                })
                .catch((e) => {
                    this.alert.alertErreur = "Erreur lors de la création du département";
                    console.error(e);
                });
        },
    },
};
