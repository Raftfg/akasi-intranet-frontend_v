import DepartmentDataService from "@/services/BackOffice/Department/DepartmentDataService";
import UserService from "@/services/user.service";

import BackOfficePageContent from "@/components/Slot/BackOfficeLayoutClusterSlot.vue";
import AlertMessageComponent from "@/components/Alert/AlertMessageComponent.vue";
import BreadcrumbClusterComponent from "@/components/Layout/BackOffice/BreadcrumbClusterComponent.vue";
import AgBaseButtonAddComponent from "@/components/Form/Button/AgBaseButtonAddComponent.vue";
import ConfirmerSuppressionComponent from "@/components/Modale/ConfirmerSuppressionModaleComponent.vue";

export default {
    components: {
        BackOfficePageContent,
        AlertMessageComponent,
        BreadcrumbClusterComponent,
        AgBaseButtonAddComponent,
        ConfirmerSuppressionComponent,
    },
    name: "DepartmentList",
    data() {
        return {
            bdObjets: [],
            bdObjetsFiltres: [],
            rechercheVmodel: "",
            isLoadingTable: false,
            currentEl: "",
            currentId: null,
            role: "",
            headers: [
                { text: "Nom", value: "name", sortable: true },
                { text: "Description", value: "description", sortable: true },
                { text: "Nombre d'équipes", value: "teams_count", sortable: true },
                { text: "Actions", value: "actions" },
            ],
            listeBreadcrumbs: [
                { texte: "Tableau de bord", nomRoute: "dashboard", parametres: {} },
                { texte: "Départements", nomRoute: "", parametres: {} },
            ],
        };
    },
    computed: {
        items() {
            return this.bdObjetsFiltres;
        },
    },
    methods: {
        refreshList() {
            this.isLoadingTable = true;
            DepartmentDataService.getAll()
                .then((response) => {
                    this.bdObjets = response.data.departments || response.data;
                    this.bdObjetsFiltres = this.bdObjets;
                    this.isLoadingTable = false;
                })
                .catch((e) => {
                    console.error(e);
                    this.isLoadingTable = false;
                });
        },
        rechercheObjets() {
            const recherche = this.rechercheVmodel.toLowerCase();
            this.bdObjetsFiltres = this.bdObjets.filter((item) => {
                return (
                    item.name?.toLowerCase().includes(recherche) ||
                    item.description?.toLowerCase().includes(recherche)
                );
            });
        },
        setUuid(id, name) {
            this.currentId = id;
            this.currentEl = name;
        },
        deleteDonnee() {
            DepartmentDataService.delete(this.currentId)
                .then((response) => {
                    this.$refs.refAfficherSuppressionModale.fermerModale();
                    this.$refs.refAlerteMessage.setAlerteMessageSucces(
                        "Département supprimé avec succès"
                    );
                    this.refreshList();
                })
                .catch((e) => {
                    this.$refs.refAfficherSuppressionModale.fermerModale();
                    this.$refs.refAlerteMessage.setAlerteMessageErreur(
                        "Erreur lors de la suppression du département"
                    );
                    console.error(e);
                });
        },
        setAlertesMessage() {
            if (this.$route.query.alertSucces) {
                this.$refs.refAlerteMessage.setAlerteMessageSucces(
                    this.$route.query.alertSucces
                );
            }
        },
    },
    mounted() {
        this.setAlertesMessage();
        this.refreshList();
        this.role = UserService.getRole();
    },
};
