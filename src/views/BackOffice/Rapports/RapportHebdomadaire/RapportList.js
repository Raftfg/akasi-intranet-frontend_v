import RapportDataService from "@/services/BackOffice/Rapport/RapportDataService";
import TeamDataService from "@/services/BackOffice/Team/TeamDataService";
import DepartmentDataService from "@/services/BackOffice/Department/DepartmentDataService";
import BackOfficePageContent from "@/components/Slot/BackOfficeLayoutClusterSlot.vue";
import ConfirmerValidationComponent from "@/components/Modale/ConfirmerValidationModaleComponent.vue";
import AlertMessageComponent from "@/components/Alert/AlertMessageComponent.vue";
import AgBaseTableComponent from "@/components/Table/AgBaseTableComponent.vue";
import AgBaseBlocRechercheComponent from "@/components/Form/Field/AgBaseBlocRechercheComponent.vue";
import AgBaseButtonAddComponent from "@/components/Form/Button/AgBaseButtonAddComponent.vue";
import BreadcrumbClusterComponent from "@/components/Layout/BackOffice/BreadcrumbClusterComponent.vue";
import moment from "moment";
import UserService from "@/services/user.service";

import { useRoute } from "vue-router";

export default {
  components: {
    BackOfficePageContent,
    ConfirmerValidationComponent,
    AlertMessageComponent,
    AgBaseTableComponent,
    AgBaseBlocRechercheComponent,
    AgBaseButtonAddComponent,
    BreadcrumbClusterComponent,
  },
  name: "RapportList",
  data() {
    return {
      role: UserService.currentUser().user.title,
      myBaseLink: import.meta.env.VITE_FILE_BASE_URL,
      headers: [],
      allHeaders: [
        { text: "Rédacteur", value: "display_author" },
        { text: "Équipe / Département", value: "team_info" },
        { text: "Validé par", value: "validator_name", sortable: true }, // Nouvelle colonne
        { text: "Date du rapport", value: "created_at" },
        { text: "Objectifs de la semaine", value: "goals" },
        { text: "État du travail", value: "status" },
        { text: "Statut Validation", value: "validated", sortable: true },
        { text: "Action", value: "actions" },
      ],
      items: [],
      rechercheVmodel: "",
      alert: {
        alertErreur: "",
        alertSucces: "",
        alerteInfo: "",
        alerteAvertissement: "",
      },
      bdObjets: [], //Ne pas changer le nom
      isLoadingTable: true,
      uuid: "",
      currentAuthorName: "",
      boutonsAction: [
        { nom: "edit", nomRoute: "etape.etapes.edit", classe: "" },
        { nom: "delete", nomRoute: "", classe: "" },
      ],
      filterType: "all", // all, mine, team
      isResponsable: false,
      selectedDepartmentId: "",
      listeDepartments: [],
      listeBreadcrumbs: [
        { texte: "Tableau de bord", nomRoute: "dashboard", parametres: {} },
        { texte: "Rapports", nomRoute: "", parametres: {} },
      ],
    };
  },
  methods: {
    obtenirListe() {
      RapportDataService.getAll()
        .then((response) => {
          this.items = response.data.reports;
          this.bdObjets = response.data.reports;

          // Déterminer s'il faut afficher la colonne Auteur
          const currentUser = UserService.currentUser().user;
          const hasOtherAuthors = this.items.some(item => item.user && item.user.id != currentUser.id);

          if (this.role === 'DG') {
            // Pour le DG : masquer la colonne "Statut Validation"
            this.headers = this.allHeaders.filter(h => h.value !== 'validated');
            this.isResponsable = true;
          } else if (hasOtherAuthors) {
            // Masquer "Validé par" pour les non-DG
            this.headers = this.allHeaders.filter(h => h.value !== 'team_info' && h.value !== 'validator_name');
            this.isResponsable = true;
          } else {
            // Masquer Auteur, Equipe, Validateur pour vue simple
            this.headers = this.allHeaders.filter(h => h.value !== 'display_author' && h.value !== 'team_info' && h.value !== 'validator_name');
            this.isResponsable = false;
          }

          for (let i = 0; i < this.items.length; i++) {
            this.items[i].created_at = this.moment(this.items[i].created_at);
            this.items[i].actions = this.items[i].status;

            // Initialisation par défaut
            this.items[i].display_author = "-";
            this.items[i].validator_name = "";
            this.items[i].team_info = "-";

            if (this.items[i].user) {
              const memberName = this.items[i].user.firstname + " " + this.items[i].user.lastname;
              const transmitter = this.items[i].transmitter;
              const transmitterName = transmitter ? (transmitter.firstname + " " + transmitter.lastname) : "-";

              // Harmonisation : display_author est TOUJOURS le rédacteur
              this.items[i].display_author = memberName;

              // Nouvelle colonne Validateur
              this.items[i].validator_name = (this.role === 'DG' && transmitter) ? transmitterName : "";

              this.items[i].author_name = memberName;
              this.items[i].member_name = memberName;

              // Extraire les noms d'équipes et le rôle
              const teamNames = this.items[i].teams ? this.items[i].teams.map(t => t.name).join(', ') : 'N/A';
              const role = this.items[i].author_role || 'Membre';

              // Plus de suffixe (Rédigé par...)
              this.items[i].team_info = `${teamNames} (${role})`;
            }
          }

          this.isLoadingTable = false;
          this.rechercheObjets(); // Appliquer les filtres initiaux
        })
        .catch((e) => { });
    },
    setUuid(id) {
      this.id = id;
      const report = this.items.find(item => item.id == id);
      if (report && report.user) {
        this.currentAuthorName = report.user.firstname + " " + report.user.lastname;
      } else {
        this.currentAuthorName = "";
      }
    },
    /*     deleteDonnee() {
        RapportDataService.delete(this.id)
          .then((response) => {
            this.$refs.refAfficherSuppressionModale.fermerModale();
            this.refreshList();
          })
          .catch((e) => {});
      }, */
    validateItem() {
      RapportDataService.validate(this.id)
        .then(() => {
          this.$refs.refAfficherValidationModale.fermerModale();
          this.$refs.refAlerteMessage.setAlerteMessageSucces(
            "Rapport envoyé avec succès"
          );
          this.refreshList();
        })
        .catch(() => {
          this.$refs.refAfficherValidationModale.fermerModale();
        });
    },
    transmitItem() {
      RapportDataService.transmit(this.id)
        .then(() => {
          const modalElement = document.getElementById('confirmerTransmissionModale');
          const modal = bootstrap.Modal.getOrCreateInstance(modalElement);
          modal.hide();
          this.$refs.refAlerteMessage.setAlerteMessageSucces(
            "Rapport transmis au DG avec succès"
          );
          this.refreshList();
        })
        .catch(() => {
          const modalElement = document.getElementById('confirmerTransmissionModale');
          const modal = bootstrap.Modal.getOrCreateInstance(modalElement);
          modal.hide();
        });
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
      const search = this.rechercheVmodel.toUpperCase();
      const currentUser = UserService.currentUser().user;

      this.items = this.bdObjets.filter((item) => {
        // 1. Appliquer le filtre de type (sauf pour "all")
        if (this.filterType === "mine") {
          if (item.user && item.user.id != currentUser.id) return false;
        } else if (this.filterType === "team") {
          if (item.user && item.user.id == currentUser.id) return false;
        }
        // Pour "all", on ne filtre pas par utilisateur

        // 1.5 Appliquer le filtre par département pour le DG
        if (this.role === 'DG' && this.selectedDepartmentId) {
          if (!item.teams || !item.teams.some(t => t.department_id == this.selectedDepartmentId)) {
            return false;
          }
        }

        // 2. Appliquer la recherche textuelle
        if (!search) return true;

        const checkField = (field) => {
          if (!field) return false;
          if (Array.isArray(field)) {
            return field.some(subField => {
              if (typeof subField === 'object' && subField !== null) {
                return (subField.title && subField.title.toUpperCase().includes(search)) ||
                  (subField.content && JSON.stringify(subField.content).toUpperCase().includes(search));
              }
              return String(subField).toUpperCase().includes(search);
            });
          }
          return String(field).toUpperCase().includes(search);
        };

        return (
          checkField(item.display_author) ||
          checkField(item.member_name) ||
          checkField(item.team_info) ||
          checkField(item.goals) ||
          checkField(item.achievements) ||
          checkField(item.next_goals) ||
          checkField(item.observations) ||
          checkField(item.status) ||
          checkField(item.created_at)
        );
      });
    },
    moment: function (date) {
      return moment(
        date.slice(0, date.length - 1),
        "YYYY-MM-DDTHH:mm:ss.SSS"
      ).format("DD-MM-YYYY à HH:mm:ss");
    },
    fetchDepartments() {
      DepartmentDataService.getAll()
        .then((response) => {
          this.listeDepartments = response.data.departments || response.data;
        })
        .catch((e) => {
          console.error("Erreur chargement départements", e);
        });
    },
  },
  mounted() {
    this.setAlertesMessage();
    this.refreshList();
    if (this.role === 'DG') {
      this.fetchDepartments();
    }
  },
};
