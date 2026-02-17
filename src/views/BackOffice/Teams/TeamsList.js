import TeamDataService from "@/services/BackOffice/Team/TeamDataService";
import BackOfficePageContent from "@/components/Slot/BackOfficeLayoutClusterSlot.vue";
import ConfirmerSuppressionComponent from "@/components/Modale/ConfirmerSuppressionModaleComponent.vue";
import ConfirmerRejetComponent from "@/components/Modale/ConfirmerRejetModaleComponent.vue";
import AlertMessageComponent from "@/components/Alert/AlertMessageComponent.vue";
import AgBaseTableComponent from "@/components/Table/AgBaseTableComponent.vue";
import AgBaseBlocRechercheComponent from "@/components/Form/Field/AgBaseBlocRechercheComponent.vue";
import AgBaseButtonAddComponent from "@/components/Form/Button/AgBaseButtonAddComponent.vue";
import BreadcrumbClusterComponent from "@/components/Layout/BackOffice/BreadcrumbClusterComponent.vue";
import MemberDataService from "@/services/BackOffice/Member/MemberDataService";
import { useRoute } from "vue-router";
import UserService from "@/services/user.service";

export default {
  components: {
    BackOfficePageContent,
    ConfirmerSuppressionComponent,
    ConfirmerRejetComponent,
    AlertMessageComponent,
    AgBaseTableComponent,
    AgBaseBlocRechercheComponent,
    AgBaseButtonAddComponent,
    BreadcrumbClusterComponent,
  },
  name: "TeamsList",
  data() {
    return {
      role: UserService.currentUser().user.title,
      alert: {
        alertErreur: "",
        alertSucces: "",
        alerteInfo: "",
        alerteAvertissement: "",
      },
      currentEl: "",
      rechercheVmodel: "",
      headers: [
        { text: "Nom de l'équipe", value: "name" },
        { text: "Département", value: "department_name" },
        // { text: "Projet", value: "project_name" },
        // { text: "Outils et Technologies", value: "project_tools" },
        { text: "Actions", value: "actions" },
      ],
      bdObjets: [], //Ne pas changer le nom
      items: [],
      isLoadingTable: true,
      uuid: "",
      boutonsAction: [
        //{nom: "show", nomRoute: "etape.etapes.edit", classe: "btn btn-secondary btn-sm"},
        { nom: "edit", nomRoute: "etape.etapes.edit", classe: "" },
        { nom: "delete", nomRoute: "", classe: "" },
      ],
      listeBreadcrumbs: [
        { texte: "Tableau de bord", nomRoute: "dashboard", parametres: {} },
        { texte: "Équipes", nomRoute: "", parametres: {} },
      ],
    };
  },
  methods: {
    obtenirListe() {
      TeamDataService.getAll()
        .then((response) => {
          console.log(response);
          if (response.data && response.data.teams) {
            const teams = response.data.teams.map(team => ({
              ...team,
              department_name: team.department ? team.department.name : 'N/A',
              project_name: team.project ? team.project.name : 'N/A',
              project_tools: team.project ? team.project.tools : 'N/A',
            }));
            this.bdObjets = teams.slice().reverse();
            this.items = teams.slice().reverse();
          }
          this.isLoadingTable = false;
          // this.colonnesTable = response.data.colonnesTableAffichable
        })
        .catch((e) => {
          console.error(e);
          this.isLoadingTable = false;
          this.alert.alertErreur = "Erreur lors du chargement des équipes.";
          if (this.$refs.refAlerteMessage) {
            this.$refs.refAlerteMessage.setAlerteMessageErreur(this.alert.alertErreur);
          }
        });
    },
    setUuid(id, name) {
      this.id = id;
      this.currentEl = name;
    },
    deleteMember() {
      MemberDataService.delete(this.id)
        .then((response) => {
          this.$refs.refAfficherRejetModale.fermerModale();
          this.refreshList();
        })
        .catch((e) => { });
    },
    deleteDonnee() {
      TeamDataService.delete(this.id)
        .then((response) => {
          this.$refs.refAfficherSuppressionModale.fermerModale();
          this.refreshList();
        })
        .catch((e) => { });
    },
    refreshList() {
      this.obtenirListe();
    },
    setAlertesMessage() {
      const route = useRoute();
      this.alert.alertErreur = route.query.alertErreur
        ? route.query.alertErreur
        : "";
      this.alert.alertSucces = route.query.alertSucces
        ? route.query.alertSucces
        : "";
      this.alert.alerteInfo = route.query.alerteInfo
        ? route.query.alerteInfo
        : "";
      this.alert.alerteAvertissement = route.query.alerteAvertissement
        ? route.query.alerteAvertissement
        : "";

      this.$refs.refAlerteMessage.setAlerteMessageErreur(
        this.alert.alertErreur
      );
      this.$refs.refAlerteMessage.setAlerteMessageSucces(
        this.alert.alertSucces
      );
      this.$refs.refAlerteMessage.setAlerteMessageInfo(this.alert.alerteInfo);
      this.$refs.refAlerteMessage.setAlerteMessageAvertissement(
        this.alert.alerteAvertissement
      );

      this.nettoyerAlertesMessageUrl();
    },
    nettoyerAlertesMessageUrl() {
      this.$router.replace({ alertErreur: null });
      this.$router.replace({ alertSucces: null });
      this.$router.replace({ alerteInfo: null });
      this.$router.replace({ alerteAvertissement: null });
    },
    rechercheObjets() {
      this.items = this.bdObjets.filter(
        (item) =>
          (item.name && item.name
            .toUpperCase()
            .includes(this.rechercheVmodel.toUpperCase())) ||
          (item.project_tools && item.project_tools
            .toUpperCase()
            .includes(this.rechercheVmodel.toUpperCase())) ||
          (item.project_name && item.project_name
            .toUpperCase()
            .includes(this.rechercheVmodel.toUpperCase()))
      );
    },
  },
  mounted() {
    this.setAlertesMessage();

    this.refreshList();
  },
};
