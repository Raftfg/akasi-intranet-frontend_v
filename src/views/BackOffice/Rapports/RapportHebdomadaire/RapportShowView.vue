<template>
  <BackOfficePageContent nomPage="Détails du rapport">
    <template v-slot:Breadcrumb>
      <BreadcrumbClusterComponent :listeBreadcrumbs="listeBreadcrumbs" />
    </template>
    <template v-slot:MainContent>
      <div class="card p-3">
        <!-- <div class="card-header border-transparent">
          <h3 class="card-title">Voir tous les détails de mon rapport hebdomadaire</h3>
        </div>    -->
        <div class="card-body" v-if="bdObjet.goals">
          <div class="d-flex align-items-center justify-content-between mb-5">
            <div class="d-flex align-items-center">
                <!-- État du travail (Saisi par le membre) -->
                <span v-if="bdObjet.status == 'En retard'" class="badge bg-danger p-2 me-2">En retard</span>
                <span v-else-if="bdObjet.status == 'En cours'" class="badge bg-warning p-2 me-2">En cours</span>
                <span v-else-if="bdObjet.status == 'Terminer' || bdObjet.status == 'Terminé'" class="badge bg-success p-2 me-2">Terminé</span>

                <!-- Statut de validation (Flux hiérarchique) -->
                <span v-if="bdObjet.validated == 0" class="badge bg-secondary p-2">Brouillon</span>
                <span v-else-if="bdObjet.validated == 1" class="badge bg-warning p-2">Soumis au TL</span>
                <span v-else-if="bdObjet.validated == 2" class="badge bg-success p-2">Transmis au DG</span>
                <span v-else class="badge bg-info p-2">Terminé</span>
              </div>
            <div class="d-flex align-items-center flex-wrap">
              <div class="d-flex align-items-center me-4 mb-2 mb-md-0">
                <div class="fw-bold pr-2 text-dark">Rédacteur :</div>
                <div class="text-primary fw-bold">
                  {{ bdObjet.user ? bdObjet.user.firstname + " " + bdObjet.user.lastname : "" }}
                </div>
              </div>
              <div v-if="bdObjet.transmitter && bdObjet.validated >= 2" class="d-flex align-items-center me-4 mb-2 mb-md-0">
                <div class="fw-bold pr-2 text-dark">Validé par :</div>
                <div class="text-info fw-bold">
                  {{ bdObjet.transmitter.firstname }} {{ bdObjet.transmitter.lastname }}
                </div>
              </div>
              <div class="d-flex align-items-center">
                <div class="fw-bold pr-2 text-dark">Date :</div>
                <div class="">
                  {{ bdObjet.created_at ? moment(bdObjet.created_at) : "" }}
                </div>
              </div>
            </div>
          </div>
          <div class="tab-content">
            <div class="post">
              <div class="fw-bold pr-2 text-primary">
                Objectif(s) de la semaine
              </div>
              <div class="text-justify">
                <li v-for="(goal, index) in bdObjet.goals" :key="index">
                  {{ goal }}
                </li>
                <!-- {{ bdObjet.goals ? bdObjet.goals : "" }} -->
              </div>
            </div>

            <div class="post">
              <h6 class="form-label fw-bold text-primary">Réalisations</h6>
              <div class="text-justify">
                <div
                  v-for="(achievement, index) in bdObjet.achievements"
                  :key="index"
                  class="mb-3"
                >
                  <template v-if="achievement && typeof achievement === 'object'">
                    <div v-if="achievement.title" class="fw-bold">
                      {{ achievement.title }}
                    </div>
                    <div v-if="Array.isArray(achievement.content)">
                      <div v-for="(ctn, i) in achievement.content" :key="i" style="padding-left: 30px;">
                        - {{ ctn }}
                      </div>
                    </div>
                    <div v-else-if="achievement.content" style="padding-left: 30px;">
                      - {{ achievement.content }}
                    </div>
                    <div v-else-if="!achievement.title && achievement" class="pl-2">
                       - {{ achievement }}
                    </div>
                  </template>
                  <template v-else>
                    <div class="pl-2">- {{ achievement }}</div>
                  </template>
                </div>
              </div>
            </div>

            <div class="post">
              <h6 class="form-label fw-bold text-primary">
                Problème (s) et Commentaire (s)
              </h6>
              <div class="text-justify">
                <li
                  v-for="(observation, index) in bdObjet.observations"
                  :key="index"
                >
                  {{ observation }}
                </li>
              </div>
            </div>

            <div class="post">
              <h6 class="form-label fw-bold text-primary">
                Objectifs de la semaine prochaine
              </h6>
              <div class="text-justify">
                <li
                  v-for="(next_goal, index) in bdObjet.next_goals"
                  :key="index"
                >
                  {{ next_goal }}
                </li>
              </div>
            </div>
            <div class="mt-4 d-flex">
              <a :href="`${myBaseLink}api/report/download/` + id" download target="_blank">
                <span class="btn btn-info animated slideInLeft btn-sm me-1 mb-1 mb-md-0 p-2" title="Télécharger pdf">
                  Télécharger le rapport
                  <font-awesome-icon icon="download" class="nav-icon pl-1" />
                </span>
              </a>

              <!-- Actions pour l'auteur -->
              <router-link
                v-if="bdObjet.can_validate"
                :to="{ name: 'report.edit', params: { id: id } }"
                class="btn btn-warning btn-sm me-1 mb-1 mb-md-0 p-2"
              >
                <font-awesome-icon icon="edit" class="nav-icon pr-1" /> Modifier
              </router-link>

              <button
                v-if="bdObjet.can_validate"
                class="btn btn-success btn-sm me-1 mb-1 mb-md-0 p-2"
                data-bs-toggle="modal"
                data-bs-target="#confirmerValidationModale"
              >
                <font-awesome-icon icon="check" class="nav-icon pr-1" /> Soumettre au TL
              </button>

              <!-- Actions pour le Team Lead -->
              <button
                v-if="bdObjet.can_transmit"
                class="btn btn-success btn-sm me-1 mb-1 mb-md-0 p-2"
                data-bs-toggle="modal"
                data-bs-target="#confirmerTransmissionModale"
              >
                <font-awesome-icon icon="paper-plane" class="nav-icon pr-1" /> Transmettre au DG
              </button>

              <router-link
                :to="{ name: 'report.list' }"
                class="btn btn-secondary btn-sm me-1 mb-1 mb-md-0 p-2"
              >
                Retour à la liste
              </router-link>
            </div>
          </div>
        </div>
        <div
          v-else
          style="height: 300px"
          class="w-100 d-flex align-items-center justify-content-center"
        >
          <div class="spinner-border" role="status"></div>
        </div>
      </div>

      <!-- Modales de confirmation -->
      <ConfirmerValidationComponent
        ref="refAfficherValidationModale"
        :validateDonnee="validateItem"
      />
      <!-- Modal Transmission (Reuse or separate) -->
       <div class="modal fade" id="confirmerTransmissionModale" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Confirmation de transmission</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              Êtes-vous sûr de vouloir transmettre ce rapport au Directeur Général ?
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Annuler</button>
              <button type="button" class="btn btn-success" @click="transmitItem">Transmettre</button>
            </div>
          </div>
        </div>
      </div>
    </template>
    <template v-slot:ControlSidebar> </template>
  </BackOfficePageContent>
</template>

<script>
import RapportDataService from "@/services/BackOffice/Rapport/RapportDataService";
import { useRoute } from "vue-router";
import BackOfficePageContent from "@/components/Slot/BackOfficeLayoutClusterSlot.vue";
import BreadcrumbClusterComponent from "@/components/Layout/BackOffice/BreadcrumbClusterComponent.vue";
import ConfirmerValidationComponent from "@/components/Modale/ConfirmerValidationModaleComponent.vue";
import UserService from "@/services/user.service";
import moment from "moment";

export default {
  name: "RapportDetails",
  components: {
    BackOfficePageContent,
    BreadcrumbClusterComponent,
    ConfirmerValidationComponent,
  },
  data() {
    return {
      role: UserService.currentUser().user.title,
      myBaseLink: import.meta.env.VITE_FILE_BASE_URL,
      isLoadingTable: true,
      loading: false,
      currentUser: [],
      isLoadingSpinner: true,
      bdObjet: {},
      id: null,
      selectOptionItemsEtapeBase: [],
      listeBreadcrumbs: [
        { texte: "Tableau de bord", nomRoute: "dashboard", parametres: {} },
        { texte: "Rapport", nomRoute: "report.list", parametres: {} },
        { texte: "Détails", nomRoute: "", parametres: {} },
      ],
    };
  },
  methods: {
    moment: function (date) {
      return moment(
        date.slice(0, date.length - 1),
        "YYYY-MM-DDTHH:mm:ss.SSS"
      ).format("DD-MM-YYYY à HH:mm:ss");
    },
    bdObjetGet(id) {
      RapportDataService.show(id)
        .then((response) => {
          this.bdObjet = response.data.report;
          this.id = id;
        })
        .catch((e) => {});
    },
    bdObjetSave() {
      this.loading = true;
      RapportDataService.update(this.id, this.bdObjet)
        .then((response) => {
          this.$router.push({
            name: "report.list",
            query: { alertSucces: "Rapport mis à jour avec succès" },
          });
          this.loading = false;
        })
        .catch((e) => {
          this.loading = false;
          this.$refs.refAlerteMessage.setAlerteMessageErreur(
            "Erreur lors de la mise à jour du rapport !"
          );
        });
    },
    validateItem() {
      RapportDataService.validate(this.id)
        .then(() => {
          this.$refs.refAfficherValidationModale.fermerModale();
          this.bdObjetGet(this.id);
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
          this.bdObjetGet(this.id);
        })
        .catch(() => {
          const modalElement = document.getElementById('confirmerTransmissionModale');
          const modal = bootstrap.Modal.getOrCreateInstance(modalElement);
          modal.hide();
        });
    },
  },
  mounted() {
    const route = useRoute();
    this.bdObjetGet(route.params.id);
  },
};
</script>
